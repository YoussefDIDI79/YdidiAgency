import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

export default function Newsletter() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    toast({
      title: t({ ar: 'تم الاشتراك بنجاح!', fr: 'Inscription réussie!' }),
      description: t({ ar: 'احصل على خصم 10% على حجزك الأول', fr: 'Obtenez -10% sur votre première location' }),
    });
    setEmail('');
  };

  return (
    <section className="py-16 md:py-20 bg-primary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="p-8 md:p-12 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
              <Mail className="h-8 w-8 text-primary-foreground" />
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
              {t({ ar: 'اشترك في نشرتنا الإخبارية', fr: 'Inscrivez-vous à notre newsletter' })}
            </h2>
            <p className="text-muted-foreground mb-4">
              {t({ ar: 'احصل على خصم 10% على حجزك الأول', fr: 'Recevez -10% sur votre première location' })}
            </p>
            <p className="text-sm text-primary font-semibold">
              {t({ ar: '+2,500 مشترك', fr: '+2,500 abonnés' })}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder={t({ ar: 'بريدك الإلكتروني', fr: 'Votre email' })}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="input-newsletter-email"
              className="flex-1"
              required
            />
            <Button
              type="submit"
              data-testid="button-subscribe"
              className="hover-elevate active-elevate-2"
            >
              <Send className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
              {t({ ar: 'اشترك', fr: 'S\'inscrire' })}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}
