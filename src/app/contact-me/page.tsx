import ContactForm from '@/components/ContactForm';
import Footer from '@/components/ui/Footer';

const ContactMePage = () => {
  return (
    <main className="w-full min-h-screen flex flex-col justify-between">
      <ContactForm />
      <Footer />
    </main>
  );
};

export default ContactMePage;
