import { CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { LOAN_PRODUCTS } from '../../data/loans';
import { validateContactForm } from '../../utils/validation';
import type { ContactFormErrors, ContactFormValues } from '../../utils/validation';
import { DemoNotice } from '../common/CommonUi';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  mobile: '',
  loanCategory: 'personal-loan',
  loanAmount: '500000',
  message: '',
  consent: false,
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedPreview, setSubmittedPreview] = useState<ContactFormValues | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmittedPreview(values);
    }
  };

  if (submittedPreview) {
    return (
      <div className="rounded-3xl border border-brand-gold/50 bg-brand-ivory p-6 shadow-card sm:p-8" role="status">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-goldLight text-brand-antiqueGold">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-brand-navy">
          Demo Inquiry Validated Locally
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-brand-muted">
          Because Lonova Finserv is a static frontend showcase with no live backend server, no personal data was transmitted or stored externally. Below is a summary of your validated demonstration input:
        </p>

        <dl className="mt-5 grid grid-cols-1 gap-3 rounded-2xl bg-brand-surface p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-brand-muted">Name</dt>
            <dd className="font-semibold text-brand-ink">{submittedPreview.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs text-brand-muted">Email</dt>
            <dd className="font-semibold text-brand-ink">{submittedPreview.email}</dd>
          </div>
          <div>
            <dt className="text-xs text-brand-muted">Loan Category</dt>
            <dd className="font-semibold text-brand-ink">
              {LOAN_PRODUCTS.find((l) => l.slug === submittedPreview.loanCategory)?.name || submittedPreview.loanCategory}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-brand-muted">Indicative Amount</dt>
            <dd className="font-semibold text-brand-ink">₹{Number(submittedPreview.loanAmount).toLocaleString('en-IN')}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setSubmittedPreview(null);
            setValues(INITIAL_VALUES);
            setErrors({});
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-electric"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset Demo Form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
      <h3 className="font-display text-xl font-bold text-brand-navy sm:text-2xl">Send an Inquiry (Frontend Demo)</h3>
      <p className="mt-1 text-sm text-brand-muted">
        Test client-side validation and review how inquiry capture works without transmitting data to a server.
      </p>

      <DemoNotice title="Static Demonstration Form" className="mt-4">
        No backend is connected. Do not enter sensitive financial identifiers such as PAN, Aadhaar, or bank account numbers.
      </DemoNotice>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-brand-ink">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            placeholder="e.g., Siddharth Rao"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.fullName && <p className="mt-1 text-xs font-medium text-rose-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-brand-ink">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-mobile" className="mb-1.5 block text-xs font-semibold text-brand-ink">
            Mobile Number (10 digits) *
          </label>
          <input
            id="contact-mobile"
            type="tel"
            value={values.mobile}
            onChange={(e) => setValues({ ...values, mobile: e.target.value })}
            placeholder="9876543210"
            aria-invalid={Boolean(errors.mobile)}
            className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink tabular-nums focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.mobile && <p className="mt-1 text-xs font-medium text-rose-600">{errors.mobile}</p>}
        </div>

        <div>
          <label htmlFor="contact-category" className="mb-1.5 block text-xs font-semibold text-brand-ink">
            Loan Category *
          </label>
          <select
            id="contact-category"
            value={values.loanCategory}
            onChange={(e) => setValues({ ...values, loanCategory: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
          >
            {LOAN_PRODUCTS.map((loan) => (
              <option key={loan.slug} value={loan.slug}>
                {loan.name}
              </option>
            ))}
          </select>
          {errors.loanCategory && <p className="mt-1 text-xs font-medium text-rose-600">{errors.loanCategory}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-amount" className="mb-1.5 block text-xs font-semibold text-brand-ink">
            Indicative Loan Amount (₹) *
          </label>
          <input
            id="contact-amount"
            type="number"
            min={10000}
            step={10000}
            value={values.loanAmount}
            onChange={(e) => setValues({ ...values, loanAmount: e.target.value })}
            aria-invalid={Boolean(errors.loanAmount)}
            className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink tabular-nums focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.loanAmount && <p className="mt-1 text-xs font-medium text-rose-600">{errors.loanAmount}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-brand-ink">
            Message / Question *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={values.message}
            onChange={(e) => setValues({ ...values, message: e.target.value })}
            placeholder="Share your financing goal or question about loan documentation..."
            aria-invalid={Boolean(errors.message)}
            className="w-full rounded-xl border border-slate-200 bg-brand-surface px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.message && <p className="mt-1 text-xs font-medium text-rose-600">{errors.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-brand-muted">
            <input
              type="checkbox"
              checked={values.consent}
              onChange={(e) => setValues({ ...values, consent: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary"
            />
            <span>
              I understand this is a static frontend showcase demonstration and no live loan application or server submission is taking place.
            </span>
          </label>
          {errors.consent && <p className="mt-1 text-xs font-medium text-rose-600">{errors.consent}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-deepLavender to-brand-navy px-7 py-3 text-sm font-semibold text-white shadow-navy-glow transition-all hover:brightness-110"
      >
        <Send className="h-4 w-4 text-brand-goldLight" aria-hidden="true" />
        Send Demo Message
      </button>
    </form>
  );
}
