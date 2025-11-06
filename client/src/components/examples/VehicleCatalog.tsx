import { LanguageProvider } from '@/contexts/LanguageContext';
import VehicleCatalog from '../VehicleCatalog';

export default function VehicleCatalogExample() {
  return (
    <LanguageProvider>
      <VehicleCatalog />
    </LanguageProvider>
  );
}
