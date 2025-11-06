import { LanguageProvider } from '@/contexts/LanguageContext';
import { Toaster } from '@/components/ui/toaster';
import BookingWizard from '../BookingWizard';

export default function BookingWizardExample() {
  return (
    <LanguageProvider>
      <BookingWizard />
      <Toaster />
    </LanguageProvider>
  );
}
