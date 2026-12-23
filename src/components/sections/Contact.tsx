import { SocialLinks } from '@/components/ui/SocialLinks';
import { ContactForm } from './ContactForm';

export function Contact() {
  return (
    <section id="contact" className="section dip-7 tone-deep text-ink" aria-labelledby="contact-title">
      <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 id="contact-title" className="display heading max-w-[11ch]">Tell me what you need solved</h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-soft">
            A role on your team, a product question, or a process nobody has written down yet. Write in English or Vietnamese.
          </p>
          <SocialLinks className="mt-8" />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
