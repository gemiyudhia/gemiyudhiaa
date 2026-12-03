import { NextResponse } from 'next/server';
import { createHash, timingSafeEqual } from 'node:crypto';

const FILE_PATH = 'src/data/til.json';

const sha = (value: string) => createHash('sha256').update(value).digest();
const safeEqual = (a: string, b: string) => timingSafeEqual(sha(a), sha(b));

const fail = (message: string, status: number) =>
  NextResponse.json({ ok: false, message }, { status });

export async function POST(request: Request) {
  const {
    GITHUB_TOKEN,
    GITHUB_OWNER,
    GITHUB_REPO,
    GITHUB_BRANCH = 'main',
    ADMIN_PASSWORD,
  } = process.env;

  if (!GITHUB_TOKEN || !GITHUB_OWNER || !GITHUB_REPO || !ADMIN_PASSWORD) {
    return fail('Environment variable belum lengkap.', 500);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail('Request tidak valid.', 400);
  }

  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  const password = typeof body.password === 'string' ? body.password : '';
  const title = str(body.title);
  const note = str(body.note);
  const tag = str(body.tag);
  const date = str(body.date);

  if (!safeEqual(password, ADMIN_PASSWORD)) {
    return fail('Password salah.', 401);
  }
  if (!title || title.length > 140)
    return fail('Judul wajib diisi (maks 140 karakter).', 400);
  if (!note || note.length > 1200)
    return fail('Catatan wajib diisi (maks 1200 karakter).', 400);
  if (!tag || tag.length > 30)
    return fail('Tag wajib diisi (maks 30 karakter).', 400);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    return fail('Tanggal tidak valid.', 400);
  }

  const url = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${FILE_PATH}`;
  const headers = {
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const current = await fetch(`${url}?ref=${GITHUB_BRANCH}`, {
    headers,
    cache: 'no-store',
  });
  if (!current.ok) {
    const detail = await current.json().catch(() => ({}));
    return fail(
      `Gagal membaca til.json dari GitHub (${current.status}): ${detail.message ?? ''}`,
      502,
    );
  }

  const file = (await current.json()) as { sha: string; content: string };
  let entries: unknown[];
  try {
    entries = JSON.parse(Buffer.from(file.content, 'base64').toString('utf8'));
    if (!Array.isArray(entries)) throw new Error();
  } catch {
    return fail('Isi til.json tidak valid.', 500);
  }

  if (
    entries.some(
      (e) =>
        (e as { title?: string }).title?.toLowerCase() === title.toLowerCase(),
    )
  ) {
    return fail('Judul itu sudah ada.', 409);
  }

  const updated = [{ title, note, tag, date }, ...entries];
  const commit = await fetch(url, {
    method: 'PUT',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: `til: ${title}`,
      content: Buffer.from(JSON.stringify(updated, null, 2) + '\n').toString(
        'base64',
      ),
      sha: file.sha,
      branch: GITHUB_BRANCH,
    }),
  });

  if (commit.status === 409 || commit.status === 422) {
    return fail('File baru saja berubah, coba kirim lagi.', 409);
  }
  if (!commit.ok) return fail('Gagal commit ke GitHub.', 502);

  return NextResponse.json({ ok: true });
}
