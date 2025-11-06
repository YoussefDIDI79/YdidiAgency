import { useState } from 'react';
import { Calendar, MapPin, CheckCircle, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { cities, vehicles } from '@/lib/mockData';

export default function BookingWizard() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    vehicleId: '',
    pickupCity: '',
    returnCity: '',
    pickupDate: '',
    returnDate: '',
    addGPS: false,
    addBabySeat: false,
    addDriver: false,
    addPremiumInsurance: false,
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    customerWhatsApp: '',
    customerID: '',
    paymentMethod: '',
  });

  const calculateTotal = () => {
    const selectedVehicle = vehicles.find((v) => v.id === formData.vehicleId);
    if (!selectedVehicle || !formData.pickupDate || !formData.returnDate) return 0;

    const days = Math.ceil(
      (new Date(formData.returnDate).getTime() - new Date(formData.pickupDate).getTime()) / (1000 * 60 * 60 * 24)
    );

    let total = selectedVehicle.pricePerDay * days;
    if (formData.addGPS) total += 50 * days;
    if (formData.addBabySeat) total += 30 * days;
    if (formData.addDriver) total += 500 * days;
    if (formData.addPremiumInsurance) total += 100 * days;

    return total;
  };

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const reservationNumber = `YDI-${Date.now()}`;
    console.log('Booking submitted:', { ...formData, reservationNumber, total: calculateTotal() });
    toast({
      title: t({ ar: 'تم الحجز بنجاح!', fr: 'Réservation confirmée!' }),
      description: `${t({ ar: 'رقم الحجز', fr: 'Numéro de réservation' })}: ${reservationNumber}`,
    });
    setStep(1);
    setFormData({
      vehicleId: '',
      pickupCity: '',
      returnCity: '',
      pickupDate: '',
      returnDate: '',
      addGPS: false,
      addBabySeat: false,
      addDriver: false,
      addPremiumInsurance: false,
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      customerWhatsApp: '',
      customerID: '',
      paymentMethod: '',
    });
  };

  return (
    <section id="booking" className="py-16 md:py-24 bg-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'احجز سيارتك', fr: 'Réservez votre véhicule' })}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t({ ar: 'اتبع الخطوات للحجز', fr: 'Suivez les étapes pour réserver' })}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  s <= step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}
              >
                {s}
              </div>
              {s < 5 && <div className={`w-12 h-1 ${s < step ? 'bg-primary' : 'bg-muted'}`} />}
            </div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && t({ ar: 'اختر السيارة', fr: 'Choisissez le véhicule' })}
              {step === 2 && t({ ar: 'التواريخ والأماكن', fr: 'Dates et lieux' })}
              {step === 3 && t({ ar: 'خيارات إضافية', fr: 'Options supplémentaires' })}
              {step === 4 && t({ ar: 'معلوماتك', fr: 'Vos informations' })}
              {step === 5 && t({ ar: 'ملخص', fr: 'Récapitulatif' })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Step 1: Vehicle Selection */}
            {step === 1 && (
              <div className="space-y-4">
                <label className="block text-sm font-medium">
                  {t({ ar: 'اختر السيارة', fr: 'Sélectionnez un véhicule' })}
                </label>
                <Select value={formData.vehicleId} onValueChange={(value) => setFormData({ ...formData, vehicleId: value })}>
                  <SelectTrigger data-testid="select-vehicle">
                    <SelectValue placeholder={t({ ar: 'اختر سيارة', fr: 'Choisir un véhicule' })} />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map((vehicle) => (
                      <SelectItem key={vehicle.id} value={vehicle.id}>
                        {vehicle.name} - {vehicle.pricePerDay} DH/{t({ ar: 'يوم', fr: 'jour' })}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Step 2: Dates and Locations */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <MapPin className="inline h-4 w-4 ltr:mr-1 rtl:ml-1" />
                      {t({ ar: 'مدينة الاستلام', fr: 'Ville de départ' })}
                    </label>
                    <Select value={formData.pickupCity} onValueChange={(value) => setFormData({ ...formData, pickupCity: value })}>
                      <SelectTrigger data-testid="select-pickup-city">
                        <SelectValue placeholder={t({ ar: 'اختر المدينة', fr: 'Sélectionnez' })} />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <MapPin className="inline h-4 w-4 ltr:mr-1 rtl:ml-1" />
                      {t({ ar: 'مدينة الإرجاع', fr: 'Ville de retour' })}
                    </label>
                    <Select value={formData.returnCity} onValueChange={(value) => setFormData({ ...formData, returnCity: value })}>
                      <SelectTrigger data-testid="select-return-city">
                        <SelectValue placeholder={t({ ar: 'اختر المدينة', fr: 'Sélectionnez' })} />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Calendar className="inline h-4 w-4 ltr:mr-1 rtl:ml-1" />
                      {t({ ar: 'تاريخ الاستلام', fr: 'Date de départ' })}
                    </label>
                    <Input
                      type="date"
                      value={formData.pickupDate}
                      onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                      data-testid="input-pickup-date"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Calendar className="inline h-4 w-4 ltr:mr-1 rtl:ml-1" />
                      {t({ ar: 'تاريخ الإرجاع', fr: 'Date de retour' })}
                    </label>
                    <Input
                      type="date"
                      value={formData.returnDate}
                      onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                      data-testid="input-return-date"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Options */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 rtl:space-x-reverse p-4 rounded-lg hover-elevate">
                  <Checkbox
                    id="gps"
                    checked={formData.addGPS}
                    onCheckedChange={(checked) => setFormData({ ...formData, addGPS: checked as boolean })}
                    data-testid="checkbox-gps"
                  />
                  <label htmlFor="gps" className="flex-1 cursor-pointer">
                    GPS (+50 DH/{t({ ar: 'يوم', fr: 'jour' })})
                  </label>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse p-4 rounded-lg hover-elevate">
                  <Checkbox
                    id="babyseat"
                    checked={formData.addBabySeat}
                    onCheckedChange={(checked) => setFormData({ ...formData, addBabySeat: checked as boolean })}
                    data-testid="checkbox-babyseat"
                  />
                  <label htmlFor="babyseat" className="flex-1 cursor-pointer">
                    {t({ ar: 'كرسي طفل', fr: 'Siège bébé' })} (+30 DH/{t({ ar: 'يوم', fr: 'jour' })})
                  </label>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse p-4 rounded-lg hover-elevate">
                  <Checkbox
                    id="driver"
                    checked={formData.addDriver}
                    onCheckedChange={(checked) => setFormData({ ...formData, addDriver: checked as boolean })}
                    data-testid="checkbox-driver"
                  />
                  <label htmlFor="driver" className="flex-1 cursor-pointer">
                    {t({ ar: 'سائق', fr: 'Chauffeur' })} (+500 DH/{t({ ar: 'يوم', fr: 'jour' })})
                  </label>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse p-4 rounded-lg hover-elevate">
                  <Checkbox
                    id="insurance"
                    checked={formData.addPremiumInsurance}
                    onCheckedChange={(checked) => setFormData({ ...formData, addPremiumInsurance: checked as boolean })}
                    data-testid="checkbox-insurance"
                  />
                  <label htmlFor="insurance" className="flex-1 cursor-pointer">
                    {t({ ar: 'تأمين بريميوم', fr: 'Assurance Premium' })} (+100 DH/{t({ ar: 'يوم', fr: 'jour' })})
                  </label>
                </div>
              </div>
            )}

            {/* Step 4: Customer Info */}
            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">{t({ ar: 'الاسم الكامل', fr: 'Nom complet' })}</label>
                  <Input
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    data-testid="input-customer-name"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">{t({ ar: 'البريد الإلكتروني', fr: 'Email' })}</label>
                    <Input
                      type="email"
                      value={formData.customerEmail}
                      onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                      data-testid="input-customer-email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t({ ar: 'الهاتف', fr: 'Téléphone' })}</label>
                    <Input
                      type="tel"
                      value={formData.customerPhone}
                      onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                      data-testid="input-customer-phone"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t({ ar: 'رقم الهوية/جواز السفر', fr: 'CIN/Passeport' })}</label>
                  <Input
                    value={formData.customerID}
                    onChange={(e) => setFormData({ ...formData, customerID: e.target.value })}
                    data-testid="input-customer-id"
                  />
                </div>
              </div>
            )}

            {/* Step 5: Summary */}
            {step === 5 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>{t({ ar: 'السيارة', fr: 'Véhicule' })}:</span>
                    <span className="font-semibold">{vehicles.find((v) => v.id === formData.vehicleId)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t({ ar: 'من', fr: 'De' })}:</span>
                    <span className="font-semibold">{formData.pickupCity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t({ ar: 'إلى', fr: 'À' })}:</span>
                    <span className="font-semibold">{formData.returnCity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t({ ar: 'التواريخ', fr: 'Dates' })}:</span>
                    <span className="font-semibold">
                      {formData.pickupDate} - {formData.returnDate}
                    </span>
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-2xl font-bold text-primary">
                    <span>{t({ ar: 'المجموع', fr: 'Total' })}:</span>
                    <span>{calculateTotal()} DH</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <CreditCard className="inline h-4 w-4 ltr:mr-1 rtl:ml-1" />
                    {t({ ar: 'طريقة الدفع', fr: 'Mode de paiement' })}
                  </label>
                  <Select value={formData.paymentMethod} onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}>
                    <SelectTrigger data-testid="select-payment-method">
                      <SelectValue placeholder={t({ ar: 'اختر طريقة الدفع', fr: 'Choisir' })} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">{t({ ar: 'نقدي', fr: 'Espèces' })}</SelectItem>
                      <SelectItem value="card">{t({ ar: 'بطاقة', fr: 'Carte bancaire' })}</SelectItem>
                      <SelectItem value="transfer">{t({ ar: 'تحويل', fr: 'Virement' })}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-6 gap-4">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={step === 1}
                data-testid="button-prev-step"
                className="hover-elevate active-elevate-2"
              >
                {t({ ar: 'السابق', fr: 'Précédent' })}
              </Button>
              {step < 5 ? (
                <Button
                  onClick={handleNext}
                  data-testid="button-next-step"
                  className="hover-elevate active-elevate-2"
                >
                  {t({ ar: 'التالي', fr: 'Suivant' })}
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  data-testid="button-confirm-booking"
                  className="hover-elevate active-elevate-2"
                >
                  <CheckCircle className="ltr:mr-2 rtl:ml-2 h-5 w-5" />
                  {t({ ar: 'تأكيد الحجز', fr: 'Confirmer' })}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
