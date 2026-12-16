import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, RotateCcw, Sparkles, X } from 'lucide-react';
import { projects } from '../data/projects';
import { track } from '../utils/analytics';

const QUESTIONS = [
  {
    id: 'need',
    prompt: 'What does your team need most right now?',
    options: [
      { label: 'Brand storytelling & product marketing', track: 'brand' },
      { label: 'Product management, UX & growth loops', track: 'product' },
      { label: 'Structured consulting & business strategy', track: 'consulting' },
      { label: 'Analytics, margins & operations clarity', track: 'ops' },
    ],
  },
  {
    id: 'deliverable',
    prompt: 'Pick the deliverable that moves your quarter:',
    options: [
      { label: 'Positioning & launch playbook people remember', track: 'brand' },
      { label: 'Product roadmap, activation & retention lifts', track: 'product' },
      { label: 'MECE diagnostic, market sizing & pricing deck', track: 'consulting' },
      { label: 'Unit-economics models, dashboards & route fixes', track: 'ops' },
    ],
  },
  {
    id: 'energy',
    prompt: 'Choose your team’s natural energy:',
    options: [
      { label: 'Bold, creative, culture-led', track: 'brand' },
      { label: 'User-obsessed, iterative, zero-to-one builders', track: 'product' },
      { label: 'First-principles, hypothesis-driven, boardroom-ready', track: 'consulting' },
      { label: 'Quantitative, execution-first, friction-cutters', track: 'ops' },
    ],
  },
];

const PERSONAS: Record<
  string,
  { title: string; line: string; badge: string; bg: string; text: string }
> = {
  brand: {
    title: 'You’re hiring Brand & Product Marketing Hiba!',
    line: 'Product-design taste + consumer psychology + sharp GTM storytelling.',
    badge: 'Brand & Product Marketing',
    bg: '#FF1777',
    text: '#FAF6F0',
  },
  product: {
    title: 'You’re hiring Product Management & Growth Hiba!',
    line: 'User empathy, activation funnels, crisp PRDs, and shipping fast.',
    badge: 'Product Management & Growth',
    bg: '#D4FF1E',
    text: '#120D16',
  },
  consulting: {
    title: 'You’re hiring Consulting & Strategy Hiba!',
    line: 'MECE problem framing, market sizing, pricing, and executive-ready strategy.',
    badge: 'Consulting & Strategy',
    bg: '#6600FF',
    text: '#FAF6F0',
  },
  ops: {
    title: 'You’re hiring Analytics & Operations Hiba!',
    line: 'Regression models, retail margins, supply-chain clarity, and execution.',
    badge: 'Analytics & Operations',
    bg: '#FF5A1F',
    text: '#FAF6F0',
  },
};

