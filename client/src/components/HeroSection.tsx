import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { heroImages } from '@/lib/mockData';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <section id="home" className="relative h-[90vh] overflow-hidden bg-card">
      {/* Background Slider */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          </div>
        ))}
      </div>

      {/* Moroccan Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTMwIDBMMzAgNjBNMCAzMEw2MCAzMCIgc3Ryb2tlPSIjRDRBRjM3IiBzdHJva2Utd2lkdGg9IjAuNSIgb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-10" />

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute ltr:left-4 rtl:right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
        data-testid="button-prev-slide"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute ltr:right-4 rtl:left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
        data-testid="button-next-slide"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Slogans */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-4 drop-shadow-lg">
            {t({ ar: 'رحلتك تبدأ من هنا', fr: 'Votre voyage commence ici' })}
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white/90 mb-8 drop-shadow-lg">
            {t({ ar: 'استأجر أفضل السيارات في المغرب', fr: 'Louez les meilleures voitures au Maroc' })}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              variant="default"
              onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-reserve-now"
              className="w-full sm:w-auto animate-pulse hover-elevate active-elevate-2 text-lg font-semibold"
            >
              <Calendar className="ltr:mr-2 rtl:ml-2 h-5 w-5" />
              {t({ ar: 'احجز الآن', fr: 'Réserver' })}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.querySelector('#vehicles')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-discover"
              className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-white/50 text-white hover:bg-white/20 hover-elevate active-elevate-2 text-lg"
            >
              <Search className="ltr:mr-2 rtl:ml-2 h-5 w-5" />
              {t({ ar: 'استكشف السيارات', fr: 'Découvrir' })}
            </Button>
            <Button
              size="lg"
              variant="destructive"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-contact"
              className="w-full sm:w-auto hover-elevate active-elevate-2 text-lg"
            >
              {t({ ar: 'اتصل بنا', fr: 'Contact' })}
            </Button>
          </div>

          {/* Slide Indicators */}
          <div className="flex items-center justify-center gap-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-white/50'
                }`}
                data-testid={`indicator-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
