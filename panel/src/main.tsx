import { createRoot } from "react-dom/client"
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { Page } from "@panel/components/Page";
import { Auth } from "@panel/pages/Auth";

import "@panel/styles.css";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Page/>,
        children: [
            {
                index: true,
                element: <h1>Hello world</h1>
            },
            {
                path: "auth",
                element: <Auth/>
            }
        ]
    }
]);

createRoot(document.getElementById("root")!).render(
    <RouterProvider router={router}/>
);