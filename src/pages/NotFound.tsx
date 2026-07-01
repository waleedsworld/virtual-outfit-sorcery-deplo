import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { MetaTags } from '@/utils/MetaTags';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-blue-50 to-indigo-50/50">
      <MetaTags
        title="Page Not Found"
        description="The page you are looking for does not exist. Return to the VirtualFit homepage to try on clothes virtually."
        canonicalUrl="https://aitryon.zuhd.store/404"
      />

      <main id="main-content" tabIndex={-1} className="text-center max-w-md focus:outline-none">
        <p className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight">This outfit didn't fit</h1>
        <p className="mt-3 text-muted-foreground">
          The page you're looking for wandered off the runway. Let's get you back
          to the fitting room.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 mt-8 bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-all hover:gap-3 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
      </main>
    </div>
  );
};

export default NotFound;
