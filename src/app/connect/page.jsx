import ContactForm from '@/components/ContactForm';

export const metadata = { title: 'Connect', description: 'Tell us about your project — CucumberSalt production house, Mumbai.', alternates: { canonical: '/connect/' } };

export default function Connect() {
  return (
    <div className="page active">
      <div className="connect-layout-simple" style={{ paddingTop: 120 }}>
        <ContactForm />
      </div>
    </div>
  );
}
