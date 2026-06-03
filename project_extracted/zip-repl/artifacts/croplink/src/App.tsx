import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@workspace/api-client-react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/landing";
import InputPage from "@/pages/input";
import ResultsPage from "@/pages/results";
import HowItWorks from "@/pages/how-it-works";
import BuyerDashboard from "@/pages/dashboard";
import ForFPOs from "@/pages/for-fpos";
import ForBuyers from "@/pages/for-buyers";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/input" component={InputPage} />
      <Route path="/results" component={ResultsPage} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/dashboard" component={BuyerDashboard} />
      <Route path="/for-fpos" component={ForFPOs} />
      <Route path="/for-buyers" component={ForBuyers} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
