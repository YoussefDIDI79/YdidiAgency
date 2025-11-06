import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StatsCounter from "@/components/StatsCounter";
import FeaturesGrid from "@/components/FeaturesGrid";
import VehicleCatalog from "@/components/VehicleCatalog";
import DestinationsSection from "@/components/DestinationsSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BookingWizard from "@/components/BookingWizard";
import FAQSection from "@/components/FAQSection";
import BlogSection from "@/components/BlogSection";
import Newsletter from "@/components/Newsletter";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <LanguageProvider>
            <div className="min-h-screen bg-background">
              <Header />
              <main>
                <HeroSection />
                <StatsCounter />
                <FeaturesGrid />
                <VehicleCatalog />
                <DestinationsSection />
                <AboutSection />
                <TestimonialsSection />
                <BookingWizard />
                <FAQSection />
                <BlogSection />
                <Newsletter />
                <ContactSection />
              </main>
              <Footer />
              <FloatingWidgets />
            </div>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
