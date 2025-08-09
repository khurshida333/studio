"use client";

import { Bell, BookOpenCheck, BarChart3, Trophy, BrainCircuit, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, User } from "firebase/auth";
import { firebaseApp } from "@/lib/firebase";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth";
import { Skeleton } from "./ui/skeleton";

const menuItems = [
  {
    href: "/",
    label: "Daily Word",
    icon: BookOpenCheck,
  },
  {
    href: "/practice",
    label: "Practice",
    icon: BrainCircuit,
  },
  {
    href: "/contest",
    label: "Contest",
    icon: Trophy,
  },
  {
    href: "/progress",
    label: "Progress",
    icon: BarChart3,
  },
];

const unprotectedRoutes = ['/login', '/signup'];

function AuthLayout({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const auth = getAuth(firebaseApp);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && !user && !unprotectedRoutes.includes(pathname)) {
      router.push('/login');
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
        <div className="flex items-center justify-center h-screen">
            <div className="flex flex-col items-center gap-4">
                <Skeleton className="w-24 h-24 rounded-full" />
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-6 w-32" />
            </div>
        </div>
    );
  }

  if (unprotectedRoutes.includes(pathname)) {
    return <>{children}</>;
  }

  return children;
}


export function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const isAuthPage = unprotectedRoutes.includes(pathname);

  if (isAuthPage) {
    return <main className="flex justify-center items-center h-screen bg-background">{children}</main>;
  }

  return (
    <AuthLayout>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-8 h-8 text-primary"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
              <h1 className="text-2xl font-semibold font-headline">LexiLearn</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{
                      children: item.label,
                    }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarSeparator />
          <SidebarFooter>
            <div className="flex items-center justify-between p-2">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5" />
                <Label htmlFor="notifications" className="text-sm font-medium cursor-pointer">Notifications</Label>
              </div>
              <Switch id="notifications" aria-label="Toggle daily notifications" />
            </div>
            <SidebarSeparator />
            <div className="p-2">
              <Button variant="outline" className="w-full justify-start" onClick={handleLogout}>
                <LogOut className="mr-2" />
                Log Out
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-background/80 backdrop-blur-sm border-b md:justify-end">
              <SidebarTrigger className="md:hidden" />
          </header>
          <main className="p-4 md:p-6 lg:p-8">
              {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </AuthLayout>
  );
}
