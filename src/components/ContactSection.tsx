import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { CONTACT_CHANNELS, type ContactChannel } from '../data/portfolioData';

interface ContactSectionProps {
  onSelectChannel: (channel: ContactChannel) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection({ onSelectChannel }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmittedData(null);
  };

  const renderChannelIcon = (id: ContactChannel['id']) => {
    switch (id) {
      case 'email':
        return <Mail className="h-4 w-4 text-[#7DB8FF]" aria-hidden="true" />;
      case 'github':
        return <Github className="h-4 w-4 text-[#7DB8FF]" aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4 text-[#7DB8FF]" aria-hidden="true" />;
    }
  };

  return (
    <section id="contact" className="bg-[#F5F9FF] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1D5FD6]">Contact</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance">
            Connect regarding internships, projects, or opportunities.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Panel: Contact Channels */}
          <div className="flex flex-col justify-between rounded-xl bg-[#0B1F3A] p-7 text-white sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Direct Profiles & Links
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CBE0FA]">
                Placeholder links are shown below until live email, GitHub, and LinkedIn URLs are configured. Select any channel to inspect details.
              </p>

              <div className="mt-7 space-y-3">
                {CONTACT_CHANNELS.map((channel) => (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => onSelectChannel(channel)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 rounded-lg border border-[#234572] bg-[#102A4C] px-4 py-3 text-left transition-colors duration-150 hover:border-[#60A5FA] hover:bg-[#163864] cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {renderChannelIcon(channel.id)}
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#8EBCEB]">{channel.label}</p>
                        <p className="truncate text-sm font-semibold text-white">
                          {channel.displayValue}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#7DB8FF] whitespace-nowrap shrink-0">
                      Details
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#234572] pt-5">
              <p className="text-xs font-medium text-[#8EBCEB]">Location & Study</p>
              <p className="mt-1 text-sm text-[#E2EEFC]">
                REVA University · Computer Science Engineering
              </p>
            </div>
          </div>

          {/* Right Panel: Contact Form UI */}
          <div className="rounded-xl border border-[#D6E3F2] bg-white p-7 sm:p-8 lg:col-span-7">
            {submittedData ? (
              <div className="flex h-full flex-col justify-center py-6">
                <div className="flex items-start gap-3 rounded-xl border border-[#B8D7FA] bg-[#EAF2FC] p-5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5FD6]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                      Message Prepared
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#375170]">
                      Thank you, <span className="font-semibold text-[#0B1F3A]">{submittedData.name}</span>. Your message has been validated in this portfolio interface. Because this site uses placeholder contact links without a live mail server, no external email was dispatched automatically.
                    </p>
                    <div className="mt-4 rounded-lg border border-[#D6E3F2] bg-white p-4 text-xs text-[#3D5675]">
                      <p>
                        <span className="font-semibold text-[#0B1F3A]">From:</span> {submittedData.email}
                      </p>
                      {submittedData.subject && (
                        <p className="mt-1">
                          <span className="font-semibold text-[#0B1F3A]">Subject:</span> {submittedData.subject}
                        </p>
                      )}
                      <p className="mt-1">
                        <span className="font-semibold text-[#0B1F3A]">Message:</span> {submittedData.message}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D5FD6] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0B1F3A]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Enter your name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 block w-full rounded-lg border border-[#C6D8EC] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#7E96B3] focus:border-[#1D5FD6] focus:outline-2 focus:outline-offset-0 focus:outline-[#1D5FD6]/25"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0B1F3A]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 block w-full rounded-lg border border-[#C6D8EC] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#7E96B3] focus:border-[#1D5FD6] focus:outline-2 focus:outline-offset-0 focus:outline-[#1D5FD6]/25"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#0B1F3A]"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="Internship inquiry, project collaboration, etc."
                    className="mt-1.5 block w-full rounded-lg border border-[#C6D8EC] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#7E96B3] focus:border-[#1D5FD6] focus:outline-2 focus:outline-offset-0 focus:outline-[#1D5FD6]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0B1F3A]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 block w-full resize-y rounded-lg border border-[#C6D8EC] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#7E96B3] focus:border-[#1D5FD6] focus:outline-2 focus:outline-offset-0 focus:outline-[#1D5FD6]/25"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col-reverse items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <p className="text-xs text-[#526D8E]">
                    All required fields are validated before submission.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1D5FD6] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5FD6] cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
