import { Button } from "@/components/ui/button";
import { BarChart2, Search, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const features = [
  { icon: BarChart2, label: "Revenue & Orders Analytics" },
  { icon: Search, label: "Keyword Rank Tracking" },
  { icon: Users, label: "Competitor Intelligence" },
  { icon: TrendingUp, label: "Traffic Source Insights" },
];

export function Login() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="min-h-screen flex">
      {/* Left panel — warm orange/terracotta brand gradient */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 p-12 text-white"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.35 0.12 42) 0%, oklch(0.52 0.18 38) 50%, oklch(0.62 0.20 40) 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            EtsyLens
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display font-bold text-4xl leading-tight mb-4">
            Grow your Etsy shop with
            <span className="block" style={{ color: "oklch(0.92 0.15 82)" }}>
              {" "}
              data-driven insights
            </span>
          </h1>
          <p className="text-white/80 text-lg mb-10">
            Track listings, monitor keywords, and outsmart competitors — all in
            one powerful dashboard.
          </p>
          <div className="space-y-4">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-white/90 text-sm font-medium">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <p className="text-white/50 text-xs">
          © {new Date().getFullYear()} EtsyLens. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            className="underline hover:text-white/70"
          >
            caffeine.ai
          </a>
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <motion.div
          className="w-full max-w-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-xl">EtsyLens</span>
          </div>

          <h2 className="font-display font-bold text-2xl text-foreground mb-1">
            Welcome back
          </h2>
          <p className="text-muted-foreground text-sm mb-8">
            Sign in to access your shop analytics dashboard.
          </p>

          <Button
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="login.primary_button"
            className="w-full h-11 text-sm font-semibold"
          >
            {isLoggingIn ? "Connecting..." : "Sign in with Internet Identity"}
          </Button>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Secure, decentralized authentication — no passwords needed.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
