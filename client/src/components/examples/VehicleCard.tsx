import { LanguageProvider } from '@/contexts/LanguageContext';
import VehicleCard from '../VehicleCard';
import mercedesImg from '@assets/generated_images/Mercedes_in_Moroccan_medina_f050af0c.png';

export default function VehicleCardExample() {
  const mockVehicle = {
    id: '1',
    name: 'Mercedes Classe C',
    category: 'Luxe',
    pricePerDay: 1200,
    transmission: 'Automatique',
    fuel: 'Diesel',
    seats: 5,
    imageUrl: mercedesImg,
    badge: 'Populaire',
    rating: 5,
  };

  return (
    <LanguageProvider>
      <div className="p-4 max-w-sm">
        <VehicleCard vehicle={mockVehicle} onBook={() => console.log('Book clicked')} />
      </div>
    </LanguageProvider>
  );
}
