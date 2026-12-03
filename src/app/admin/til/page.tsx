import type { Metadata } from 'next';
import TilAdminForm from '@/components/TILAdminForm';
import { tilData } from '@/data/til';

export const metadata: Metadata = {
  title: 'Admin TIL',
  robots: { index: false, follow: false },
};

const AdminTilPage = () => {
  const tags = [...new Set(tilData.map((t) => t.tag))].sort();

  return (
    <main className="w-full min-h-screen">
      <section className="w-full max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <h1 className="font-mono text-xl text-ink mb-8">Tambah catatan TIL</h1>
        <TilAdminForm tags={tags} />
      </section>
    </main>
  );
};

export default AdminTilPage;
