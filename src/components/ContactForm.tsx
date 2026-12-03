import { personalInfo } from '@/data/personal-info';

const links = [
  { label: 'CV (PDF)', href: personalInfo.cvUrl },
  { label: 'LinkedIn', href: personalInfo.linkedin },
  { label: 'GitHub', href: personalInfo.github },
  { label: 'Instagram', href: personalInfo.instagram },
];

const ContactForm = () => {
  return (
    <section className="w-full max-w-2xl mx-auto px-6 py-16 sm:py-24">
      <h1 className="sr-only">Contact</h1>
      <p className="text-base sm:text-lg text-ink/90 leading-relaxed max-w-xl">
        Ada project, kolaborasi, atau lowongan? Kabari lewat email.
      </p>
      <p className="mt-6 font-mono text-sm">
        <a
          href={`mailto:${personalInfo.email}`}
          className="text-moss link-underline pb-0.5"
        >
          {personalInfo.email}
        </a>
      </p>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-mono text-sm">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline pb-0.5 text-graphite hover:text-ink"
          >
            {l.label}
          </a>
        ))}
      </div>
    </section>
  );
};

export default ContactForm;
