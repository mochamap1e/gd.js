import { Home, RotateCw, SquareArrowLeftExit } from "lucide-react";
import { Link, useLocation } from "react-router";

import {
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton
} from "@panel/components/ui/Sidebar";

const navItems = [
    { text: "Home", url: "/", icon: Home },
    { text: "Daily Level", url: "/daily", icon: RotateCw }
];

export function AppSidebar() {
    const location = useLocation();

    return (
        <Sidebar>
            <SidebarHeader>
                <h1>GDPS</h1>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navItems.map((item) => (
                                <SidebarMenuItem key={item.text}>
                                    <SidebarMenuButton
                                        render={<Link to={item.url}/>}
                                        isActive={location.pathname === item.url}
                                    >
                                        <item.icon/>
                                        <span>{item.text}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}

                            <SidebarMenuItem>
                                <SidebarMenuButton>
                                    <SquareArrowLeftExit/>
                                    <span>Sign out</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}