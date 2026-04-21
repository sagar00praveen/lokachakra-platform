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
import CollegePortal from "./pages/CollegePortal";
import PostHackathon from "./pages/PostHackathon";
import ManageStudents from "./pages/ManageStudents";

import ProtectedRoute from "./components/ProtectedRoute";
import StudentPortal from "./pages/StudentPortal";
import ReturnToWorkPortal from "./pages/ReturnToWorkPortal";
import RecruiterPortal from "./pages/RecruiterPortal";
import LokaHRPortal from "./pages/LokaHRPortal";
import ManagerPortal from "./pages/ManagerPortal";
import AdminPortal from "./pages/AdminPortal";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/return-to-work" element={<ReturnToWork />} />
          <Route path="/register-rtw" element={<RegisterRTW />} />
          <Route path="/register-ecosystem" element={<RegisterEcosystem />} />
          <Route path="/login" element={<ManagerLogin />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute allowedRoles={['student', 'returnToWork', 'recruiter', 'startup', 'college', 'lokaHR', 'manager', 'admin']} />}>
            <Route path="/browse-jobs" element={<BrowseJobs />} />
            <Route path="/rfp-bids" element={<RfpBids />} />
            <Route path="/news" element={<NewsUpdates />} />
            <Route path="/ecosystem" element={<Ecosystem />} />
            <Route path="/lokachain" element={<Lokachain />} />
            <Route path="/feedback" element={<Feedback />} />
          </Route>

          {/* Posting Privileges */}
          <Route element={<ProtectedRoute allowedRoles={['recruiter', 'startup', 'college', 'manager']} />}>
            <Route path="/post-a-job" element={<PostJob />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['college', 'manager']} />}>
            <Route path="/post-hackathon" element={<PostHackathon />} />
            <Route path="/manage-students" element={<ManageStudents />} />
          </Route>

          {/* Portal Dashboards */}
          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route path="/student-portal" element={<StudentPortal />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['returnToWork']} />}>
            <Route path="/rtw-portal" element={<ReturnToWorkPortal />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['recruiter', 'startup', 'manager']} />}>
            <Route path="/recruiter-portal" element={<RecruiterPortal />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['college', 'manager']} />}>
            <Route path="/college-portal" element={<CollegePortal />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['lokaHR', 'manager']} />}>
            <Route path="/lokahr-portal" element={<LokaHRPortal />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['manager']} />}>
            <Route path="/manager-portal" element={<ManagerPortal />} />
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin/:collection" element={<AdminPortal />} />
          </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
