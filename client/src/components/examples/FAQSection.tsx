import { LanguageProvider } from '@/contexts/LanguageContext';
import FAQSection from '../FAQSection';

export default function FAQSectionExample() {
  return (
    <LanguageProvider>
      <FAQSection />
    </LanguageProvider>
  );
}
