import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What roles or projects are you currently open to?',
    answer:
      'I am open to Full-Stack Software Engineer internships and full-time roles, as well as selective freelance product builds where clean UI craft and reliable backend architecture matter.',
  },
  {
    question: 'What is your strongest production tech stack?',
    answer:
      'My primary stack is React, TypeScript, Vite, and Tailwind CSS on the frontend paired with Node.js, Express, MongoDB Atlas, Socket.IO, and Razorpay on the backend—deployed end-to-end on Vercel and Render.',
  },
  {
    question: 'How do you handle real-time features and payment flows?',
    answer:
      'In projects like Tulsi & Clay and VeloRide, I use isolated Socket.IO rooms for live multi-role state sync (customer, reception, kitchen/driver) alongside server-verified Razorpay orders and role-based authentication.',
  },
  {
    question: 'Can you work across both UI motion and backend systems?',
    answer:
      'Yes. I enjoy owning the full vertical slice—from designing MongoDB schemas and REST/WebSocket APIs to building 60 FPS animations, responsive mobile layouts, and frictionless user flows.',
  },
];

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-violet-400 uppercase">
            Quick Answers
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className="glass gradient-border overflow-hidden rounded-2xl transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-sm font-semibold text-zinc-100 sm:text-base">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-violet-300"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-white/8 px-6 pt-3 pb-5 text-sm leading-relaxed text-zinc-400">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
