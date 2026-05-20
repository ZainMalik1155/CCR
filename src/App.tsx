import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useNavigate, useSearchParams } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import AboutPage from "@/routes/about";
import BathroomRemodelingPage from "@/routes/bathroom-remodeling";
import BlogPage from "@/routes/blog";
import ContactPage from "@/routes/contact";
import FinancingPage from "@/routes/financing";
import GalleryPage from "@/routes/gallery";
import HomePage from "@/routes/index";
import KitchenRemodelingPage from "@/routes/kitchen-remodeling";
import PricingPage from "@/routes/pricing";
import ServiceAreasPage from "@/routes/service-areas";
import ServiceSlugPage from "@/routes/services.$slug";
import ServicesPage from "@/routes/services";
import VideosPage from "@/routes/videos";

const queryClient = new QueryClient();

function AppShell() {
  useSearchParams();

  return (
    <>
      <Outlet />
      <Toaster richColors position="top-center" />
    </>
  );
}

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-extrabold text-navy">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 inline-flex items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-bold text-accent-foreground"
        >
          Go home
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="bathroom-remodeling" element={<BathroomRemodelingPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="financing" element={<FinancingPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="kitchen-remodeling" element={<KitchenRemodelingPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="service-areas" element={<ServiceAreasPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceSlugPage />} />
            <Route path="videos" element={<VideosPage />} />
            <Route path="services/$slug" element={<Navigate to="/services" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}