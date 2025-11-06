import { Car, Facebook, Instagram, Youtube } from 'lucide-react';
import { FaWhatsapp, FaTiktok } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-primary rounded-md">
                <Car className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-serif font-bold text-foreground">Agence Ydidi</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {t({ ar: 'وكالة تأجير السيارات الرائدة في المغرب', fr: 'Agence de location de voitures leader au Maroc' })}
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-whatsapp">
                <FaWhatsapp className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-tiktok">
                <FaTiktok className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-youtube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t({ ar: 'روابط سريعة', fr: 'Liens rapides' })}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-muted-foreground hover:text-primary transition-colors">{t({ ar: 'الرئيسية', fr: 'Accueil' })}</a></li>
              <li><a href="#vehicles" className="text-muted-foreground hover:text-primary transition-colors">{t({ ar: 'السيارات', fr: 'Véhicules' })}</a></li>
              <li><a href="#destinations" className="text-muted-foreground hover:text-primary transition-colors">{t({ ar: 'الوجهات', fr: 'Destinations' })}</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">{t({ ar: 'من نحن', fr: 'À propos' })}</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">{t({ ar: 'اتصل بنا', fr: 'Contact' })}</a></li>
            </ul>
          </div>

          {/* Vehicles */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t({ ar: 'سياراتنا', fr: 'Nos véhicules' })}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><span className="text-muted-foreground">{t({ ar: 'سيارات فاخرة', fr: 'Véhicules de luxe' })}</span></li>
              <li><span className="text-muted-foreground">{t({ ar: 'سيارات دفع رباعي', fr: 'SUV' })}</span></li>
              <li><span className="text-muted-foreground">{t({ ar: 'سيارات سيدان', fr: 'Berlines' })}</span></li>
              <li><span className="text-muted-foreground">{t({ ar: 'سيارات مدينية', fr: 'Citadines' })}</span></li>
              <li><span className="text-muted-foreground">{t({ ar: 'سيارات اقتصادية', fr: 'Économiques' })}</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t({ ar: 'اتصل بنا', fr: 'Contact' })}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Av. Mohammed V</li>
              <li>Khénifra 54000, Maroc</li>
              <li>+212 6XX-XXXXXX</li>
              <li>contact@agenceydidi.ma</li>
              <li>{t({ ar: 'الإثنين - الأحد: 8:00 - 20:00', fr: 'Lun-Dim: 8h-20h' })}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} Agence Ydidi - {t({ ar: 'جميع الحقوق محفوظة', fr: 'Tous droits réservés' })} | 
              {t({ ar: ' طُور بـ ❤️ في المغرب', fr: ' Développé avec ❤️ au Maroc' })}
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>{t({ ar: 'نقدي', fr: 'Cash' })}</span>
              <span>Visa</span>
              <span>Mastercard</span>
              <span>{t({ ar: 'تحويل', fr: 'Virement' })}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
