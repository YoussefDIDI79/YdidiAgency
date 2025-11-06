import { Car, Shield, CreditCard, Wrench, Gift, Fuel, MapPin, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

export default function FeaturesGrid() {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Car className="h-8 w-8" />,
      title: { ar: 'سيارات حديثة', fr: 'Voitures récentes' },
      description: { ar: 'أقل من سنتين', fr: 'Moins de 2 ans' }
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: { ar: 'تأمين شامل', fr: 'Assurance tous risques' },
      description: { ar: 'مشمول في السعر', fr: 'Incluse dans le prix' }
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: { ar: 'دفع مرن', fr: 'Paiement flexible' },
      description: { ar: 'نقدي، بطاقة، تحويل', fr: 'Espèces, carte, virement' }
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: { ar: 'مساعدة 24/7', fr: 'Assistance 24/7' },
      description: { ar: 'في جميع أنحاء المغرب', fr: 'Partout au Maroc' }
    },
    {
      icon: <Gift className="h-8 w-8" />,
      title: { ar: 'تخفيضات', fr: 'Réductions' },
      description: { ar: 'للإيجار طويل المدى', fr: 'Long terme' }
    },
    {
      icon: <Fuel className="h-8 w-8" />,
      title: { ar: 'خيارات وقود', fr: 'Options carburant' },
      description: { ar: 'مرونة في التزود', fr: 'Flexibles' }
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: { ar: 'توصيل', fr: 'Livraison' },
      description: { ar: 'منزل/مطار', fr: 'Domicile/aéroport' }
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: { ar: 'سائق', fr: 'Chauffeur' },
      description: { ar: 'متاح عند الطلب', fr: 'Sur demande' }
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'لماذا تختار وكالة يديدي؟', fr: 'Pourquoi choisir Agence Ydidi?' })}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t({ ar: 'نقدم أفضل الخدمات لضمان راحتك', fr: 'Nous offrons les meilleurs services pour votre confort' })}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="hover-elevate active-elevate-2 transition-all hover:scale-105 hover:shadow-lg cursor-pointer"
              data-testid={`feature-${index}`}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4 text-primary">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {t(feature.title)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(feature.description)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
