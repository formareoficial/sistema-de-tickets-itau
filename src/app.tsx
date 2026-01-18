import { ThemeProvider } from "./components/theme-provider";
import { Toaster } from "./components/ui/sonner";
import { AppRoutes } from "./routes/router";

export function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="itau-ticket-system-theme">
      <AppRoutes />
      <Toaster richColors position="top-center" />
    </ThemeProvider>
  );
}
