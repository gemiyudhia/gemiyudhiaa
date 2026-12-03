import Footer from '@/components/ui/Footer';
import { tilData } from '@/data/til';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

const TilPage = () => {
  const entries = [...tilData].sort((a, b) =>
    (b.date ?? '').localeCompare(a.date ?? ''),
  );

  return (
    <main className="w-full min-h-screen flex flex-col justify-between">
      <section className="w-full max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <h1 className="sr-only">Today I Learned</h1>
        <p className="text-sm text-graphite mb-10 max-w-xl">
          Today I Learned — catatan singkat setiap kali nemu hal baru soal
          coding, tools, atau apa pun yang worth diingat.
        </p>

        <ul className="divide-y divide-hairline border-t border-b border-hairline">
          {entries.map((entry) => (
            <li key={entry.title} className="py-6">
              <div className="flex items-center gap-x-3 mb-2 font-mono text-xs text-graphite">
                {entry.date && (
                  <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                )}
                <span className="text-moss">{entry.tag}</span>
              </div>
              <h2 className="text-base sm:text-lg text-ink mb-1">
                {entry.title}
              </h2>
              <p className="text-sm text-graphite leading-relaxed max-w-xl">
                {entry.note}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
};

export default TilPage;
