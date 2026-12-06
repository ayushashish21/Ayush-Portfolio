import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import { GlowButton } from '../components/GlowButton';
import { GitHubIcon } from '../components/BrandIcons';
import type { SectionId } from '../components/Navbar';

const TOPICS = [
  'Full-Stack Role',
  'Freelance Build',
  'Collaboration',
  'Other',
] as const;

type TopicType = (typeof TOPICS)[number];

const TOPIC_META: Record<
  TopicType,
  {
    contextLabel: string;
    contextPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
  }
> = {
  'Full-Stack Role': {
    contextLabel: 'Company & Role Title',
    contextPlaceholder: 'e.g., Acme Tech — Full-Stack Software Engineer',
    messageLabel: 'Role & Team Details',
    messagePlaceholder:
      'Share the role scope, tech stack, location/remote setup, or interview timeline...',
  },
  'Freelance Build': {
    contextLabel: 'Estimated Timeline / Budget',
    contextPlaceholder: 'e.g., 4–6 weeks • MVP Web App',
    messageLabel: 'Project Brief',
    messagePlaceholder:
      'Describe what you want to build, key features (auth, payments, dashboards), and target launch...',
  },
  Collaboration: {
    contextLabel: 'Project or Hackathon Name',
    contextPlaceholder: 'e.g., Open-source tool, hackathon, or startup MVP',
    messageLabel: 'Collaboration Idea',
    messagePlaceholder:
      'Tell me about the idea, what you are looking to build together, and how we can team up...',
  },
  Other: {
    contextLabel: 'Subject',
    contextPlaceholder: 'e.g., Quick question about Tulsi & Clay or AlphaDesk',
    messageLabel: 'Your Message',
    messagePlaceholder: 'Write your message here...',
  },
};

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  topic: z.enum(TOPICS),
  context: z.string().min(2, 'Please add a short subject or context'),
  message: z
    .string()
    .min(12, 'Please share a bit more detail (at least 12 characters)'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const CONTACT_EMAIL = 'ayushashish25@gmail.com';
const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();

interface ContactProps {
  onVisible: (id: SectionId) => void;
}

export function Contact({ onVisible }: ContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );
  const [deliveryMode, setDeliveryMode] = useState<'sent' | 'manual'>('manual');

  const { ref, inView } = useInView({ threshold: 0.25 });

  useEffect(() => {
    if (inView) onVisible('contact');
  }, [inView, onVisible]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      topic: 'Full-Stack Role',
      context: '',
      message: '',
    },
  });

  const selectedTopic = watch('topic');
  const activeMeta = TOPIC_META[selectedTopic];

  const onSubmit = async (data: ContactFormValues) => {
    const subject = `[${data.topic}] ${data.context} — ${data.name}`;

    if (WEB3FORMS_KEY) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject,
            from_name: data.name,
            email: data.email,
            inquiry_type: data.topic,
            context: data.context,
            message: data.message,
          }),
        });

        const result = (await res.json()) as { success?: boolean; message?: string };

        if (res.ok && result.success) {
          setDeliveryMode('sent');
          setSubmittedData(data);
          toast.success(`Message sent directly to ${CONTACT_EMAIL}`);
          reset({
            name: '',
            email: '',
            topic: data.topic,
            context: '',
            message: '',
          });
          return;
        }
      } catch {
        // Fall through to manual Gmail / Mail App options
      }

      toast.error('Direct delivery failed — use Open in Gmail or Mail App below.');
    } else {
      toast.success('Inquiry ready — send via Gmail or your Mail app below.');
    }

    setDeliveryMode('manual');
    setSubmittedData(data);
    reset({
      name: '',
      email: '',
      topic: data.topic,
      context: '',
      message: '',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      toast.success('Email address copied to clipboard');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error('Unable to copy email');
    }
  };

  const formattedBody = submittedData
    ? `Inquiry Type: ${submittedData.topic}\n${TOPIC_META[submittedData.topic].contextLabel}: ${submittedData.context}\nName: ${submittedData.name}\nEmail: ${submittedData.email}\n\nMessage:\n${submittedData.message}`
    : '';

  const emailSubject = submittedData
    ? `[${submittedData.topic}] ${submittedData.context} — ${submittedData.name}`
    : '';

  const gmailHref = submittedData
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        CONTACT_EMAIL
      )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
        formattedBody
      )}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        CONTACT_EMAIL
      )}`;

  const mailtoHref = submittedData
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        emailSubject
      )}&body=${encodeURIComponent(formattedBody)}`
    : `mailto:${CONTACT_EMAIL}`;

  const handleCopyBrief = async () => {
    if (!formattedBody) return;
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopiedBrief(true);
      toast.success('Formatted inquiry copied to clipboard');
      window.setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      toast.error('Unable to copy message');
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative scroll-mt-24 px-6 pt-24 pb-12 sm:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-violet-400 uppercase">
            04 // Get In Touch
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s build something remarkable.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Open to software engineering roles, full-stack product builds, and
            technical collaborations. Choose an inquiry type below or reach out
            directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Direct Channels (5 cols) */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="glass gradient-border space-y-5 rounded-3xl p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  Direct Contact
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Fast, direct communication
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Whether it&apos;s a full-stack architecture question, an
                  interview loop, or a new product idea, I reply promptly.
                </p>
              </div>

              {/* Copy Email Box */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/4 p-4">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex min-w-0 items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="truncate">
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-zinc-100 transition-colors hover:text-violet-300">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy Email Address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:border-violet-400/40 hover:text-white cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* GitHub Profile Link */}
              <a
                href="https://github.com/ayushashish21"
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/4 p-4 transition hover:border-sky-400/35 hover:bg-white/7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                    <GitHubIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-zinc-100">
                      @ayushashish21
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Right Validated Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass gradient-border rounded-3xl p-6 sm:p-8">
              {submittedData ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-start justify-between gap-6 py-2"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="w-full">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 font-mono text-[11px] text-violet-300">
                        {submittedData.topic}
                      </span>
                      {deliveryMode === 'sent' && (
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] text-emerald-300">
                          Delivered Directly
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-white">
                      {deliveryMode === 'sent'
                        ? 'Message sent straight to inbox'
                        : 'Inquiry validated & ready'}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400">
                      Thanks,{' '}
                      <span className="text-zinc-100">{submittedData.name}</span>.{' '}
                      {deliveryMode === 'sent' ? (
                        <>
                          Your message has been delivered to{' '}
                          <span className="text-violet-300">{CONTACT_EMAIL}</span>.
                          You can also open a copy in Gmail or your default mail
                          app below.
                        </>
                      ) : (
                        <>
                          Send directly to{' '}
                          <span className="text-violet-300">{CONTACT_EMAIL}</span>{' '}
                          via Gmail in your browser or your default mail app.
                        </>
                      )}
                    </p>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/35 p-4 font-mono text-xs leading-relaxed text-zinc-300 whitespace-pre-wrap">
                      {formattedBody}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <GlowButton
                      variant="primary"
                      href={gmailHref}
                      target="_blank"
                    >
                      <span>Open in Gmail</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </GlowButton>

                    <GlowButton variant="secondary" href={mailtoHref}>
                      <span>Open in Mail App</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </GlowButton>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-xs font-medium text-zinc-200 transition hover:bg-white/10 cursor-pointer"
                    >
                      {copiedBrief ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedBrief ? 'Copied' : 'Copy Summary'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-xs font-medium text-zinc-400 transition hover:bg-white/10 hover:text-zinc-200 cursor-pointer"
                    >
                      New Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-5"
                >
                  {/* Functional Topic Pills */}
                  <div>
                    <label className="block font-mono text-xs tracking-wider text-zinc-400 uppercase">
                      Inquiry Type
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {TOPICS.map((topic) => {
                        const isActive = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setValue('topic', topic, {
                                shouldDirty: true,
                                shouldValidate: true,
                              })
                            }
                            className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                              isActive
                                ? 'text-white'
                                : 'border border-white/10 bg-white/4 text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="contact-topic-pill"
                                transition={{
                                  type: 'spring',
                                  stiffness: 380,
                                  damping: 32,
                                }}
                                className="absolute inset-0 -z-10 rounded-full bg-violet-500/30 ring-1 ring-violet-400/60"
                              />
                            )}
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-mono text-xs tracking-wider text-zinc-400 uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your full name"
                        {...register('name')}
                        className="mt-2 w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-violet-400/60"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-mono text-xs tracking-wider text-zinc-400 uppercase"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@domain.com"
                        {...register('email')}
                        className="mt-2 w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-violet-400/60"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Dynamic Context Field Based on Selected Inquiry Type */}
                  <div>
                    <label
                      htmlFor="context"
                      className="block font-mono text-xs tracking-wider text-zinc-400 uppercase"
                    >
                      {activeMeta.contextLabel}
                    </label>
                    <input
                      id="context"
                      type="text"
                      placeholder={activeMeta.contextPlaceholder}
                      {...register('context')}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-violet-400/60"
                    />
                    {errors.context && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.context.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-xs tracking-wider text-zinc-400 uppercase"
                    >
                      {activeMeta.messageLabel}
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder={activeMeta.messagePlaceholder}
                      {...register('message')}
                      className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-violet-400/60"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <GlowButton
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </span>
                    </GlowButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-semibold text-zinc-200">
              Ayush<span className="text-violet-400">.</span>
            </span>
            <span>•</span>
            <span>Built with React, TypeScript, Tailwind CSS &amp; Motion</span>
          </div>
          <p className="font-mono text-[11px] text-zinc-500">
            © {new Date().getFullYear()} Ayush. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
