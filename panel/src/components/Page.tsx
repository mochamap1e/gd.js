import { Outlet } from "react-router";

import { AppSidebar } from "@panel/components/Sidebar";
import { SidebarProvider, SidebarTrigger } from "@panel/components/ui/Sidebar";

export function Page() {
    return (
        <SidebarProvider>
            <AppSidebar/>
            <main>
                <SidebarTrigger/>
                <Outlet/>
            </main>
        </SidebarProvider>
    )
}