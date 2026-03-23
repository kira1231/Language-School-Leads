import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import French from "@/pages/French";
import Spanish from "@/pages/Spanish";
import English from "@/pages/English";
import German from "@/pages/German";
import Italian from "@/pages/Italian";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/anglictina" component={English} />
          <Route path="/francouzstina" component={French} />
          <Route path="/spanelstina" component={Spanish} />
          <Route path="/nemcina" component={German} />
          <Route path="/italstina" component={Italian} />
          <Route path="/o-nas" component={About} />
          <Route path="/kontakt" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      {/* Floating WhatsApp on all pages */}
      <FloatingWhatsApp />
    </div>
  );
}

function App() {
  // Use the standard Vite approach for parsing the base URL
  const base = import.meta.env.BASE_URL?.replace(/\/$/, "") || "";

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={base}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
