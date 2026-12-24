import { useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const isSubmittingRef = useRef(false);

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          headlineRef.current,
          { y: 54, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const errors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) {
      errors.name = 'Please enter your full name.';
    }
    if (!email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      errors.message = 'Please enter a message.';
    } else if (message.trim().length < 6) {
      errors.message = 'Message must be at least 6 characters long.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current || status === 'sending') return;

    setStatus('idle');
    setFeedback('');

    if (!validate()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setFeedback(
        'Email service configuration is missing. Please reach out directly via email below.'
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus('sending');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name.trim(),
          from_email: email.trim(),
          message: message.trim(),
        },
        { publicKey }
      );

      setStatus('success');
      setFeedback('Your message has been sent successfully. Thank you for reaching out!');
      setName('');
      setEmail('');
      setMessage('');
      setFieldErrors({});
    } catch (err) {
      setStatus('error');
      const errText =
        err && typeof err === 'object' && 'text' in err && typeof err.text === 'string'
          ? err.text
          : null;
      setFeedback(
        errText
          ? `Unable to send your message right now (${errText}). Please try again or email me directly.`
          : 'Unable to send your message right now. Please try again or email me directly.'
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E9E5F5]/10 bg-[#050816] pt-24 pb-12 sm:pt-32 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#8B5CF6]" />
          <span className="eyebrow-label text-[#8B5CF6]">07 / CONTACT</span>
        </div>

        <h2
          ref={headlineRef}
          className="font-display text-[clamp(2.5rem,7vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[#E9E5F5]"
        >
          HAVE AN IDEA?
          <br />
          LET&apos;S BUILD{' '}
          <span className="font-serif-accent font-normal italic text-[#A39BB9]">
            something great.
          </span>
        </h2>

        {/* Split layout: Left Contact Form (EmailJS), Right Direct Email & Links */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Functional EmailJS Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="eyebrow-label mb-2.5 block text-[#A39BB9]"
                  >
                    FULL NAME
                  </label>
                  <input
                    id="contact-name"
                    name="from_name"
                    type="text"
                    autoComplete="name"
                    required
                    disabled={status === 'sending'}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your name"
                    className="w-full border-b border-[#E9E5F5]/20 bg-transparent py-3 font-body text-[15px] text-[#E9E5F5] placeholder-[#6E6884] outline-none transition-colors focus:border-[#8B5CF6] disabled:opacity-50"
                  />
                  {fieldErrors.name && (
                    <p role="alert" className="mt-2 font-body text-xs text-rose-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="eyebrow-label mb-2.5 block text-[#A39BB9]"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    name="from_email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={status === 'sending'}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    className="w-full border-b border-[#E9E5F5]/20 bg-transparent py-3 font-body text-[15px] text-[#E9E5F5] placeholder-[#6E6884] outline-none transition-colors focus:border-[#8B5CF6] disabled:opacity-50"
                  />
                  {fieldErrors.email && (
                    <p role="alert" className="mt-2 font-body text-xs text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="eyebrow-label mb-2.5 block text-[#A39BB9]"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  disabled={status === 'sending'}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Tell me about your idea, role, or project..."
                  className="w-full resize-y border-b border-[#E9E5F5]/20 bg-transparent py-3 font-body text-[15px] text-[#E9E5F5] placeholder-[#6E6884] outline-none transition-colors focus:border-[#8B5CF6] disabled:opacity-50"
                />
                {fieldErrors.message && (
                  <p role="alert" className="mt-2 font-body text-xs text-rose-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group inline-flex cursor-pointer items-center gap-3 border border-[#8B5CF6] bg-[#8B5CF6]/16 px-7 py-4 font-display text-[11.5px] font-medium tracking-[0.22em] text-[#E9E5F5] transition-all duration-300 hover:bg-[#8B5CF6] hover:text-[#050816] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      SENDING...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      SEND MESSAGE
                    </>
                  )}
                </button>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 border border-[#8B5CF6]/45 bg-[#8B5CF6]/10 px-4 py-3.5 font-body text-sm text-[#E9E5F5]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="border border-rose-400/40 bg-rose-500/10 px-4 py-3.5 font-body text-sm text-rose-200"
                >
                  {feedback}
                </div>
              )}
            </form>
          </div>

          {/* Separate Direct Email & Links */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:border-l lg:border-[#E9E5F5]/10 lg:pl-12">
            <div>
              <p className="font-body text-[15px] leading-[1.75] text-[#A39BB9]">
                I&apos;m always interested in opportunities to learn, collaborate and create
                meaningful digital experiences.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${PORTFOLIO.email}`}
                  className="group flex items-center gap-3 font-display text-sm tracking-[0.06em] text-[#E9E5F5] transition-colors hover:text-[#8B5CF6] sm:text-base"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                  <span className="break-all">{PORTFOLIO.email}</span>
                </a>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-2 font-display text-[11px] tracking-[0.18em] text-[#A39BB9] transition-colors hover:text-[#E9E5F5]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        COPIED EMAIL
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        COPY EMAIL
                      </>
                    )}
                  </button>

                  <a
                    href={PORTFOLIO.resumePdfPath}
                    download={PORTFOLIO.resumeDownloadName}
                    className="editorial-link font-display text-[11px] tracking-[0.2em] text-[#E9E5F5]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#8B5CF6]" />
                    DOWNLOAD RESUME
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <a
                href={PORTFOLIO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-[#E9E5F5]/12 pb-3.5 transition-colors hover:border-[#8B5CF6]/60"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#8B5CF6]" />
                  <span className="font-display text-xs tracking-[0.22em] text-[#E9E5F5]">
                    LINKEDIN
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A39BB9] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E9E5F5]" />
              </a>

              <a
                href={PORTFOLIO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-[#E9E5F5]/12 pb-3.5 transition-colors hover:border-[#8B5CF6]/60"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#8B5CF6]" />
                  <span className="font-display text-xs tracking-[0.22em] text-[#E9E5F5]">
                    GITHUB
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A39BB9] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E9E5F5]" />
              </a>

              <a
                href={PORTFOLIO.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-[#E9E5F5]/12 pb-3.5 transition-colors hover:border-[#8B5CF6]/60"
              >
                <span className="font-display text-xs tracking-[0.22em] text-[#E9E5F5]">
                  LIVE PORTFOLIO
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A39BB9] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E9E5F5]" />
              </a>
            </div>
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E9E5F5]/10 pt-8 text-[11px] tracking-[0.2em] text-[#6E6884] sm:flex-row sm:items-center">
          <span className="font-display">© 2026 {PORTFOLIO.name.toUpperCase()}</span>
          <span className="font-display">{PORTFOLIO.roleLine.toUpperCase()}</span>
        </div>
      </div>
    </footer>
  );
}
