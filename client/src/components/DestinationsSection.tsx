import { MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { destinations } from '@/lib/mockData';

export default function DestinationsSection() {
  const { t } = useLanguage();

  return (
    <section id="destinations" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'وجهاتنا الشعبية', fr: 'Nos destinations populaires' })}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t({ ar: 'نغطي 15 مدينة في جميع أنحاء المملكة', fr: 'Nous couvrons 15 villes à travers le royaume' })}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.slice(0, 9).map((destination) => (
            <Card
              key={destination.id}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
              data-testid={`destination-${destination.id}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={destination.image}
                  alt={t(destination.name)}
                  className="w-full h-full object-cover transition-transform hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {t(destination.name)}
                  </h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-3">
                  {t(destination.description)}
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{t({ ar: 'من خنيفرة', fr: 'Depuis Khénifra' })}</span>
                  </div>
                  <div className="flex items-center gap-1 text-primary font-semibold">
                    <Clock className="h-4 w-4" />
                    <span>{destination.distance}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