export function HiringQuizModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const reset = () => {
    setStep(0);
    setPicks([]);
  };

  const choose = (trackKey: string) => {
    const updated = [...picks, trackKey];
    setPicks(updated);
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setStep(QUESTIONS.length);
      track('quiz_completed', { picks: updated.join(',') });
    }
  };

  // Compute dominant persona
  const counts: Record<string, number> = {
    brand: 0,
    product: 0,
    consulting: 0,
    ops: 0,
  };
  picks.forEach((p) => {
    counts[p] = (counts[p] || 0) + 1;
  });
  const winnerKey =
    Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'brand';
  const persona = PERSONAS[winnerKey];

  // Match the exact projects Hiba did related to the winning track
  const matchedProjects = projects
    .filter((p) => {
      const tracks = (p as { quizTracks?: string[] }).quizTracks;
      if (Array.isArray(tracks) && tracks.length > 0) {
        return tracks.includes(winnerKey);
      }
      const haystack = `${p.category} ${p.type} ${(p.tools || []).join(' ')}`.toLowerCase();
      if (winnerKey === 'consulting') {
        return haystack.includes('consult') || haystack.includes('strategy') || haystack.includes('pricing');
      }
      if (winnerKey === 'product') {
        return haystack.includes('product') || haystack.includes('growth') || haystack.includes('design');
      }
      if (winnerKey === 'ops') {
        return haystack.includes('ops') || haystack.includes('operations') || haystack.includes('analytics');
      }
      return haystack.includes('brand') || haystack.includes('marketing');
    })
    .slice(0, 3);

  const displayProjects =
    matchedProjects.length > 0 ? matchedProjects : projects.slice(0, 3);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
      className="fixed inset-0 z-[100] bg-[#120D16]/80 backdrop-blur-sm flex items-center justify-center p-4 no-print"
      onClick={onClose}
    >
      <div
        className="brutal-card bg-[#FAF6F0] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] w-full max-w-xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="font-mono-label text-xs uppercase tracking-widest text-[#FF1777] font-bold">
              Interactive Matchmaker
            </span>
            <h2
              id="quiz-modal-title"
              className="font-display text-2xl sm:text-3xl uppercase mt-1"
            >
              Which Hiba are you hiring?
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quiz"
            className="w-10 h-10 rounded-md border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#D4FF1E] text-[#120D16] flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {step < QUESTIONS.length ? (
          <div>
            <div className="flex items-center justify-between font-mono-label text-xs uppercase mb-3">
              <span>
                Question {step + 1} of {QUESTIONS.length}
              </span>
              <span className="tabular-nums">
                {Math.round(((step + 1) / QUESTIONS.length) * 100)}%
              </span>
            </div>
            <div className="w-full h-3 rounded-sm border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] overflow-hidden mb-6">
              <div
                className="h-full bg-[#FF1777] transition-all duration-300"
                style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            <p className="text-xl font-bold mb-4">{QUESTIONS[step].prompt}</p>

            <div className="space-y-3">
              {QUESTIONS[step].options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => choose(opt.track)}
                  className="w-full text-left p-4 rounded-md border-[2.5px] border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#D4FF1E] hover:text-[#120D16] dark:hover:bg-[#D4FF1E] dark:hover:text-[#120D16] font-bold transition-colors flex items-center justify-between gap-3"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div
              style={{ backgroundColor: persona.bg, color: persona.text }}
              className="p-5 rounded-md border-[3px] border-[#120D16] mb-5"
            >
              <div className="inline-flex items-center gap-1.5 font-mono-label text-xs font-bold uppercase mb-1">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Your Match · {persona.badge}</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl uppercase">
                {persona.title}
              </h3>
              <p className="text-sm font-medium mt-1 opacity-95">{persona.line}</p>
            </div>

            <h4 className="font-mono-label text-xs font-bold uppercase tracking-widest mb-3 text-[#FF1777]">
              Projects I Did Related To This ({displayProjects.length})
            </h4>

            {displayProjects.length === 0 ? (
              <p className="text-sm opacity-80">Projects coming soon.</p>
            ) : (
              <div className="space-y-2.5 mb-6">
                {displayProjects.map((proj) => {
                  const p = proj as typeof proj & {
                    subject?: string;
                    linkLabel?: string;
                  };
                  return (
                    <div
                      key={p.slug}
                      className="p-3.5 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/projects/${p.slug}`}
                          onClick={onClose}
                          className="flex-1 hover:text-[#FF1777] transition-colors"
                        >
                          <div className="font-bold text-sm">{p.title}</div>
                          <div className="text-xs opacity-80 mt-0.5">
                            {p.subject || p.type} · {p.oneLiner}
                          </div>
                        </Link>
                        {p.link && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-sm border-2 border-[#120D16] bg-[#D4FF1E] text-[#120D16] font-mono-label text-[10px] font-bold uppercase hover:bg-[#FF1777] hover:text-[#FAF6F0] transition-colors"
                          >
                            <span>Link</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={reset}
                className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retake quiz</span>
              </button>
              <Link
                to="/contact"
                onClick={onClose}
                className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-5 py-2 text-xs font-bold"
              >
                Book a chat →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
