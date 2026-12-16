import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Compass,
  Megaphone,
  Sparkles,
  Target,
  Truck,
} from 'lucide-react';
import { skillCards, toolStack } from '../data/toolkit';
import { projects } from '../data/projects';
import { usePageMeta } from '../utils/seo';
import { ScrollReveal } from '../components/ScrollReveal';

const ICON_MAP: Record<string, any> = {
  Megaphone,
  Compass,
  Target,
  BarChart3,
  Truck,
  Sparkles,
};

function getMatchingProjects(skill: (typeof skillCards)[number]) {
  const keywords = (skill.matchKeywords || []).map((k) => k.toLowerCase());
  const tracks = skill.matchTracks || [];

  return projects.filter((p) => {
    const pCategory = `${p.category || ''} ${p.type || ''}`.toLowerCase();
    const pTools = (p.tools || []).map((t) => t.toLowerCase());
    const pTracks = (p as { quizTracks?: string[] }).quizTracks || [];

    const matchesTool = pTools.some((tool) =>
      keywords.some((kw) => tool.includes(kw) || kw.includes(tool))
    );
    const matchesCategory = keywords.some((kw) => pCategory.includes(kw));
    const matchesTrack = tracks.some((t) => pTracks.includes(t));

    return matchesTool || matchesCategory || matchesTrack;
  });
}

export function ToolkitPage() {
  usePageMeta({
    title: 'Toolkit — Skills & Stack',
    description:
      'Brand, product management, structured consulting, analytics, supply chain operations, and design tools Hiba uses daily.',
    path: '/toolkit',
  });

  const [expandedId, setExpandedId] = useState<string | null>(skillCards[0].id);

  return (
    <div>
      {/* Electric Purple Header */}
      <section className="bg-[#6600FF] text-[#FAF6F0] border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#D4FF1E] text-[#120D16] px-3 py-1 rounded-sm border-2 border-[#120D16] inline-block">
            ALWAYS LEARNING / IMMEDIATELY APPLYING
          </span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none mt-4 max-w-4xl text-balance">
            Good instincts are nice.{' '}
            <span className="text-[#D4FF1E]">Frameworks make them repeatable.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg opacity-90 max-w-2xl">
            Click any capability card below to expand matching projects from my case files.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 space-y-16">
        {/* 6 Skill Cards */}
        <section aria-label="Core capabilities">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCards.map((skill) => {
              const Icon = ICON_MAP[skill.icon] || Sparkles;
              const isOpen = expandedId === skill.id;
              const matching = getMatchingProjects(skill);
              const subline = (skill as { subline?: string }).subline;

              return (
                <div
                  key={skill.id}
                  style={{ backgroundColor: skill.color, color: skill.textColor }}
                  onClick={() => setExpandedId(isOpen ? null : skill.id)}
                  className="brutal-card p-6 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-md bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-2xl tabular-nums">
                        {skill.percent}%
                      </span>
                    </div>

                    <h2 className="font-bold text-xl leading-snug">
                      {skill.title}
                    </h2>
                    <p className="text-sm opacity-90 mt-1.5">{skill.summary}</p>

                    {/* Progress bar */}
                    <div className="mt-4 w-full h-3.5 rounded-sm bg-[#FAF6F0] border-2 border-[#120D16] overflow-hidden">
                      <div
                        className="h-full bg-[#120D16] transition-all duration-700"
                        style={{ width: `${skill.percent}%` }}
                      />
                    </div>

                    {subline && (
                      <p className="text-xs font-mono-label font-bold mt-2.5 leading-snug opacity-90">
                        {subline}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t-2 border-current/20">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedId(isOpen ? null : skill.id);
                      }}
                      className="w-full flex items-center justify-between font-mono-label text-xs font-bold uppercase tracking-wider"
                    >
                      <span>Related projects ({matching.length})</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>

                    {isOpen && (
                      <div
                        className="mt-3 space-y-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {matching.length === 0 ? (
                          <p className="text-xs font-medium bg-[#FAF6F0] text-[#120D16] p-3 rounded-md border-2 border-[#120D16]">
                            Projects coming soon
                          </p>
                        ) : (
                          matching.map((p) => (
                            <Link
                              key={p.slug}
                              to={`/projects/${p.slug}`}
                              className="block p-3 rounded-md bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16] hover:bg-[#D4FF1E] transition-colors"
                            >
                              <div className="font-bold text-xs flex items-center justify-between gap-2">
                                <span className="truncate">{p.title}</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              </div>
                            </Link>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Second Block: 5 Colour Tool Cards */}
        <ScrollReveal>
          <section>
            <div className="mb-8">
              <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
                02 / TOOL STACK
              </span>
              <h2 className="font-display text-3xl sm:text-5xl uppercase mt-1">
                Strategy in one hand. Spreadsheet in the other.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {toolStack.map((group) => (
                <div
                  key={group.num}
                  style={{ backgroundColor: group.color, color: group.textColor }}
                  className="brutal-card p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono-label text-xs font-bold uppercase tracking-widest opacity-80">
                      {group.num}
                    </div>
                    <h3 className="font-display text-2xl uppercase mt-1">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="space-y-2 pt-3 border-t-2 border-current/20">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="font-bold text-sm flex items-start gap-2"
                      >
                        <span aria-hidden="true">✦</span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
