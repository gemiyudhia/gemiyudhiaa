export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  githubBackend?: string;
  demo?: string;
  image?: string;
  featured?: boolean;
}

export const projectsData: Project[] = [
  {
    title: 'Klipa',
    featured: true,
    image: '/images/projects/klipa.png',
    description:
      'Marketplace yang menghubungkan content creator dengan clipper lewat sistem campaign, lengkap dengan REST API, autentikasi, dan transaksi.',
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'NestJS',
      'Prisma',
      'PostgreSQL',
    ],
    github: 'https://github.com/gemiyudhia/klipa-frontend',
    githubBackend: 'https://github.com/gemiyudhia/klipa-backend',
    demo: 'https://klipa-psi.vercel.app',
  },
  {
    title: 'PilahPintar',
    featured: true,
    image: '/images/projects/pilahpintar.png',
    description:
      'Mendeteksi jenis sampah dari foto dan memberi rekomendasi daur ulang. Proyek skripsi dengan model YOLOv8.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'YOLOv8'],
    github: 'https://github.com/gemiyudhia/pilahpintar',
    demo: 'https://pilahpintar.vercel.app',
  },
  {
    title: 'Talky',
    image: '/images/projects/talky.png',
    description:
      'Aplikasi chat real-time dengan autentikasi pengguna dan backend Firebase.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Socket.io'],
    github: 'https://github.com/gemiyudhia/talky',
    demo: 'https://talky-three.vercel.app/',
  },
  {
    title: 'Movies List',
    image: '/images/projects/movie.png',
    description:
      'Daftar film yang responsif, dibangun dari komponen React yang reusable.',
    tech: ['React', 'Tailwind CSS'],
    github: 'https://github.com/gemiyudhia/new-movie-project',
    demo: 'https://movie-project-sandy-nu.vercel.app/',
  },
  {
    title: 'E-Commerce Platform',
    description:
      'Toko online untuk menjelajahi dan mengelola produk pilihan, dengan state management Zustand.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Zustand'],
    github: 'https://github.com/gemiyudhia/onlinestore',
    demo: 'https://toko-online-mu.vercel.app/',
  },
  {
    title: 'Socialfy',
    description:
      'Media sosial sederhana dengan autentikasi, penyimpanan data, dan interaksi pengguna.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    github: 'https://github.com/gemiyudhia/socialfy',
    demo: 'https://socialfy-kohl.vercel.app/',
  },
  {
    title: 'WhatCanICook',
    description:
      'Aplikasi mobile untuk mencari resep dari bahan yang ada di rumah. Saat ini masih memakai data mock.',
    tech: ['React Native', 'Expo', 'Typescript', 'NativeWind'],
    github: 'https://github.com/gemiyudhia/whatcanicook-mobile',
    demo: '-',
  },
];
