import { Gauge, Fuel, Users, Wind, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';

interface VehicleCardProps {
  vehicle: {
    id: string;
    name: string;
    category: string;
    pricePerDay: number;
    transmission: string;
    fuel: string;
    seats: number;
    imageUrl: string;
    badge?: string | null;
    rating: number;
  };
  onBook?: () => void;
}

export default function VehicleCard({ vehicle, onBook }: VehicleCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all hover:scale-105 hover:shadow-xl">
      <div className="relative">
        <img
          src={vehicle.imageUrl}
          alt={vehicle.name}
          className="w-full h-48 object-cover"
        />
        {vehicle.badge && (
          <Badge
            variant={vehicle.badge.includes('Promo') ? 'destructive' : 'default'}
            className="absolute top-2 ltr:right-2 rtl:left-2"
          >
            {vehicle.badge}
          </Badge>
        )}
      </div>
      
      <CardContent className="p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">
          {vehicle.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${i < vehicle.rating ? 'fill-primary text-primary' : 'text-muted'}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Gauge className="h-4 w-4" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Fuel className="h-4 w-4" />
            <span>{vehicle.fuel}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{vehicle.seats} {t({ ar: 'مقاعد', fr: 'places' })}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Wind className="h-4 w-4" />
            <span>{t({ ar: 'مكيف', fr: 'Climatisé' })}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-3xl font-bold text-primary">
              {vehicle.pricePerDay} DH
            </div>
            <div className="text-sm text-muted-foreground">
              {t({ ar: 'في اليوم', fr: 'par jour' })}
            </div>
          </div>
        </div>

        <Button
          className="w-full hover-elevate active-elevate-2"
          onClick={onBook}
          data-testid={`button-book-${vehicle.id}`}
        >
          {t({ ar: 'احجز الآن', fr: 'Réserver maintenant' })}
        </Button>
      </CardContent>
    </Card>
  );
}
