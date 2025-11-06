import { LanguageProvider } from '@/contexts/LanguageContext';
import BlogSection from '../BlogSection';

export default function BlogSectionExample() {
  return (
    <LanguageProvider>
      <BlogSection />
    </LanguageProvider>
  );
}
