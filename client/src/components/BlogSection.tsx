import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { blogArticles } from '@/lib/mockData';

export default function BlogSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'مدونتنا', fr: 'Notre blog' })}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t({ ar: 'نصائح وأخبار حول السفر في المغرب', fr: 'Conseils et actualités sur les voyages au Maroc' })}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {blogArticles.map((article) => (
            <Card
              key={article.id}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
              data-testid={`blog-${article.id}`}
            >
              <img
                src={article.image}
                alt={t(article.title)}
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {t(article.title)}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t(article.excerpt)}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover-elevate active-elevate-2 px-0"
                >
                  {t({ ar: 'اقرأ المزيد', fr: 'Lire plus' })}
                  <ArrowRight className="ltr:ml-2 rtl:mr-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            data-testid="button-view-all-articles"
            className="hover-elevate active-elevate-2"
          >
            {t({ ar: 'عرض جميع المقالات', fr: 'Voir tous les articles' })}
          </Button>
        </div>
      </div>
    </section>
  );
}
