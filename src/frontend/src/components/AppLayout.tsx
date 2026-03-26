import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Bell,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import type { EtsyConnection } from "../backend.d";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/listings", label: "Listings", icon: ShoppingBag },
  { path: "/keywords", label: "Keywords", icon: Search },
  { path: "/competitors", label: "Competitors", icon: Users },
  { path: "/settings", label: "Settings", icon: Settings },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { clear, identity } = useInternetIdentity();
  const { actor, isFetching } = useActor();

  const { data: profile } = useQuery({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: etsyConnection } = useQuery<EtsyConnection | null>({
    queryKey: ["etsyConnection"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getEtsyConnectionStatus();
    },
    enabled: !!actor && !isFetching,
  });

  const displayName = profile?.name || (identity ? "Shop Owner" : "Guest");
  const initials = displayName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside
        className="flex flex-col w-[240px] shrink-0 bg-sidebar text-sidebar-foreground"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.17 0.04 58) 0%, oklch(0.21 0.05 60) 100%)",
        }}
      >
        {/* Brand */}
        <div className="px-5 py-5 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-sidebar-foreground tracking-tight">
              EtsyLens
            </span>
          </div>
          <div className="mt-3 text-xs text-sidebar-muted">Welcome back,</div>
          <div className="text-sm font-semibold text-sidebar-foreground truncate">
            {displayName}
          </div>
          {/* Etsy connection status */}
          <div className="mt-1.5 flex items-center gap-1.5">
            {etsyConnection ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                <span className="text-xs text-sidebar-muted truncate">
                  Connected: {etsyConnection.shopName}
                </span>
              </>
            ) : (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span className="text-xs text-sidebar-muted">
                  No shop connected
                </span>
              </>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav
          className="flex-1 px-3 py-4 space-y-1"
          aria-label="Main navigation"
        >
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive =
              path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(path);
            return (
              <Link
                key={path}
                to={path}
                data-ocid={`nav.${label.toLowerCase()}.link`}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-sidebar-border">
          <button
            type="button"
            onClick={clear}
            data-ocid="nav.logout.button"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-14 shrink-0 bg-card border-b border-border flex items-center justify-end px-6 gap-3 shadow-xs">
          <button
            type="button"
            data-ocid="header.notifications.button"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent" />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                data-ocid="header.user.dropdown_menu"
                className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-muted transition-colors"
              >
                <Avatar className="w-7 h-7">
                  <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-foreground hidden sm:block">
                  {displayName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem
                onClick={clear}
                data-ocid="header.logout.button"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
