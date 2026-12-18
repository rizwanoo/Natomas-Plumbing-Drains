import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, type Language, UI_COPY } from '../data/translations';

interface EnquiryFormProps {
  language: Language;
  defaultService?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  preferredLanguage: Language;
  serviceRequired: string;
  propertyLocation: string;
  projectDescription: string;
  preferredContactTime: string;
  companyWebsite: string; // Honeypot field
}

interface SubmitResult {
  referenceId: string;
  emailDelivered: boolean;
}

export function EnquiryForm({ language, defaultService = 'plumbing_repair' }: EnquiryFormProps) {
  const [csrfToken, setCsrfToken] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmitResult | null>(null);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    preferredLanguage: language,
    serviceRequired: defaultService,
    propertyLocation: '',
    projectDescription: '',
    preferredContactTime: 'asap',
    companyWebsite: '',
  });

  useEffect(() => {
    setForm((prev) => ({ ...prev, preferredLanguage: language }));
  }, [language]);

  const loadCsrfToken = async () => {
    try {
      const res = await fetch('/api/csrf-token', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { token?: string };
        if (data.token) setCsrfToken(data.token);
      }
    } catch {
      // Handled gracefully on submit if unavailable
    }
  };

  useEffect(() => {
    loadCsrfToken();
  }, []);

  const validateClient = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errs.fullName =
        language === 'en' ? 'Please enter your full name.' : 'Por favor ingresa tu nombre completo.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errs.phone =
        language === 'en'
          ? 'Please enter a valid 10-digit phone number.'
          : 'Por favor ingresa un número de teléfono válido de 10 dígitos.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errs.email =
        language === 'en'
          ? 'Please enter a valid email address.'
          : 'Por favor ingresa un correo electrónico válido.';
    }
    if (form.propertyLocation.trim().length < 2) {
      errs.propertyLocation =
        language === 'en'
          ? 'Please enter your city or neighborhood.'
          : 'Por favor indica tu ciudad o vecindario.';
    }
    if (form.projectDescription.trim().length < 8) {
      errs.projectDescription =
        language === 'en'
          ? 'Please briefly describe your plumbing or drain issue.'
          : 'Por favor describe brevemente tu problema o proyecto.';
    }
    return errs;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setErrorMessage(
        language === 'en'
          ? 'Please complete the highlighted fields before submitting.'
          : 'Por favor completa los campos señalados antes de enviar.'
      );
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      let tokenToSend = csrfToken;
      if (!tokenToSend) {
        const tokenRes = await fetch('/api/csrf-token', { cache: 'no-store' });
        if (tokenRes.ok) {
          const tokenData = (await tokenRes.json()) as { token?: string };
          tokenToSend = tokenData.token || '';
          setCsrfToken(tokenToSend);
        }
      }

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': tokenToSend,
        },
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
          email: form.email,
          preferredLanguage: form.preferredLanguage,
          serviceRequired: form.serviceRequired,
          propertyLocation: form.propertyLocation,
          projectDescription: form.projectDescription,
          preferredContactTime: form.preferredContactTime,
          companyWebsite: form.companyWebsite,
          csrfToken: tokenToSend,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        emailDelivered?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok || !payload.referenceId) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setErrorMessage(
          payload.error ||
            (language === 'en'
              ? 'Unable to submit your request right now. Please call 916-267-4295.'
              : 'No pudimos procesar tu solicitud en este momento. Por favor llama al 916-267-4295.')
        );
        if (response.status === 403) {
          await loadCsrfToken();
        }
        return;
      }

      setSubmitted({
        referenceId: payload.referenceId,
        emailDelivered: Boolean(payload.emailDelivered),
      });
    } catch {
      setErrorMessage(
        language === 'en'
          ? 'Network connection issue. Please call 916-267-4295 directly.'
          : 'Problema de conexión. Por favor llama directamente al 916-267-4295.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#D9D5CD] rounded-xl p-8 sm:p-10 space-y-5">
        <div className="inline-flex items-center gap-2.5 text-[#20364B] font-display font-semibold text-xl">
          <CheckCircle2 className="w-6 h-6 text-[#6C9E9D]" aria-hidden="true" />
          <span>
            {language === 'en' ? 'Service Request Received' : 'Solicitud de Servicio Recibida'}
          </span>
        </div>

        <p className="text-[#263541] leading-relaxed">
          {language === 'en'
            ? `Thank you, ${form.fullName}. Your enquiry has been logged by our system under reference `
            : `Gracias, ${form.fullName}. Tu solicitud quedó registrada con el número de referencia `}
          <span className="font-display font-semibold text-[#20364B] tabular-nums">
            {submitted.referenceId}
          </span>
          .
        </p>

        <div className="bg-[#F7F6F2] border border-[#D9D5CD] rounded-lg p-4 text-sm text-[#354A5B] leading-relaxed">
          {submitted.emailDelivered ? (
            <p>
              {language === 'en'
                ? 'An email notification has been sent to Natomas Plumbing & Drains. We will follow up in your preferred language.'
                : 'Se envió una notificación por correo electrónico a Natomas Plumbing & Drains. Te contactaremos en tu idioma preferido.'}
            </p>
          ) : (
            <p>
              {language === 'en'
                ? 'Your details are saved on our server. Because automated SMTP email relay is not configured on this environment yet, please call 916-267-4295 if you need immediate same-day dispatch.'
                : 'Tus datos quedaron guardados en nuestro servidor. Como el envío automático por correo SMTP aún no está configurado en este servidor, llámanos al 916-267-4295 si necesitas atención inmediata hoy mismo.'}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 bg-[#20364B] text-white font-display text-sm font-semibold px-5 py-3 rounded-md hover:bg-[#354A5B] transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'en' ? 'Call 916-267-4295' : 'Llamar 916-267-4295'}
            </span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setForm({
                fullName: '',
                phone: '',
                email: '',
                preferredLanguage: language,
                serviceRequired: defaultService,
                propertyLocation: '',
                projectDescription: '',
                preferredContactTime: 'asap',
                companyWebsite: '',
              });
              loadCsrfToken();
            }}
            className="font-display text-sm font-medium text-[#354A5B] hover:text-[#20364B] underline underline-offset-4 cursor-pointer"
          >
            {language === 'en' ? 'Submit another request' : 'Enviar otra solicitud'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#D9D5CD] rounded-xl p-6 sm:p-10 space-y-6"
    >
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#20364B]">
          {UI_COPY.contactPage.formTitle[language]}
        </h2>
        <p className="mt-2 text-[#63717B] text-[15px]">
          {UI_COPY.contactPage.formSubtitle[language]}
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-[#EEF2F4] border border-[#64849B] text-[#20364B] rounded-lg px-4 py-3 text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#20364B]" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Hidden Honeypot Anti-Spam Input */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block font-display text-[13.5px] font-medium text-[#263541] mb-1.5"
          >
            {UI_COPY.contactPage.fields.fullName[language]} *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder={language === 'en' ? 'Maria Gonzalez' : 'María González'}
            className="w-full rounded-md border border-[#D9D5CD] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-[15px] text-[#263541] placeholder:text-[#63717B]/60 focus:outline-none focus:border-[#20364B] focus:bg-white transition-colors"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-[#20364B] font-medium">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block font-display text-[13.5px] font-medium text-[#263541] mb-1.5"
          >
            {UI_COPY.contactPage.fields.phone[language]} *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(916) 555-0148"
            className="w-full rounded-md border border-[#D9D5CD] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-[15px] text-[#263541] placeholder:text-[#63717B]/60 focus:outline-none focus:border-[#20364B] focus:bg-white transition-colors"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-[#20364B] font-medium">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block font-display text-[13.5px] font-medium text-[#263541] mb-1.5"
          >
            {UI_COPY.contactPage.fields.email[language]} *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="w-full rounded-md border border-[#D9D5CD] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-[15px] text-[#263541] placeholder:text-[#63717B]/60 focus:outline-none focus:border-[#20364B] focus:bg-white transition-colors"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-[#20364B] font-medium">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <span className="block font-display text-[13.5px] font-medium text-[#263541] mb-1.5">
            {UI_COPY.contactPage.fields.preferredLanguage[language]}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setForm({ ...form, preferredLanguage: 'en' })}
              className={`py-2.5 px-3 rounded-md font-display text-sm font-medium border transition-colors cursor-pointer ${
                form.preferredLanguage === 'en'
                  ? 'bg-[#20364B] text-white border-[#20364B]'
                  : 'bg-[#F7F6F2]/50 text-[#263541] border-[#D9D5CD] hover:border-[#64849B]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, preferredLanguage: 'es' })}
              className={`py-2.5 px-3 rounded-md font-display text-sm font-medium border transition-colors cursor-pointer ${
                form.preferredLanguage === 'es'
                  ? 'bg-[#20364B] text-white border-[#20364B]'
                  : 'bg-[#F7F6F2]/50 text-[#263541] border-[#D9D5CD] hover:border-[#64849B]'
              }`}
            >
              Español
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="block font-display text-[13.5px] font-medium text-[#263541] mb-1.5"
          >
            {UI_COPY.contactPage.fields.serviceRequired[language]} *
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            value={form.serviceRequired}
            onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
            className="w-full rounded-md border border-[#D9D5CD] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-[15px] text-[#263541] focus:outline-none focus:border-[#20364B] focus:bg-white transition-colors"
          >
            {UI_COPY.contactPage.serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt[language]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="propertyLocation"
            className="block font-display text-[13.5px] font-medium text-[#263541] mb-1.5"
          >
            {UI_COPY.contactPage.fields.propertyLocation[language]} *
          </label>
          <input
            id="propertyLocation"
            name="propertyLocation"
            type="text"
            required
            value={form.propertyLocation}
            onChange={(e) => setForm({ ...form, propertyLocation: e.target.value })}
            placeholder={language === 'en' ? 'North Natomas, Sacramento' : 'North Natomas, Sacramento'}
            className="w-full rounded-md border border-[#D9D5CD] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-[15px] text-[#263541] placeholder:text-[#63717B]/60 focus:outline-none focus:border-[#20364B] focus:bg-white transition-colors"
          />
          {fieldErrors.propertyLocation && (
            <p className="mt-1 text-xs text-[#20364B] font-medium">{fieldErrors.propertyLocation}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="preferredContactTime"
          className="block font-display text-[13.5px] font-medium text-[#263541] mb-1.5"
        >
          {UI_COPY.contactPage.fields.preferredContactTime[language]}
        </label>
        <select
          id="preferredContactTime"
          name="preferredContactTime"
          value={form.preferredContactTime}
          onChange={(e) => setForm({ ...form, preferredContactTime: e.target.value })}
          className="w-full rounded-md border border-[#D9D5CD] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-[15px] text-[#263541] focus:outline-none focus:border-[#20364B] focus:bg-white transition-colors"
        >
          {UI_COPY.contactPage.contactTimeOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt[language]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="projectDescription"
          className="block font-display text-[13.5px] font-medium text-[#263541] mb-1.5"
        >
          {UI_COPY.contactPage.fields.projectDescription[language]} *
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={4}
          required
          value={form.projectDescription}
          onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
          placeholder={
            language === 'en'
              ? 'Describe the issue, fixture, or drain line concern...'
              : 'Describe el problema, llave o línea de drenaje que requiere revisión...'
          }
          className="w-full rounded-md border border-[#D9D5CD] bg-[#F7F6F2]/50 px-3.5 py-2.5 text-[15px] text-[#263541] placeholder:text-[#63717B]/60 focus:outline-none focus:border-[#20364B] focus:bg-white transition-colors resize-y"
        />
        {fieldErrors.projectDescription && (
          <p className="mt-1 text-xs text-[#20364B] font-medium">{fieldErrors.projectDescription}</p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="cta-arrow-slide inline-flex items-center justify-center gap-2.5 bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] font-display text-[15px] font-extrabold uppercase tracking-[0.04em] px-8 py-4 rounded-lg hover:bg-[var(--brand-cta-hover)] hover:-translate-y-0.5 shadow-md disabled:opacity-60 transition-all cursor-pointer"
        >
          <span>
            {submitting
              ? UI_COPY.contactPage.submittingBtn[language]
              : UI_COPY.contactPage.submitBtn[language]}
          </span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
        </button>

        <p className="text-[13px] text-[#63717B]">
          {language === 'en' ? 'Or call directly: ' : 'O llama directamente: '}
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-display font-semibold text-[#20364B] hover:text-[#6C9E9D] tabular-nums"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}
