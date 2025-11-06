import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useLanguage } from '@/contexts/LanguageContext';
import { faqData } from '@/lib/mockData';

export default function FAQSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {t({ ar: 'الأسئلة الشائعة', fr: 'Questions fréquentes' })}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t({ ar: 'إجابات على أسئلتك الأكثر شيوعًا', fr: 'Réponses à vos questions les plus courantes' })}
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqData.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger
                data-testid={`faq-question-${index}`}
                className="hover-elevate text-left"
              >
                {t(faq.question)}
              </AccordionTrigger>
              <AccordionContent data-testid={`faq-answer-${index}`}>
                {t(faq.answer)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
