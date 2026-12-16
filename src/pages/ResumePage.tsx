import { Download, ExternalLink } from 'lucide-react';
import { site } from '../data/site';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';

const RESUME_DATA = {
  name: 'HIBA SALIM',
  metaLeft: ['Age: 26 years', 'Experience: 35 months', 'Great Lakes Institute of Management, Gurgaon'],
  metaBottomLeft: 'P2622027',
  metaBottomRight: 'Batch of 2026-27',
  summary:
    'MBA candidate who blends structured thinking with hands-on ownership across functions, turning complex, ambiguous problems into decisions backed by evidence and measurable results.',
  experience: {
    role: 'Footwear Designer, Happenstance',
    period: 'Jun 2022 – May 2025',
    bullets: [
      'Owned end-to-end PLM for 50+ SKU, from ideation to mass production, with AI-assistance, aligning product specs with market demand and business targets to drive ~40% revenue growth.',
      'Conducted market research and market trends to design new products and define brand positioning, translating findings into 10+ functional enhancements that lifted repeat orders by ~25%.',
      'Managed vendor relationships across 15+ international suppliers, resolving defect escalations to uphold quality SLAs and supply continuity.',
      'Collaborated with MES teams across 3 production units to build, test, and validate workflows, improving on-time delivery by 18% and cutting rework by 10%.',
      'Led a 9-member R&D team using agile practices to re-engineer the go-to-market workflows, cutting time-to-market by 60%.',
      'Prepared the Bill of Materials using ERP (Tally Prime), partnering with company owners to finalize target price within strict cost constraints.',
      'Conducted operational assessments of As-Is workflows and restructured resource allocation, delivering ~15% cost reduction through process improvement initiatives.',
      'Diagnosed repeat product failure patterns via root cause analysis, implemented pre-launch testing protocols driving commercial excellence through a 45% increase in repeat customer purchases.',
    ],
  },
  academicProjects: [
    {
      title: 'ForU Digital Transformation Strategy (Client RFP Response)',
      description:
        'Proposed an AI-accelerated digital transformation strategy for a 4 market retail client, redesigning the marketing mix to shift revenue contribution from 30% to a targeted 70% online.',
    },
    {
      title: 'Tourism Investment Analytics Framework, GLIM',
      description:
        'Built a regression and clustering framework converting tourism data into prioritized recommendations for government investment.',
    },
  ],
  qualifications: [
    {
      degree: 'PGCM / PGPM',
      institute: 'Great Lakes Institute of Management, Gurgaon',
      score: 'Pursuing',
      year: '2027',
    },
    {
      degree: 'B. Des',
      institute: 'Footwear Design and Development Institute, Chennai',
      score: '8.08',
      year: '2022',
    },
    {
      degree: '12th',
      institute: 'Government Higher Secondary School, Balusseri',
      score: '80%',
      year: '2018',
    },
    {
      degree: '10th',
      institute: 'Government Girls Higher Secondary School, Balusseri',
      score: '89.60%',
      year: '2016',
    },
  ],
  keySkills: [
    'CROSS FUNCTIONAL COLLABORATION',
    'STAKEHOLDER MANAGEMENT',
    'DESIGN THINKING',
    'ERP-TALLYPRIME',
    'DATA VISUALISATION-POWER BI',
    'GO-TO-MARKET STRATEGY',
    'SQL/PYTHON',
  ],
  certificates: [
    'Oracle Primavera | Synergy | 2026 | 4 weeks',
    'Marketing Analytics Project | KOED',
  ],
  awards: [
    '1st Strategy Showdown – GLIM, 2026',
    '3rd Prize Marketify, Great Lakes Institute of Management, 2026',
    'Employee of the Year, Happenstance, 2024',
    'International Footwear Design Award - Bronze, Global Footwear Awards, 2021',
  ],
  positions: [
    'Team Lead, R&D department, Happenstance, 2025',
    'Head, Cultural Committee, Footwear Design Development Institute, 2022',
    'Batch Coordinator - Footwear Design Development Institute, 2022',
  ],
  extraCurriculars: [
    'Winner - 1st Prize in 3+ cultural competitions, sub-district level, 2019',
    'Winner - 2nd prize, State level Youth Parliament, 2018',
  ],
  languages: ['English', 'Hindi', 'Malayalam'],
};

