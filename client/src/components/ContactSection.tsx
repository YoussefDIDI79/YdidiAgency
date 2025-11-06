import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function ContactSection() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    type: '',
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    toast({
      title: t({ ar: 'تم إرسال رسالتك', fr: 'Message envoyé' }),
      description: t({ ar: 'سنتواصل معك قريبًا', fr: 'Nous vous contacterons bientôt' }),
    });
    setFormData({ type: '', name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'اتصل بنا', fr: 'Contactez-nous' })}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t({ ar: 'نحن هنا لمساعدتك', fr: 'Nous sommes là pour vous aider' })}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Card>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t({ ar: 'نوع الطلب', fr: 'Type de demande' })}
                  </label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger data-testid="select-request-type">
                      <SelectValue placeholder={t({ ar: 'اختر نوع الطلب', fr: 'Sélectionnez le type' })} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reservation">{t({ ar: 'حجز', fr: 'Réservation' })}</SelectItem>
                      <SelectItem value="info">{t({ ar: 'معلومات', fr: 'Information' })}</SelectItem>
                      <SelectItem value="complaint">{t({ ar: 'شكوى', fr: 'Réclamation' })}</SelectItem>
                      <SelectItem value="partnership">{t({ ar: 'شراكة', fr: 'Partenariat' })}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t({ ar: 'الاسم', fr: 'Nom' })}
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    data-testid="input-name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t({ ar: 'البريد الإلكتروني', fr: 'Email' })}
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    data-testid="input-email"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t({ ar: 'الهاتف', fr: 'Téléphone' })}
                  </label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    data-testid="input-phone"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t({ ar: 'الرسالة', fr: 'Message' })}
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    data-testid="textarea-message"
                    required
                  />
                </div>

                <Button type="submit" className="w-full hover-elevate active-elevate-2" data-testid="button-submit-contact">
                  {t({ ar: 'إرسال', fr: 'Envoyer' })}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">{t({ ar: 'العنوان', fr: 'Adresse' })}</h3>
                    <p className="text-muted-foreground">Av. Mohammed V, Khénifra 54000, Maroc</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">{t({ ar: 'الهاتف', fr: 'Téléphone' })}</h3>
                    <p className="text-muted-foreground">+212 6XX-XXXXXX</p>
                    <p className="text-muted-foreground">+212 5XX-XXXXXX</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">{t({ ar: 'البريد الإلكتروني', fr: 'Email' })}</h3>
                    <p className="text-muted-foreground">contact@agenceydidi.ma</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">{t({ ar: 'ساعات العمل', fr: 'Horaires' })}</h3>
                    <p className="text-muted-foreground">{t({ ar: 'الإثنين - الأحد: 8:00 - 20:00', fr: 'Lun-Dim: 8h-20h' })}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
