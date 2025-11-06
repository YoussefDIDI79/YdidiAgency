import { LanguageProvider } from '@/contexts/LanguageContext';
import TestimonialsSection from '../TestimonialsSection';

export default function TestimonialsSectionExample() {
  return (
    <LanguageProvider>
      <TestimonialsSection />
    </LanguageProvider>
  );
}
