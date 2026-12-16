import { MessageCircle, Phone } from 'lucide-react';
import type {
  ContentBlock,
  ContentSection,
  CoursePageContentData,
} from '@/data/course-page-content';

interface CoursePageContentProps {
  content: CoursePageContentData;
}

/** Bold the text before the first colon, e.g. "Study: Achieving B2..." */
function BoldLead({ text }: { text: string }) {
  const idx = text.indexOf(':');
  if (idx === -1) return <>{text}</>;
  return (
    <>
      <strong className="font-bold text-navy">{text.slice(0, idx + 1)}</strong>
      {text.slice(idx + 1)}
    </>
  );
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="text-sm sm:text-base text-navy-muted leading-relaxed">
          {block.text}
        </p>
      );

    case 'ul':
      return (
        <ul className="flex flex-col gap-2.5 text-sm sm:text-base text-navy-muted leading-relaxed">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 items-start">
              <span
                aria-hidden="true"
                className="mt-2 w-1.5 h-1.5 rounded-full bg-purple shrink-0"
              />
              <span>{block.boldLead ? <BoldLead text={item} /> : item}</span>
            </li>
          ))}
        </ul>
      );

    case 'ol':
      return (
        <ol className="flex flex-col gap-2.5 text-sm sm:text-base text-navy-muted leading-relaxed">
          {block.items.map((item, idx) => (
            <li key={item} className="flex gap-3 items-start">
              <span
                aria-hidden="true"
                className="w-6 h-6 rounded-full bg-purple/10 text-purple text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5"
              >
                {idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );

    case 'table':
      return (
        <div className="overflow-x-auto rounded-2xl border border-card-border bg-card shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[480px]">
            <thead>
              <tr className="bg-purple/10">
                {block.columns.map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="px-4 py-3 font-extrabold text-navy uppercase tracking-wider text-[11px] border-b border-card-border"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr
                  key={row.join('|')}
                  className="border-b border-card-border last:border-b-0 even:bg-section-alt/60"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 align-top leading-relaxed ${
                        cIdx === 0 ? 'font-bold text-navy' : 'text-navy-muted'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'stats':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {block.items.map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl bg-card border border-card-border text-center shadow-sm"
            >
              <span className="block text-2xl sm:text-3xl font-extrabold font-display text-purple">
                {stat.value}
              </span>
              <span className="block text-[11px] uppercase font-bold tracking-wider text-navy-muted mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      );

    case 'chat':
      return (
        <div className="flex flex-col gap-3 max-w-3xl">
          {block.lines.map((line, idx) => {
            const isStudent = line.speaker.toLowerCase() === 'student';
            return (
              <div
                key={idx}
                className={`flex flex-col gap-1 ${isStudent ? 'items-start' : 'items-end'}`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-navy-muted px-1">
                  {line.speaker}
                </span>
                <p
                  className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[92%] sm:max-w-[80%] ${
                    isStudent
                      ? 'bg-section-alt text-navy border border-card-border rounded-tl-sm'
                      : 'bg-purple text-white rounded-tr-sm'
                  }`}
                >
                  {line.text}
                </p>
              </div>
            );
          })}
        </div>
      );

    default:
      return null;
  }
}

function Section({ section }: { section: ContentSection }) {
  const isSub = section.level === 3;
  const Heading = isSub ? 'h3' : 'h2';

  return (
    <div
      id={section.id}
      className={`flex flex-col gap-4 scroll-mt-24 ${isSub ? 'pl-4 border-l-4 border-purple/30' : ''}`}
    >
      <Heading
        className={
          isSub
            ? 'text-lg sm:text-xl font-bold font-display text-navy leading-snug'
            : 'text-2xl sm:text-3xl font-extrabold font-display text-navy tracking-tight leading-tight'
        }
      >
        {section.heading}
      </Heading>
      {section.kicker && (
        <p className="text-sm font-bold uppercase tracking-wider text-purple">
          {section.kicker}
        </p>
      )}
      {section.blocks.map((block, idx) => (
        <Block key={idx} block={block} />
      ))}
    </div>
  );
}

/**
 * Long-form landing-page copy for a course (intro, problem/solution sections,
 * comparison tables, counsellor Q&A and closing call-to-action).
 * All text lives in src/data/course-page-content.ts.
 */
export default function CoursePageContent({ content }: CoursePageContentProps) {
  const whatsappHref = `https://wa.me/919217999511?text=${encodeURIComponent(
    content.closing.whatsappMessage,
  )}`;

  return (
    <section
      id="course-guide"
      aria-label={content.h1}
      className="bg-white dark:bg-[#020c1b] py-16 sm:py-24 border-b border-card-border transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Intro */}
        {content.intro.length > 0 && (
        <div className="flex flex-col gap-5">
          {content.intro.map((para, idx) => (
            <p
              key={idx}
              className={`leading-relaxed ${
                idx === 0
                  ? 'text-base sm:text-lg text-navy font-medium'
                  : 'text-sm sm:text-base text-navy-muted'
              }`}
            >
              {para}
            </p>
          ))}
        </div>
        )}

        {/* Sections */}
        {content.sections.map((section) => (
          <Section key={section.id} section={section} />
        ))}

        {/* Closing call-to-action */}
        <div className="rounded-3xl bg-gradient-to-br from-[#00122E] via-[#051A3C] to-[#2E1065] text-white p-6 sm:p-10 flex flex-col gap-5 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
            {content.closing.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {content.closing.text}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba59] text-white py-2.5 px-5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp +91 92179 99511</span>
            </a>
            <a
              href="tel:01140583726"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white py-2.5 px-5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call 011 4058 3726</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
