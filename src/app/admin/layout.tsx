"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";
import {
    LayoutDashboard,
    FileText,
    PenSquare,
    Globe,
    LogOut,
    Menu,
    X
} from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Check if current route is an article editor (new or edit)
    const isEditorPage = useMemo(() => {
        return pathname === '/admin/articles/new' ||
               (pathname?.startsWith('/admin/articles/') && pathname.split('/').length === 4);
    }, [pathname]);

    const navigation = [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Articles", href: "/admin/articles", icon: FileText },
        { name: "New Article", href: "/admin/articles/new", icon: PenSquare },
    ];

    return (
        <div className="min-h-screen flex bg-background">
            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/20 h-14 flex items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <span className="font-serif text-xl font-black tracking-tighter">
                        A<span className="text-primary">.</span>
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Studio</span>
                </Link>
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="p-2 hover:bg-secondary rounded-lg transition-colors"
                >
                    {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </header>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "w-64 border-r border-border/40 flex flex-col fixed inset-y-0 left-0 z-50 bg-background/95 backdrop-blur-xl transition-transform duration-300",
                "lg:translate-x-0",
                sidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-6 lg:p-8 pt-16 lg:pt-8">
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
                                onClick={() => setSidebarOpen(false)}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300",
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
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest text-muted-foreground hover:bg-secondary hover:text-foreground transition-all duration-300"
                    >
                        <Globe className="w-4 h-4" />
                        Live Site
                    </Link>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest text-destructive hover:bg-destructive/5 transition-all duration-300">
                        <LogOut className="w-4 h-4" />
                        Exit
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={cn(
                "flex-1 lg:ml-64 min-h-screen",
                isEditorPage ? "pt-0" : "pt-14 lg:pt-0"
            )}>
                {isEditorPage ? (
                    children
                ) : (
                    <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-12">
                        {children}
                    </div>
                )}
            </main>
        </div>
    );
}

