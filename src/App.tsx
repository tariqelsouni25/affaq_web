import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Solutions from "./pages/Solutions";
import CaseStudies from "./pages/CaseStudies";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";
import DevelopmentCenter from "./pages/centers/DevelopmentCenter";
import TrainingCenter from "./pages/centers/TrainingCenter";
import SocialResponsibilityCenter from "./pages/centers/SocialResponsibilityCenter";
import IncubatorsCenter from "./pages/centers/IncubatorsCenter";
import AICenter from "./pages/centers/AICenter";
import CommunicationCenter from "./pages/centers/CommunicationCenter";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/affaq_web">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/centers/development" element={<DevelopmentCenter />} />
          <Route path="/centers/training" element={<TrainingCenter />} />
          <Route path="/centers/social-responsibility" element={<SocialResponsibilityCenter />} />
          <Route path="/centers/incubators" element={<IncubatorsCenter />} />
          <Route path="/centers/ai" element={<AICenter />} />
          <Route path="/centers/communication" element={<CommunicationCenter />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
