import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/contexts/LanguageContext';
import { vehicles } from '@/lib/mockData';
import VehicleCard from './VehicleCard';

export default function VehicleCatalog() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: { ar: 'الكل', fr: 'Tous' } },
    { id: 'Luxe', label: { ar: 'فاخرة', fr: 'Luxe' } },
    { id: 'SUV', label: { ar: 'دفع رباعي', fr: 'SUV' } },
    { id: 'Berlines', label: { ar: 'سيدان', fr: 'Berlines' } },
    { id: 'Citadines', label: { ar: 'مدينية', fr: 'Citadines' } },
    { id: 'Économiques', label: { ar: 'اقتصادية', fr: 'Économiques' } },
  ];

  const filteredVehicles = selectedCategory === 'all'
    ? vehicles
    : vehicles.filter((v) => v.category === selectedCategory);

  const handleBook = (vehicleId: string) => {
    console.log('Booking vehicle:', vehicleId);
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="vehicles" className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'اكتشف أسطولنا', fr: 'Découvrez notre flotte' })}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t({ ar: 'اختر من بين أكثر من 50 سيارة حديثة', fr: 'Choisissez parmi plus de 50 véhicules modernes' })}
          </p>
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-8">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                data-testid={`tab-${category.id}`}
                className="hover-elevate active-elevate-2"
              >
                {t(category.label)}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onBook={() => handleBook(vehicle.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
