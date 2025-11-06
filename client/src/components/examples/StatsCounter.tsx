import { LanguageProvider } from '@/contexts/LanguageContext';
import StatsCounter from '../StatsCounter';

export default function StatsCounterExample() {
  return (
    <LanguageProvider>
      <StatsCounter />
    </LanguageProvider>
  );
}
