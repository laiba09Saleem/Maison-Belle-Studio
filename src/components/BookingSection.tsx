import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, CheckCircle2, Clock, Copy, MessageCircle } from 'lucide-react';
import {
  SERVICES,
  STUDIO_CONFIG,
  TIME_SLOTS,
  buildWhatsAppUrl,
} from '../data/salonData';

interface BookingSectionProps {
  preselectedService: string;
  preselectedNotes: string;
  prefillVersion: number;
}

interface BookingFormState {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

type BookingErrors = Partial<Record<keyof BookingFormState, string>>;

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  preselectedService,
  preselectedNotes,
  prefillVersion,
}: BookingSectionProps) {
  const todayIso = getTodayIso();

  const [form, setForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    service: preselectedService || SERVICES[0].name,
    date: '',
    time: '',
    notes: preselectedNotes || '',
  });

  const [errors, setErrors] = useState<BookingErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<BookingFormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillVersion === 0) return;
    setSubmittedRequest(null);
    setForm((prev) => ({
      ...prev,
      service: preselectedService || prev.service,
      notes: preselectedNotes !== undefined ? preselectedNotes : prev.notes,
    }));
    setErrors((prev) => ({ ...prev, service: undefined }));
  }, [preselectedService, preselectedNotes, prefillVersion]);

  const updateField = <K extends keyof BookingFormState>(
    field: K,
    value: BookingFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): BookingErrors => {
    const next: BookingErrors = {};

    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (!form.service.trim()) {
      next.service = 'Please choose a service from the menu.';
    }

    if (!form.date) {
      next.date = 'Please select your preferred date.';
    } else if (form.date < todayIso) {
      next.date = 'Please choose today or an upcoming date.';
    }

    if (!form.time) {
      next.time = 'Please select a preferred appointment time.';
    }

    return next;
  };

  const buildMessage = (details: BookingFormState): string => {
    const lines = [
      `Hello ${STUDIO_CONFIG.brandName},`,
      '',
      'I would like to request an appointment (pending confirmation):',
      `• Name: ${details.name.trim()}`,
      `• Phone: ${details.phone.trim()}`,
      `• Service: ${details.service}`,
      `• Preferred Date: ${details.date}`,
      `• Preferred Time: ${details.time}`,
    ];

    if (details.notes.trim()) {
      lines.push(`• Notes: ${details.notes.trim()}`);
    }

    lines.push('', 'Please let me know your availability. Thank you!');
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setCopied(false);
    setSubmittedRequest({ ...form });
  };

  const handleCopyMessage = async () => {
    if (!submittedRequest) return;
    const message = buildMessage(submittedRequest);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setCopied(false);
    setForm((prev) => ({
      name: '',
      phone: '',
      service: prev.service,
      date: '',
      time: '',
      notes: '',
    }));
  };

  const activeMessage = submittedRequest
    ? buildMessage(submittedRequest)
    : `Hello ${STUDIO_CONFIG.brandName}, I would like to inquire about booking ${form.service || 'an appointment'}.`;

  const inputBase =
    'w-full border bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#2B211D] placeholder:text-[#81746B]/80 transition-colors focus:border-[#B89B72] focus:outline-none';

  return (
    <section
      id="booking"
      className="border-t border-[#2B211D]/10 bg-[#E9E0D5]/55 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Guidance Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-[12px] tracking-[0.16em] text-[#6F635B]">
                Appointment Request
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.1] text-[#2B211D]">
                Reserve your time in the studio.
              </h2>
              <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.75] text-[#6F635B]">
                Share your preferred treatment, date, and time. Submitting this form creates a
                booking request that our studio confirms directly via phone or WhatsApp.
              </p>

              <div className="mt-9 space-y-5 border-t border-[#2B211D]/12 pt-8">
                <div className="flex items-start gap-3.5">
                  <Calendar
                    size={18}
                    strokeWidth={1.4}
                    className="mt-0.5 shrink-0 text-[#947850]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-[#2B211D]">Request-First Flow</p>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#6F635B]">
                      All submissions remain pending until confirmed by the salon team — no online
                      prepayment required.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    size={18}
                    strokeWidth={1.4}
                    className="mt-0.5 shrink-0 text-[#947850]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-[#2B211D]">Flexible Consultation</p>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#6F635B]">
                      Mention hair goals, event timing, or skin sensitivities in the notes field so
                      we prepare in advance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    size={18}
                    strokeWidth={1.4}
                    className="mt-0.5 shrink-0 text-[#947850]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-[#2B211D]">
                      WhatsApp Concierge (Demo Number)
                    </p>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#6F635B]">
                      Configured to{' '}
                      <span className="font-medium text-[#2B211D] tabular-nums">
                        {STUDIO_CONFIG.whatsappDisplay}
                      </span>{' '}
                      — replaceable in one config line for your business.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-[#2B211D]/12 pt-6">
              <p className="text-[12px] tracking-[0.06em] text-[#6F635B]">
                Prefer to message directly?
              </p>
              <a
                href={buildWhatsAppUrl(activeMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[44px] items-center gap-2 border border-[#2B211D]/25 bg-[#F8F5F0] px-5 py-2.5 text-[13px] font-medium tracking-[0.05em] text-[#2B211D] transition-colors hover:border-[#2B211D] hover:bg-[#FFFFFF]"
              >
                <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>Chat on WhatsApp (Demo)</span>
              </a>
            </div>
          </motion.div>

          {/* Right Form / Confirmation Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="border border-[#2B211D]/12 bg-[#FFFFFF] p-6 sm:p-8 md:p-10">
              {submittedRequest ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3.5 border-b border-[#2B211D]/10 pb-6">
                    <CheckCircle2
                      size={24}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-[#947850]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#947850]">
                        Booking Request Received · Pending Salon Confirmation
                      </p>
                      <h3 className="mt-1.5 font-serif text-[30px] leading-tight text-[#2B211D]">
                        Thank you, {submittedRequest.name}.
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.65] text-[#6F635B]">
                        This is a <strong className="font-medium text-[#2B211D]">booking request pending salon confirmation</strong>.
                        Your appointment is not yet finalized until our team confirms availability.
                        Send your prepared details below via WhatsApp to complete your request.
                      </p>
                    </div>
                  </div>

                  {/* Request Summary */}
                  <dl className="grid grid-cols-1 gap-x-6 gap-y-4 bg-[#F8F5F0] p-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-[11px] tracking-[0.12em] text-[#6F635B]">Service</dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#2B211D]">
                        {submittedRequest.service}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] tracking-[0.12em] text-[#6F635B]">Phone</dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#2B211D] tabular-nums">
                        {submittedRequest.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] tracking-[0.12em] text-[#6F635B]">
                        Preferred Date
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#2B211D] tabular-nums">
                        {submittedRequest.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] tracking-[0.12em] text-[#6F635B]">
                        Preferred Time
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#2B211D] tabular-nums">
                        {submittedRequest.time}
                      </dd>
                    </div>
                    {submittedRequest.notes.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="text-[11px] tracking-[0.12em] text-[#6F635B]">
                          Additional Notes
                        </dt>
                        <dd className="mt-1 text-[14px] text-[#2B211D]">
                          {submittedRequest.notes}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Message Preview */}
                  <div>
                    <p className="text-[11px] tracking-[0.12em] text-[#6F635B]">
                      Prepared WhatsApp Message
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap border border-[#2B211D]/10 bg-[#F8F5F0]/60 p-4 font-sans text-[13px] leading-[1.6] text-[#2B211D]">
                      {buildMessage(submittedRequest)}
                    </pre>
                  </div>

                  {/* Confirmation Actions */}
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(buildMessage(submittedRequest))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#2B211D] px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#3F312B]"
                    >
                      <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                      <span>Send Request via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 border border-[#2B211D]/25 px-5 py-3 text-[13px] font-medium tracking-[0.05em] text-[#2B211D] transition-colors hover:border-[#2B211D] hover:bg-[#E9E0D5]/50"
                    >
                      {copied ? (
                        <>
                          <Check size={15} strokeWidth={1.6} aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#2B211D]/10 pt-4 text-[12px] text-[#6F635B]">
                    <span>Demo destination: {STUDIO_CONFIG.whatsappDisplay}</span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer underline underline-offset-4 transition-colors hover:text-[#2B211D]"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-2 block text-[12px] font-medium tracking-[0.08em] text-[#2B211D]"
                      >
                        Customer Name <span className="text-[#947850]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="e.g. Sophia Laurent"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        className={`${inputBase} ${
                          errors.name ? 'border-[#8C3F32]' : 'border-[#2B211D]/18'
                        }`}
                      />
                      {errors.name && (
                        <p id="booking-name-error" className="mt-1.5 text-[12px] text-[#8C3F32]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-2 block text-[12px] font-medium tracking-[0.08em] text-[#2B211D]"
                      >
                        Phone / WhatsApp Number <span className="text-[#947850]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                        className={`${inputBase} tabular-nums ${
                          errors.phone ? 'border-[#8C3F32]' : 'border-[#2B211D]/18'
                        }`}
                      />
                      {errors.phone && (
                        <p id="booking-phone-error" className="mt-1.5 text-[12px] text-[#8C3F32]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Select Service */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="mb-2 block text-[12px] font-medium tracking-[0.08em] text-[#2B211D]"
                    >
                      Select Service <span className="text-[#947850]">*</span>
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'booking-service-error' : undefined}
                      className={`${inputBase} cursor-pointer ${
                        errors.service ? 'border-[#8C3F32]' : 'border-[#2B211D]/18'
                      }`}
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name} — From {service.startingPrice} ({service.duration})
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="booking-service-error" className="mt-1.5 text-[12px] text-[#8C3F32]">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-2 block text-[12px] font-medium tracking-[0.08em] text-[#2B211D]"
                      >
                        Preferred Date <span className="text-[#947850]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={form.date}
                        onChange={(e) => updateField('date', e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'booking-date-error' : undefined}
                        className={`${inputBase} tabular-nums ${
                          errors.date ? 'border-[#8C3F32]' : 'border-[#2B211D]/18'
                        }`}
                      />
                      {errors.date && (
                        <p id="booking-date-error" className="mt-1.5 text-[12px] text-[#8C3F32]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="mb-2 block text-[12px] font-medium tracking-[0.08em] text-[#2B211D]"
                      >
                        Preferred Time <span className="text-[#947850]">*</span>
                      </label>
                      <select
                        id="booking-time"
                        value={form.time}
                        onChange={(e) => updateField('time', e.target.value)}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'booking-time-error' : undefined}
                        className={`${inputBase} cursor-pointer tabular-nums ${
                          errors.time ? 'border-[#8C3F32]' : 'border-[#2B211D]/18'
                        }`}
                      >
                        <option value="">Choose a time slot</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="booking-time-error" className="mt-1.5 text-[12px] text-[#8C3F32]">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="mb-2 block text-[12px] font-medium tracking-[0.08em] text-[#2B211D]"
                    >
                      Additional Notes <span className="font-normal text-[#6F635B]">(Optional)</span>
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Share hair length, event date, skin sensitivities, or preferred package..."
                      className={`${inputBase} resize-none border-[#2B211D]/18`}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center bg-[#2B211D] px-7 py-3.5 text-[13px] font-medium tracking-[0.08em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#3F312B]"
                    >
                      Submit Appointment Request
                    </button>

                    <p className="text-center text-[12px] leading-[1.6] text-[#6F635B]">
                      Submitting sends a booking request pending salon confirmation. On the next
                      step, you can open WhatsApp with all details pre-filled.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
