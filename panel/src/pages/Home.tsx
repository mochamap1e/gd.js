import { useAuth } from "@panel/context/AuthContext";

export function Home() {
    const { user, loading } = useAuth();

    return (
        <div>
            <h1>Hello {user?.username || "..."}!</h1>
        </div>
    );
}