import { createRoot } from "react-dom/client"
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { AuthProvider } from "@panel/context/AuthContext";

import { Page } from "@panel/components/Page";
import { Home } from "@panel/pages/Home";
import { DailyLevel } from "@panel/pages/DailyLevel";
import { Auth } from "@panel/pages/Auth";

import "@panel/styles.css";

const router = createBrowserRouter([
    {
        path: "/",
        element: (
            <AuthProvider>
                <Page/>
            </AuthProvider>
        ),
        children: [
            {
                index: true,
                element: <Home/>
            },
            {
                path: "/daily",
                element: <DailyLevel/>
            }
        ]
    },
    {
        path: "/auth",
        element: <Auth/>
    }
]);

createRoot(document.getElementById("root")!).render(
    <RouterProvider router={router}/>
);