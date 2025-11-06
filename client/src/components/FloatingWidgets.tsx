import { useState, useEffect } from 'react';
import { Phone, ArrowUp, MessageCircle } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function FloatingWidgets() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/212600000000', '_blank');
  };

  const openCall = () => {
    window.location.href = 'tel:+212600000000';
  };

  return (
    <>
      {/* WhatsApp Button */}
      <div className="fixed ltr:right-4 rtl:left-4 bottom-4 z-50">
        <div className="relative">
          <Button
            size="icon"
            onClick={openWhatsApp}
            data-testid="button-whatsapp"
            className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg animate-pulse hover-elevate active-elevate-2"
          >
            <FaWhatsapp className="h-7 w-7" />
          </Button>
          <Badge className="absolute -top-2 -right-2 bg-green-500 border-2 border-white">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
          </Badge>
        </div>
      </div>

      {/* Call Button */}
      <div className="fixed ltr:left-4 rtl:right-4 bottom-4 z-50">
        <Button
          size="icon"
          variant="destructive"
          onClick={openCall}
          data-testid="button-call"
          className="h-14 w-14 rounded-full shadow-lg hover-elevate active-elevate-2"
        >
          <Phone className="h-6 w-6" />
        </Button>
      </div>

      {/* Chatbot */}
      <div className="fixed ltr:right-20 rtl:left-20 bottom-4 z-50">
        <Button
          size="icon"
          onClick={() => console.log('Chatbot opened')}
          data-testid="button-chatbot"
          className="h-12 w-12 rounded-full bg-primary shadow-lg hover-elevate active-elevate-2"
        >
          <MessageCircle className="h-5 w-5" />
        </Button>
      </div>

      {/* Scroll to Top */}
      {showScrollTop && (
        <div className="fixed ltr:right-4 rtl:left-4 bottom-24 z-50">
          <Button
            size="icon"
            variant="secondary"
            onClick={scrollToTop}
            data-testid="button-scroll-top"
            className="h-10 w-10 rounded-full shadow-lg hover-elevate active-elevate-2"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        </div>
      )}
    </>
  );
}
