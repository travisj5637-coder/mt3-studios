import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import ButterflyMark from "@/components/ButterflyMark";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="relative text-center">
        <ButterflyMark className="mx-auto mb-6 h-16 w-16 opacity-60" />
        <h1 className="font-display text-6xl font-extrabold tracking-tight">
          <span className="text-gradient-cool">404</span>
        </h1>
        <p className="mt-3 text-lg font-medium text-muted-foreground">
          This page flew away.
        </p>
        <a
          href="/"
          className="glass-chip mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:shadow-[0_0_24px_-6px_rgba(5,173,152,0.5)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to MT3 Studios
        </a>
      </div>
    </div>
  );
};

export default NotFound;