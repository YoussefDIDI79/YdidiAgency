import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { testimonials } from '@/lib/mockData';

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'ماذا يقول عملاؤنا', fr: 'Ce que disent nos clients' })}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t({ ar: 'آراء حقيقية من عملاء راضين', fr: 'Avis authentiques de clients satisfaits' })}
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="hover-elevate">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="text-center md:text-left flex-1">
                  <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                    <h3 className="text-xl font-semibold text-foreground">
                      {testimonials[currentIndex].name}
                    </h3>
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-muted-foreground">{testimonials[currentIndex].city}</p>
                  <div className="flex items-center gap-1 mt-2 justify-center md:justify-start">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </div>

              <blockquote className="text-lg text-foreground mb-6 text-center md:text-left">
                "{t(testimonials[currentIndex].comment)}"
              </blockquote>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{testimonials[currentIndex].vehicle}</span>
                <span>{testimonials[currentIndex].date}</span>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              data-testid="button-prev-testimonial"
              className="hover-elevate active-elevate-2"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-muted'
                  }`}
                  data-testid={`indicator-testimonial-${index}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              data-testid="button-next-testimonial"
              className="hover-elevate active-elevate-2"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
