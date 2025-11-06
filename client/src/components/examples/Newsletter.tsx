import { LanguageProvider } from '@/contexts/LanguageContext';
import { Toaster } from '@/components/ui/toaster';
import Newsletter from '../Newsletter';

export default function NewsletterExample() {
  return (
    <LanguageProvider>
      <Newsletter />
      <Toaster />
    </LanguageProvider>
  );
}
