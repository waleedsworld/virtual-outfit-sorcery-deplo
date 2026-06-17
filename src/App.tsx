
import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToAnchor from "./components/ScrollToAnchor";
import SkipLink from "./components/SkipLink";
import PageLoader from "./components/PageLoader";
import Index from "./pages/Index";

// Route-level code splitting: the landing page (Index) ships in the main
// bundle for a fast first paint, while the heavier try-on flows, gallery,
// lookbook and 404 page load on demand as separate chunks.
const TryOn = lazy(() => import("./pages/TryOn"));
const IslamicTryOn = lazy(() => import("./pages/IslamicTryOn"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Lookbook = lazy(() => import("./pages/Lookbook"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SkipLink />
          <ScrollToAnchor />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/try-on" element={<TryOn />} />
              <Route path="/islamic-try-on" element={<IslamicTryOn />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/lookbook" element={<Lookbook />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
