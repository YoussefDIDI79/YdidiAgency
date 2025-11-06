import { useState } from 'react';
import { Menu, X, Moon, Sun, Phone, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { label: { ar: 'الرئيسية', fr: 'Accueil' }, href: '#home' },
    { label: { ar: 'السيارات', fr: 'Véhicules' }, href: '#vehicles' },
    { label: { ar: 'الوجهات', fr: 'Destinations' }, href: '#destinations' },
    { label: { ar: 'من نحن', fr: 'À propos' }, href: '#about' },
    { label: { ar: 'اتصل بنا', fr: 'Contact' }, href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="p-2 bg-primary rounded-md">
              <Car className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-serif font-bold text-foreground">
                Agence Ydidi
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                {t({ ar: '100% مغربي', fr: '100% Marocain' })}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection(item.href)}
                data-testid={`link-${item.href.slice(1)}`}
                className="hover-elevate active-elevate-2"
              >
                {t(item.label)}
              </Button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === 'ar' ? 'fr' : 'ar')}
              data-testid="button-language-toggle"
              className="hover-elevate active-elevate-2 text-xs sm:text-sm"
            >
              {language === 'ar' ? '🇫🇷 FR' : '🇲🇦 AR'}
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="hover-elevate active-elevate-2 hidden md:flex"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* CTA Button */}
            <Button
              variant="default"
              size="sm"
              onClick={() => scrollToSection('#booking')}
              data-testid="button-reservation-express"
              className="hidden md:flex animate-pulse hover-elevate active-elevate-2"
            >
              <Phone className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
              {t({ ar: 'احجز الآن', fr: 'Réservation' })}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
              className="lg:hidden hover-elevate active-elevate-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Button
                  key={item.href}
                  variant="ghost"
                  onClick={() => scrollToSection(item.href)}
                  data-testid={`mobile-link-${item.href.slice(1)}`}
                  className="justify-start hover-elevate active-elevate-2"
                >
                  {t(item.label)}
                </Button>
              ))}
              <Button
                variant="default"
                onClick={() => scrollToSection('#booking')}
                data-testid="mobile-button-reservation"
                className="hover-elevate active-elevate-2"
              >
                <Phone className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
                {t({ ar: 'احجز الآن', fr: 'Réserver maintenant' })}
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
