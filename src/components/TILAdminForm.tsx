'use client';

import { useEffect, useState } from 'react';

type Status =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

const field =
  'w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-moss';
const label = 'block mb-1 font-mono text-xs text-graphite';

const TilAdminForm = ({ tags }: { tags: string[] }) => {
  const [form, setForm] = useState({
    password: '',
    title: '',
    note: '',
    tag: '',
    date: '',
  });
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  useEffect(() => {
    const today = new Date();
    const local = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
    setForm((f) => ({ ...f, date: local.toISOString().slice(0, 10) }));
  }, []);

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async () => {
    setStatus({ kind: 'loading' });
    try {
      const res = await fetch('/api/til', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({
          kind: 'error',
          message: data.message ?? 'Terjadi kesalahan.',
        });
        return;
      }
      setStatus({ kind: 'success' });
      setForm((f) => ({ ...f, title: '', note: '', tag: '' }));
    } catch {
      setStatus({ kind: 'error', message: 'Tidak bisa terhubung ke server.' });
    }
  };

  return (
    <div className="space-y-5 max-w-xl">
      <div>
        <label htmlFor="title" className={label}>
          Judul
        </label>
        <input
          id="title"
          className={field}
          value={form.title}
          onChange={set('title')}
          maxLength={140}
        />
      </div>
      <div>
        <label htmlFor="note" className={label}>
          Catatan
        </label>
        <textarea
          id="note"
          rows={5}
          className={field}
          value={form.note}
          onChange={set('note')}
          maxLength={1200}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="tag" className={label}>
            Tag
          </label>
          <input
            id="tag"
            list="tags"
            className={field}
            value={form.tag}
            onChange={set('tag')}
            maxLength={30}
          />
          <datalist id="tags">
            {tags.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </div>
        <div>
          <label htmlFor="date" className={label}>
            Tanggal
          </label>
          <input
            id="date"
            type="date"
            className={field}
            value={form.date}
            onChange={set('date')}
          />
        </div>
      </div>
      <div>
        <label htmlFor="password" className={label}>
          Password admin
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          className={field}
          value={form.password}
          onChange={set('password')}
        />
      </div>

      <button
        type="button"
        onClick={submit}
        disabled={status.kind === 'loading'}
        className="border border-ink px-4 py-2 font-mono text-sm text-ink hover:text-moss hover:border-moss disabled:opacity-50"
      >
        {status.kind === 'loading' ? 'Mengirim…' : 'Tambah catatan'}
      </button>

      {status.kind === 'success' && (
        <p role="status" className="text-sm text-moss">
          Tersimpan. Vercel akan deploy ulang sekitar 1 menit, lalu catatan
          muncul di /til.
        </p>
      )}
      {status.kind === 'error' && (
        <p role="alert" className="text-sm text-ink">
          {status.message}
        </p>
      )}
    </div>
  );
};

export default TilAdminForm;
