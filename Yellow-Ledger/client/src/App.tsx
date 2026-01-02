import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ChartPage from "@/pages/Chart";
import Reports from "@/pages/Reports";
import Me from "@/pages/Me";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/chart" component={ChartPage} />
      <Route path="/reports" component={Reports} />
      <Route path="/me" component={Me} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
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
