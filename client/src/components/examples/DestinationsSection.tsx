import { LanguageProvider } from '@/contexts/LanguageContext';
import DestinationsSection from '../DestinationsSection';

export default function DestinationsSectionExample() {
  return (
    <LanguageProvider>
      <DestinationsSection />
    </LanguageProvider>
  );
}
