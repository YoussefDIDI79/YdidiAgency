import { Award, Target, Heart, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: { ar: 'الثقة', fr: 'Confiance' },
      description: { ar: 'شفافية كاملة في جميع معاملاتنا', fr: 'Transparence totale dans toutes nos transactions' }
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: { ar: 'التميز', fr: 'Excellence' },
      description: { ar: 'التزام بأعلى معايير الجودة', fr: 'Engagement envers les plus hauts standards de qualité' }
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: { ar: 'الأصالة المغربية', fr: 'Authenticité marocaine' },
      description: { ar: 'فخورون بجذورنا وتراثنا', fr: 'Fiers de nos racines et de notre héritage' }
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: { ar: 'رضا العملاء', fr: 'Satisfaction client' },
      description: { ar: 'هدفنا الأساسي هو إسعادكم', fr: 'Notre objectif principal est de vous satisfaire' }
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'من نحن', fr: 'À propos de nous' })}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
            {t({ ar: 'وكالة يديدي - شريكك الموثوق لتأجير السيارات في المغرب منذ سنوات', fr: 'Agence Ydidi - Votre partenaire de confiance pour la location de voitures au Maroc depuis des années' })}
          </p>
        </div>

        {/* Mission */}
        <Card className="mb-12 hover-elevate">
          <CardContent className="p-8 md:p-12 text-center">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
              {t({ ar: 'مهمتنا', fr: 'Notre mission' })}
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {t({ ar: 'جعل كل رحلة لا تُنسى من خلال توفير سيارات عالية الجودة وخدمة استثنائية', fr: 'Rendre chaque trajet mémorable en fournissant des véhicules de haute qualité et un service exceptionnel' })}
            </p>
          </CardContent>
        </Card>

        {/* Values */}
        <div>
          <h3 className="text-2xl font-serif font-bold text-foreground text-center mb-8">
            {t({ ar: 'قيمنا', fr: 'Nos valeurs' })}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="hover-elevate active-elevate-2 transition-all hover:scale-105"
                data-testid={`value-${index}`}
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4 text-primary">
                    {value.icon}
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    {t(value.title)}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {t(value.description)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
