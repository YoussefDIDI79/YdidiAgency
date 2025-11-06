import { LanguageProvider } from '@/contexts/LanguageContext';
import FeaturesGrid from '../FeaturesGrid';

export default function FeaturesGridExample() {
  return (
    <LanguageProvider>
      <FeaturesGrid />
    </LanguageProvider>
  );
}
