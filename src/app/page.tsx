import Link from 'next/link';
import Footer from '@/components/ui/Footer';
import ProjectRow from '@/components/ProjectRow';
import { personalInfo } from '@/data/personal-info';
import { projectsData } from '@/data/projects';

export default function HomePage() {
  const featured = projectsData.filter((p) => p.featured);

  return (
    <main className="w-full min-h-screen flex flex-col justify-between">
      <section className="w-full max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <h1 className="font-mono text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-tight">
          {personalInfo.name}
        </h1>
        <p className="mt-4 max-w-xl text-base sm:text-lg text-ink/90 leading-relaxed">
          {personalInfo.description}
        </p>
        <p className="mt-4 font-mono text-xs text-moss">
          {personalInfo.status}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm">
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-moss link-underline pb-0.5"
          >
            Kirim email →
          </a>
          <a
            href={personalInfo.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline pb-0.5 text-ink"
          >
            CV (PDF)
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline pb-0.5 text-ink"
          >
            GitHub
          </a>
        </div>

        <h2 className="mt-16 mb-3 font-mono text-xs text-graphite">
          Project pilihan
        </h2>
        <ul className="divide-y divide-hairline border-t border-b border-hairline">
          {featured.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </ul>
        <Link
          href="/work"
          className="mt-5 inline-block font-mono text-sm text-moss link-underline pb-0.5"
        >
          Semua project →
        </Link>
      </section>

      <Footer />
    </main>
  );
}
