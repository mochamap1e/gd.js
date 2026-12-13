import { useState } from "react";
import { useNavigate } from "react-router";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@panel/components/ui/Card";
import { Button } from "@panel/components/ui/Button";
import { Label } from "@panel/components/ui/Label";
import { Input } from "@panel/components/ui/Input";

import { api } from "@panel/lib/api";

const basicError = "An error occurred";

export function Auth() {
    const navigate = useNavigate();

    const [authenticating, setAuthenticating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function authenticate(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const data = new FormData(event.currentTarget);
        const username = data.get("username") as string;
        const password = data.get("password") as string;

        setAuthenticating(true);

        try {
            const response = await api.panel.auth.post({ username, password });

            if (response.error) {
                setError(response.status === 401 ? "Invalid credentials" : basicError);
                return;
            }

            setError(null);
            navigate("/");
        } catch {
            setError(basicError);
        } finally {
            setAuthenticating(false);
        }
    }

    return (
        <div>
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Authentication</CardTitle>
                    <CardDescription>Log in with your Geometry Dash credentials.</CardDescription>
                </CardHeader>
                <form onSubmit={authenticate}>
                    <CardContent className="flex flex-col gap-6">
                        <Input
                            id="username"
                            name="username"
                            placeholder="Username"
                            type="text"
                            required
                        />
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Password"
                            required
                        />
                        {error && (
                            <p className="text-sm text-red-400">{error}</p>
                        )}
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={authenticating}
                        >
                            {authenticating ? "Logging in..." : "Login"}
                        </Button>
                    </CardContent>
                </form>
            </Card>
        </div>
    );
}