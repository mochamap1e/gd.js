import { Home, Settings } from "lucide-react";
import { Link } from "react-router";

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
    { text: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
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
                                        tooltip={item.text}
                                    >
                                        <item.icon/>
                                        <span>{item.text}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}