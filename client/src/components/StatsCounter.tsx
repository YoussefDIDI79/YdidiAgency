import { useState, useEffect, useRef } from 'react';
import { Users, Car, MapPin, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Stat {
  icon: React.ReactNode;
  value: number;
  label: { ar: string; fr: string };
  suffix?: string;
}

export default function StatsCounter() {
  const { t } = useLanguage();
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const stats: Stat[] = [
    { icon: <Users className="h-8 w-8" />, value: 5000, label: { ar: 'عميل راضٍ', fr: 'Clients satisfaits' }, suffix: '+' },
    { icon: <Car className="h-8 w-8" />, value: 50, label: { ar: 'سيارة متاحة', fr: 'Véhicules disponibles' }, suffix: '+' },
    { icon: <MapPin className="h-8 w-8" />, value: 15, label: { ar: 'مدينة مغطاة', fr: 'Villes couvertes' } },
    { icon: <Star className="h-8 w-8" />, value: 4.9, label: { ar: 'تقييم العملاء', fr: 'Note clients' }, suffix: '/5' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          animateCounters();
          setHasAnimated(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    stats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          setCounts((prev) => {
            const newCounts = [...prev];
            newCounts[index] = stat.value;
            return newCounts;
          });
          clearInterval(timer);
        } else {
          setCounts((prev) => {
            const newCounts = [...prev];
            newCounts[index] = current;
            return newCounts;
          });
        }
      }, interval);
    });
  };

  return (
    <section ref={sectionRef} className="py-12 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg bg-card hover-elevate active-elevate-2 transition-transform hover:scale-105"
              data-testid={`stat-${index}`}
            >
              <div className="flex justify-center mb-3 text-primary">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {index === 3 ? counts[index].toFixed(1) : Math.floor(counts[index])}
                {stat.suffix}
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                {t(stat.label)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
