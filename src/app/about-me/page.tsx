import Footer from '@/components/ui/Footer';
import { achievementsData } from '@/data/achievements';
import Image from 'next/image';

const AboutMePage = () => {
  return (
    <main className="w-full min-h-screen flex flex-col justify-between">
      <section className="w-full max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <h1 className="sr-only">About</h1>
        <div className="max-w-xl">
          <div className="grid grid-cols-1 sm:grid-cols-[88px_1fr] gap-5 items-start">
            <Image
              src="/images/gemi_new.png"
              alt="Foto Gemi Yudhia"
              width={300}
              height={300}
              className="float-left mr-5 mb-3 size-32 sm:size-48 aspect-square object-cover object-top border border-hairline"
            />
            <p className="text-base sm:text-lg text-ink/90 leading-relaxed">
              Aku tertarik pada software development karena suka melihat ide
              berubah jadi aplikasi yang benar-benar dipakai. Sekarang aku
              banyak mengeksplorasi fullstack: Next.js, NestJS, database, dan
              autentikasi dan juga aku sedang mempelajari membuat aplikasi
              mobile dengan react native expo.
            </p>
          </div>

          <div className=" space-y-4 text-base sm:text-lg text-ink/90 leading-relaxed">
            <p>
              Aku belajar dengan membangun project kecil, mencoba teknologi
              baru, memperbaiki bug. Buatku, memahami alasan di balik keputusan
              teknis lebih penting daripada sekadar kode yang jalan. Catatan
              belajarku ada di{' '}
              <a href="/til" className="text-moss link-underline pb-0.5">
                TIL
              </a>
              .
            </p>
            <p>Di luar kode, aku suka main gitar dan mendengarkan musik.</p>
          </div>
        </div>

        <h2 className="mt-14 mb-3 font-mono text-xs text-graphite">
          Pendidikan &amp; sertifikasi
        </h2>
        <ul className="divide-y divide-hairline border-t border-b border-hairline">
          {achievementsData.map((item) => (
            <li
              key={item.title}
              className="py-5 flex items-baseline justify-between gap-x-6"
            >
              <div>
                <p className="text-sm sm:text-base text-ink">{item.title}</p>
                <p className="text-sm text-graphite mt-0.5">{item.issuer}</p>
              </div>
              <span className="font-mono text-xs text-graphite shrink-0">
                {item.year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
};

export default AboutMePage;
