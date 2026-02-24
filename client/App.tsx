import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import ReturnToWork from "./pages/ReturnToWork";
import ManagerLogin from "./pages/ManagerLogin";
import NewsUpdates from "./pages/NewsUpdates";
import RegisterRTW from "./pages/RegisterRTW";
import RegisterEcosystem from "./pages/RegisterEcosystem";
import Feedback from "./pages/Feedback";
import Ecosystem from "./pages/Ecosystem";
import Lokachain from "./pages/Lokachain";
import BrowseJobs from "./pages/BrowseJobs";
import PostJob from "./pages/PostJob";
import RfpBids from "./pages/RfpBids";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/return-to-work" element={<ReturnToWork />} />
          <Route path="/register-rtw" element={<RegisterRTW />} />
          <Route path="/register-ecosystem" element={<RegisterEcosystem />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/lokachain" element={<Lokachain />} />
          <Route path="/browse-jobs" element={<BrowseJobs />} />
          <Route path="/post-a-job" element={<PostJob />} />
          <Route path="/rfp-bids" element={<RfpBids />} />
          <Route path="/manager-login" element={<ManagerLogin />} />
          <Route path="/news" element={<NewsUpdates />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
