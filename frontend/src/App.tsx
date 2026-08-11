import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import { AppRoutes } from "@/routes/AppRoutes";

export function App() {
  return (
    <div className="app-shell">
      <ScrollProgress />
      <Navbar />
      <AppRoutes />
      <Footer />
    </div>
  );
}
