import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/useTheme";
import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
// Eager (not lazy): a lazy chunk added a request hop before its LCP text (pilot 2026-12-14).
// Its three.js background stays lazy, so the home bundle grows by ~3 kB gzip only.
import WorkWithMe from "./pages/WorkWithMe";
import { WORK_WITH_ME_PATH } from "@/constants";
import NotFound from "./pages/NotFound";

// Secondary routes are lazy loaded so they never weigh down the public homepage bundle.
// Admin and Auth bring their own AuthProvider, so supabase-js loads only there.
const Admin = lazy(() => import("./pages/Admin"));
const Auth = lazy(() => import("./pages/Auth"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const CVStatus = lazy(() => import("./pages/CVStatus"));

const RouteFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <Loader2 className="w-8 h-8 animate-spin text-primary" />
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/cv-status" element={<CVStatus />} />
              <Route path={WORK_WITH_ME_PATH} element={<WorkWithMe />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        <Analytics />
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
