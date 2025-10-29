import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import LocksmithHome from "./pages/LocksmithHome";
import About from "./pages/About";
import Contact from "./pages/Contact";
import EmergencyLocksmith from "./pages/services/EmergencyLocksmith";
import ResidentialLocksmith from "./pages/services/ResidentialLocksmith";
import CommercialLocksmith from "./pages/services/CommercialLocksmith";
import LockRekey from "./pages/services/LockRekey";
import LockReplacement from "./pages/services/LockReplacement";
import CarLockout from "./pages/services/CarLockout";
import SmartLockInstallation from "./pages/services/SmartLockInstallation";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Locksmith404 from "./pages/Locksmith404";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LocksmithHome />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/emergency-locksmith-hollywood" element={<EmergencyLocksmith />} />
            <Route path="/residential-locksmith-hollywood" element={<ResidentialLocksmith />} />
            <Route path="/commercial-locksmith-hollywood" element={<CommercialLocksmith />} />
            <Route path="/lock-rekey-hollywood" element={<LockRekey />} />
            <Route path="/lock-replacement-hollywood" element={<LockReplacement />} />
            <Route path="/car-lockout-hollywood" element={<CarLockout />} />
            <Route path="/smart-lock-installation-hollywood" element={<SmartLockInstallation />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="*" element={<Locksmith404 />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
