"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    FileText,
    PenSquare,
    Globe,
    Settings,
    LogOut
} from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname();

    const navigation = [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Articles", href: "/admin/articles", icon: FileText },
        { name: "New Article", href: "/admin/articles/new", icon: PenSquare },
    ];

    return (
        <div className="min-h-screen flex bg-background">
            {/* Sidebar */}
            <aside className="w-64 border-r border-border/40 flex flex-col fixed inset-y-0 left-0 z-50 bg-background/50 backdrop-blur-xl">
                <div className="p-8">
                    <Link href="/" className="group flex items-center gap-2">
                        <span className="font-serif text-2xl font-black tracking-tighter">
                            A<span className="text-primary">.</span>
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mt-1">Studio</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-2xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10"
                                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                )}
                            >
                                <item.icon className="w-4 h-4" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 mt-auto space-y-1">
                    <Link
                        href="/"
                        target="_blank"
                        className="flex items-center gap-3 px-4 py-3 rounded-2xl text-[11px] font-bold uppercase tracking-widest text-muted-foreground hover:bg-secondary hover:text-foreground transition-all duration-300"
                    >
                        <Globe className="w-4 h-4" />
                        Live Site
                    </Link>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-[11px] font-bold uppercase tracking-widest text-destructive hover:bg-destructive/5 transition-all duration-300">
                        <LogOut className="w-4 h-4" />
                        Exit
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 min-h-screen">
                <div className="max-w-7xl mx-auto p-12">
                    {children}
                </div>
            </main>
        </div>
    );
}

