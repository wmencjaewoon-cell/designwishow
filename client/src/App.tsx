import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Home } from "./pages/Home";
import { Portfolio } from "./pages/Portfolio";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Reviews } from "./pages/Reviews";
import { Estimate } from "./pages/Estimate";
import Services from "./pages/Services";
import PendingPage from "./pages/Pending";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/projects" component={Portfolio} />
          <Route path="/projects/:id" component={ProjectDetail} />
          <Route path="/reviews" component={Reviews} />
          <Route path="/estimate" component={Estimate} />
          <Route path="/services" component={Services} />
          <Route path="/materials">
            <PendingPage title="시공자재" />
          </Route>
          <Route path="/live">
            <PendingPage title="실시간 시공현장" />
          </Route>
          <Route path="/commercial">
            <PendingPage title="상업공간" />
          </Route>
          <Route path="/estimate-full">
            <PendingPage title="견적서작성" />
          </Route>
          <Route path="/estimate-simple">
            <PendingPage title="간단견적" />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
