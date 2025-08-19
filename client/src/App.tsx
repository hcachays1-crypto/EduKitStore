import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/hooks/useAuth";
import { CartProvider } from "@/context/cart-context";

// Pages
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import Kits from "@/pages/kits";
import Componentes from "@/pages/componentes";
import Contact from "@/pages/contact";
import Orders from "@/pages/orders";
import Cart from "@/pages/cart";
import Checkout from "@/pages/checkout";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const res = await fetch(queryKey[0] as string);
        if (!res.ok) {
          if (res.status >= 500) {
            throw new Error(`${res.status}: ${res.statusText}`);
          }

          if (res.status === 404) {
            throw new Error(`${res.status}: Not Found`);
          }

          if (res.status === 401) {
            throw new Error(`${res.status}: Unauthorized`);
          }

          if (res.status >= 400) {
            throw new Error(`${res.status}: ${res.statusText}`);
          }
        }

        return res.json();
      },
    },
  },
});

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/kits" component={Kits} />
          <Route path="/componentes" component={Componentes} />
          <Route path="/contact" component={Contact} />
          <Route path="/orders" component={Orders} />
          <Route path="/cart" component={Cart} />
          <Route path="/checkout" component={Checkout} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <Router />
        <Toaster />
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
