import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted px-4">
      <div className="text-center bg-card border border-border rounded-2xl shadow-elevated p-10 max-w-md w-full space-y-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">404</p>
        <h1 className="text-3xl font-semibold text-foreground">Page not found</h1>
        <p className="text-muted-foreground text-sm">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <a href="/" className="inline-block pt-2">
          <Button className="bg-primary hover:bg-picto-dark text-primary-foreground rounded-md px-6">
            Return to Home
          </Button>
        </a>
      </div>
    </div>
  );
};

export default NotFound;
