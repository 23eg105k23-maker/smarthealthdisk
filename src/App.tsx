import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster as HotToaster } from "react-hot-toast";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import HospitalFinder from "./pages/HospitalFinder";
import Appointment from "./pages/Appointment";
import Registration from "./pages/Registration";
import Chat from "./pages/Chat";
import Awareness from "./pages/Awareness";
import Schemes from "./pages/Schemes";
import Records from "./pages/Records";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HotToaster position="top-right" />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hospitals" element={<HospitalFinder />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/awareness" element={<Awareness />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/records" element={<Records />} />
            <Route path="/dashboard" element={<Dashboard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
