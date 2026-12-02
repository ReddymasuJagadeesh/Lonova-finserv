import { Clock, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { PageShell } from '../components/animations/MotionPrimitives';
import { SectionBackdrop } from '../components/background/LuxuryBackground';
import { Breadcrumbs } from '../components/common/CommonUi';
import { ContactForm } from '../components/forms/ContactForm';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us (Demo Showcase) | Lonova Finserv',
    description:
      'Test Lonova Finserv’s client-validated inquiry form demonstration and review safe communication guidelines.',
    canonicalPath: '/contact',
  });

  return (
    <PageShell>
      <SectionBackdrop variant="plum-header" className="pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-mint">
            Contact Showcase
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-lavenderSurface/85 sm:text-base">
            Explore our accessible inquiry demonstration form or review our digital safety reminders before sharing financial records anywhere online.
          </p>
        </div>
      </SectionBackdrop>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-brand-lavenderPrimary/35 bg-gradient-to-br from-brand-softLavender via-white to-brand-ivory p-6 shadow-card sm:p-7">
              <h2 className="font-display text-xl font-bold text-brand-navy">Showcase Desk Channels</h2>
              <p className="mt-1 text-xs text-brand-muted">Illustrative contact details for demonstration purposes</p>

              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/55 bg-brand-goldLight/60 text-brand-antiqueGold">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-navy">Email</p>
                    <p className="text-brand-muted">showcase@lonovafinserv.example</p>
                  </div>
                </li>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/55 bg-brand-goldLight/60 text-brand-antiqueGold">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-navy">Helpline (Illustrative)</p>
                    <p className="text-brand-muted">+91 00000 00000</p>
                  </div>
                </li>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/55 bg-brand-goldLight/60 text-brand-antiqueGold">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-navy">Support Hours</p>
                    <p className="text-brand-muted">Monday – Saturday, 9:30 AM – 6:30 PM IST</p>
                  </div>
                </li>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/55 bg-brand-goldLight/60 text-brand-antiqueGold">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-navy">Locations</p>
                    <p className="text-brand-muted">Bengaluru & Mumbai (Showcase Presence)</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-brand-gold/45 bg-brand-ivory p-6 text-sm text-brand-navy shadow-card">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-antiqueGold" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-bold">Borrower Fraud Awareness</h3>
                  <p className="mt-1.5 leading-relaxed text-brand-muted">
                    Never pay upfront “processing deposits” to personal UPI IDs or share OTPs, ATM PINs, or net-banking credentials to unlock a loan. Regulated lenders deduct approved fees transparently as documented in your Key Fact Statement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