export function ResumePage() {
  usePageMeta({
    title: 'Resume — Hiba Salim',
    description:
      'Official MBA (PGPM) resume of Hiba Salim — Great Lakes Institute of Management, Gurgaon.',
    path: '/resume',
  });

  const resumeUrl =
    site.contact.resumePath || '/assets/aistudio/P2622027-GLIMG_00915625.pdf';

  return (
    <div className="py-10 px-4 sm:px-8 max-w-[1040px] mx-auto">
      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8 brutal-card bg-[#B2ECEE] text-[#120D16] p-5">
        <div>
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest">
            Official CV · PDF Ready
          </span>
          <h1 className="font-display text-2xl sm:text-3xl uppercase">
            Hiba Salim — Resume
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('resume_open_pdf', { source: 'resume_page' })}
            className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-4 py-2.5 text-sm font-bold inline-flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>Open PDF</span>
          </a>

          <a
            href={resumeUrl}
            download="Hiba_Salim_Resume.pdf"
            onClick={() => track('resume_download', { source: 'resume_page' })}
            className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download</span>
          </a>
        </div>
      </div>

      {/* Exact Resume Sheet */}
      <article className="print-sheet brutal-card bg-white text-[#120D16] p-6 sm:p-10 space-y-6">
        {/* Header */}
        <header className="border-b-[3px] border-[#120D16] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1 text-xs font-mono-label">
            <div>{RESUME_DATA.metaLeft[0]}</div>
            <div>{RESUME_DATA.metaLeft[1]}</div>
            <div className="font-bold text-[#FF1777]">
              {RESUME_DATA.metaLeft[2]}
            </div>
          </div>

          <div className="sm:text-center">
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight">
              {RESUME_DATA.name}
            </h2>
          </div>

          <div className="text-xs font-mono-label space-y-0.5 sm:text-right">
            {site.contact.email && <div>{site.contact.email}</div>}
            {site.contact.phone && <div>{site.contact.phone}</div>}
            {site.contact.linkedin && <div>{site.contact.linkedin}</div>}
          </div>
        </header>

        {/* Profile Summary */}
        <section>
          <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-2">
            PROFILE SUMMARY
          </h3>
          <p className="text-sm leading-relaxed font-medium">
            {RESUME_DATA.summary}
          </p>
        </section>

        {/* Two-Column Body Matching Resume Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column (Experience, Academic Projects, Qualifications) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Professional Experience */}
            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-3">
                PROFESSIONAL EXPERIENCE
              </h3>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h4 className="font-bold text-base italic">
                  {RESUME_DATA.experience.role}
                </h4>
                <span className="font-mono-label text-xs font-bold">
                  {RESUME_DATA.experience.period}
                </span>
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1.5 leading-relaxed">
                {RESUME_DATA.experience.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </section>

            {/* Academic Projects */}
            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-3">
                ACADEMIC PROJECTS
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm leading-relaxed">
                {RESUME_DATA.academicProjects.map((proj) => (
                  <li key={proj.title}>
                    <span className="font-bold">{proj.title}: </span>
                    <span>{proj.description}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Qualifications */}
            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-3">
                QUALIFICATIONS
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm border-2 border-[#120D16]">
                  <thead>
                    <tr className="bg-[#FAF6F0] border-b-2 border-[#120D16] font-bold">
                      <th className="p-2 border-r border-[#120D16]">Degree</th>
                      <th className="p-2 border-r border-[#120D16]">
                        Institute/ University, City
                      </th>
                      <th className="p-2 border-r border-[#120D16] text-center">
                        %/CGPA
                      </th>
                      <th className="p-2 text-center">Year</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RESUME_DATA.qualifications.map((row) => (
                      <tr
                        key={row.degree}
                        className="border-b border-[#120D16]/40 last:border-b-0"
                      >
                        <td className="p-2 border-r border-[#120D16] font-bold">
                          {row.degree}
                        </td>
                        <td className="p-2 border-r border-[#120D16]">
                          {row.institute}
                        </td>
                        <td className="p-2 border-r border-[#120D16] text-center">
                          {row.score}
                        </td>
                        <td className="p-2 text-center">{row.year}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Column (Skills, Certificates, Awards, Positions, Extra-Curriculars, Languages) */}
          <div className="lg:col-span-5 space-y-6">
            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-2.5">
                KEY SKILLS
              </h3>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1 font-bold uppercase">
                {RESUME_DATA.keySkills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-2.5">
                CERTIFICATES
              </h3>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1.5">
                {RESUME_DATA.certificates.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-2.5">
                AWARDS &amp; ACHIEVEMENTS
              </h3>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1.5">
                {RESUME_DATA.awards.map((award) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-2.5">
                POSITIONS OF RESPONSIBILITY
              </h3>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1.5">
                {RESUME_DATA.positions.map((pos) => (
                  <li key={pos}>{pos}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-2.5">
                EXTRA-CURRICULARS
              </h3>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1.5">
                {RESUME_DATA.extraCurriculars.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] border-b-2 border-[#120D16] pb-1 mb-2.5">
                LANGUAGES
              </h3>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                {RESUME_DATA.languages.map((lang) => (
                  <li key={lang}>{lang}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <footer className="border-t-2 border-[#120D16] pt-3 flex items-center justify-between text-xs font-mono-label opacity-75">
          <span>{RESUME_DATA.metaBottomLeft}</span>
          <span>{RESUME_DATA.metaBottomRight}</span>
        </footer>
      </article>
    </div>
  );
}
