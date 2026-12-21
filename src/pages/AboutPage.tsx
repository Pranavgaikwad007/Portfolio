import { Reveal } from '../components/animations/Reveal';
import { EditorialLink } from '../components/shared/EditorialLink';
import { OptimizedImage } from '../components/shared/OptimizedImage';
import { PageHeader } from '../components/shared/PageHeader';
import { SectionHeading } from '../components/shared/SectionHeading';
import { education, experience, getPortfolioStats, profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const BUILD_AREAS = [
  {
    title: 'Artificial Intelligence & ML',
    detail:
      'Exploring predictive modeling, supervised learning, data pipelines, and grounded evaluation through projects like SupeRR Selector and structured coursework.',
  },
  {
    title: 'Full-Stack Web Development',
    detail:
      'Building clean, typed React + TypeScript interfaces backed by FastAPI or Node APIs with thoughtful architecture and responsive design.',
  },
  {
    title: 'Healthcare & Social Impact Tech',
    detail:
      'Working on practical systems such as PramaanSetu, SwasthyaNet, and FoodBridge aimed at trust, screening visibility, and community coordination.',
  },
  {
    title: 'Blockchain-Based Verification',
    detail:
      'Applying privacy-preserving cryptographic commitments and smart contracts so document integrity can be verified without exposing sensitive data.',
  },
  {
    title: 'Agentic AI & Developer Tools',
    detail:
      'Collaborating on evidence-driven workflows like Continuum and PROOF where AI assists humans under explicit verification rules.',
  },
  {
    title: 'Computer Vision & Creative Problem-Solving',
    detail:
      'Experimenting with browser-based helmet compliance detection (SafeRide AI), design competitions, and rapid hackathon prototyping.',
  },
];

export function AboutPage() {
  useDocumentTitle(
    `${profile.name} | About`,
    'About Pranav Gaikwad — second-year B.Tech CSE (AI/ML) student at MIT Academy of Engineering, Pune building practical AI and full-stack software.',
  );
  const stats = getPortfolioStats();

  return (
    <div className="space-y-20 pb-8">
      <PageHeader
        index="02"
        label="About"
        rightMeta={profile.location}
        title={
          <>
            Beyond the Code. <em className="serif-metallic">Into Possibility.</em>
          </>
        }
        description={`${profile.tagline} Second-year B.Tech Computer Science & Engineering student specializing in Artificial Intelligence and Machine Learning at ${profile.institution}.`}
      />

      {/* Editorial Hero Split */}
      <section
        aria-label="Introduction and portrait"
        className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16"
      >
        <Reveal>
          <div className="overflow-hidden border border-[var(--line)] bg-[#030303]">
            <OptimizedImage
              avif={profile.portrait.avif}
              webp={profile.portrait.webp}
              avifSrcSet={`${profile.portrait.avif640} 640w, ${profile.portrait.avif960} 960w, ${profile.portrait.avif} 1448w`}
              webpSrcSet={`${profile.portrait.webp640} 640w, ${profile.portrait.webp960} 960w, ${profile.portrait.webp} 1448w`}
              sizes="(max-width: 1024px) 100vw, 44vw"
              fallback={profile.portrait.fallbackJpg}
              alt={profile.portrait.alt}
              loading="eager"
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-3 text-[11px] text-[var(--muted)]">
              <span className="font-mono-label text-[9px] text-[var(--accent)]">
                {profile.name}
              </span>
              <span className="font-mono-label text-[9px]">MITAOE · Pune</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="space-y-6">
            <h2 className="font-display text-[clamp(30px,3.2vw,46px)] leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
              Learning by building. <em className="serif-metallic">Growing with communities.</em>
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.8] text-[var(--muted)]">
              <p>
                I’m Pranav Gaikwad, a second-year engineering student at MIT Academy of Engineering,
                Alandi, Pune. My academic focus is Computer Science and Engineering with a
                specialization in Artificial Intelligence and Machine Learning.
              </p>
              <p>
                What started as curiosity around how software works quickly turned into building
                hands-on prototypes—moving from foundational programming in Python, C, and
                JavaScript to full-stack web systems, data-driven machine learning pipelines, and
                collaborative hackathon builds.
              </p>
              <p>
                I value clarity, honest engineering metrics, and teamwork. Whether shipping under
                time pressure in national hackathons, supporting student communities like ASTRA and
                AlgoVeda, or learning through verified coursework, I focus on turning ideas into
                useful software while steadily deepening my fundamentals.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display inline-flex items-baseline text-3xl text-[var(--ink)] tabular-nums">
                  <span>{stats.totalProjects}</span>
                  <span
                    aria-hidden="true"
                    className="ml-[0.03em] text-[0.76em] text-[var(--accent)]"
                  >
                    +
                  </span>
                </p>
                <p className="font-mono-label mt-1 text-[9px] text-[var(--muted)]">
                  Approved projects
                </p>
              </div>
              <div>
                <p className="font-display inline-flex items-baseline text-3xl text-[var(--ink)] tabular-nums">
                  <span>{stats.totalUniqueCertificates}</span>
                  <span
                    aria-hidden="true"
                    className="ml-[0.03em] text-[0.76em] text-[var(--accent)]"
                  >
                    +
                  </span>
                </p>
                <p className="font-mono-label mt-1 text-[9px] text-[var(--muted)]">
                  Unique certificates
                </p>
              </div>
              <div>
                <p className="font-display inline-flex items-baseline text-3xl text-[var(--ink)] tabular-nums">
                  <span>{stats.totalHackathons}</span>
                  <span
                    aria-hidden="true"
                    className="ml-[0.03em] text-[0.76em] text-[var(--accent)]"
                  >
                    +
                  </span>
                </p>
                <p className="font-mono-label mt-1 text-[9px] text-[var(--muted)]">
                  Hackathons &amp; datathons
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <EditorialLink
                label="Download Sanitized Resume (PDF)"
                href={profile.resume.publicPdf}
                external
                variant="pill"
              />
              <EditorialLink label="Explore Projects" to="/projects" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* What I Enjoy Building */}
      <section aria-label="What I enjoy building">
        <SectionHeading
          index="02.1"
          label="Focus Areas"
          title={
            <>
              What I enjoy <em className="serif-metallic">building.</em>
            </>
          }
          description="Areas grounded in my current projects, hackathons, and coursework—still actively learning and deepening my craft."
        />
        <div className="mt-12 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {BUILD_AREAS.map((area, idx) => (
            <Reveal key={area.title} delay={idx * 0.04} className="bg-[var(--surface)] p-6">
              <p className="font-mono-label text-[9.5px] text-[var(--accent)]">
                {String(idx + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display mt-2 text-2xl leading-tight text-[var(--ink)]">
                {area.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[var(--muted)]">
                {area.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education */}
      <section aria-label="Education">
        <SectionHeading
          index="02.2"
          label="Education"
          title={
            <>
              Academic <em className="serif-metallic">foundation.</em>
            </>
          }
        />
        <ol className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {education.map((edu, idx) => (
            <li key={edu.id}>
              <Reveal delay={idx * 0.05}>
                <div className="grid gap-3 py-7 md:grid-cols-[180px_1fr_auto] md:items-baseline md:gap-8">
                  <span className="font-mono-label text-[10px] text-[var(--accent)]">
                    {edu.period}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-[var(--ink)] sm:text-3xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-[14px] text-[var(--muted)]">{edu.degree}</p>
                    {edu.location && (
                      <p className="font-mono-label mt-1.5 text-[9px] text-[var(--muted)]">
                        {edu.location}
                      </p>
                    )}
                  </div>
                  <span className="font-mono-label w-fit rounded-[3px] border border-[var(--line)] px-2.5 py-1 text-[9.5px] text-[var(--ink-soft)]">
                    {edu.score ?? (edu.status === 'ongoing' ? 'Ongoing' : 'Completed')}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Communities & Activities */}
      <section aria-label="Communities and activities">
        <SectionHeading
          index="02.3"
          label="Communities"
          title={
            <>
              Student clubs &amp; <em className="serif-metallic">collaboration.</em>
            </>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="h-full border border-[var(--line)] bg-[var(--surface)] p-6">
                <p className="font-mono-label text-[9.5px] text-[var(--accent)]">
                  {item.type} · {item.period}
                </p>
                <h3 className="font-display mt-2 text-2xl text-[var(--ink)]">
                  {item.organizationName}
                </h3>
                <p className="text-[13px] text-[var(--ink-soft)]">{item.role}</p>
                <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[var(--muted)]">
                  {item.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing CTAs */}
      <section className="border-t border-[var(--line)] pt-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="font-display text-3xl text-[var(--ink)] sm:text-4xl">
            Continue exploring.
          </h2>
          <div className="flex flex-wrap gap-6">
            <EditorialLink label="Projects" to="/projects" variant="pill" />
            <EditorialLink label="Achievements" to="/achievements" />
            <EditorialLink label="Contact" to="/contact" />
          </div>
        </div>
      </section>
    </div>
  );
}
