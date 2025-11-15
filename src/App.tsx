import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Order from "./pages/Order";
import Mixes from "./pages/Mixes";
import Events from "./pages/Events";
import Admin from "./pages/Admin";
import Users from "./pages/admin/Users";
import Orders from "./pages/admin/Orders";
import Calendar from "./pages/admin/Calendar";
import AdminMixes from "./pages/admin/AdminMixes";
import Messages from "./pages/admin/Messages";
import NotFound from "./pages/NotFound";
import ChatWidget from "./components/ChatWidget";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/order" element={<Order />} />
              <Route path="/mixes" element={<Mixes />} />
              <Route path="/events" element={<Events />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/orders" element={<Orders />} />
              <Route path="/admin/calendar" element={<Calendar />} />
              <Route path="/admin/mixes" element={<AdminMixes />} />
              <Route path="/admin/messages" element={<Messages />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <ChatWidget />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
