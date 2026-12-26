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
  title: 'Frontend Developer',
  description:
    'Frontend developer dari Aceh, lulusan Teknologi Informasi Universitas Teuku Umar. Membangun aplikasi web dengan Next.js dan TypeScript, serta API dengan NestJS.',
  status: 'Open to work · Software Developer',
  cvUrl: '/cv/CV_Gemi_Yudhia.pdf',
  email: 'gemiyudhiaa@gmail.com',
  linkedin: 'https://linkedin.com/in/gemiyudhia',
  github: 'https://github.com/gemiyudhia',
  instagram: 'https://instagram.com/yuudhia',
  profileImage: '/images/gemi.png',
};

export const focusAreas: string[] = [
  'Frontend Development — Next.js, TypeScript, Tailwind CSS',
  'Mobile Development',
  'UI/UX Design',
  'Computer Vision',
];
