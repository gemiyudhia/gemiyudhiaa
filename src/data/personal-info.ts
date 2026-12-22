export interface PersonalInfo {
  name: string;
  title: string;
  description: string;
  email: string;
  linkedin: string;
  github: string;
  instagram: string;
  profileImage: string;
  status: string;
  cvUrl: string;
}

export const personalInfo: PersonalInfo = {
  name: 'Gemi Yudhia',
  title: 'Software Developer',
  description:
    'Software Developer dari Aceh dan lulusan Teknologi Informasi Universitas Teuku Umar. Memiliki ketertarikan dalam pengembangan aplikasi web dan juga aplikasi mobile. Juga tertarik pada pengembangan backend, integrasi REST API, serta pengelolaan basis data untuk membangun aplikasi yang fungsional dan terstruktur.',
  status: 'Open to work · Software Developer',
  cvUrl: '/cv/CV_Gemi_Yudhia.pdf',
  email: 'gemiyudhiaa@gmail.com',
  linkedin: 'https://linkedin.com/in/gemiyudhia',
  github: 'https://github.com/gemiyudhia',
  instagram: 'https://instagram.com/yuudhia',
  profileImage: '/images/gemi_new.png',
};

export const focusAreas: string[] = [
  'Frontend Development — Next.js, TypeScript, Tailwind CSS',
  'Mobile Development',
  'UI/UX Design',
  'Computer Vision',
];
