import { projectsData } from '@/data/projects';
import ProjectRow from '@/components/ProjectRow';

const WorkCard = () => {
  return (
    <section className="w-full max-w-2xl mx-auto px-6 py-16 sm:py-24">
      <p className="text-sm text-graphite mb-10 max-w-xl">
        Project yang pernah kubangun, dari latihan kecil sampai proyek skripsi.
        Kebanyakan dengan Next.js dan TypeScript.
      </p>
      <ul className="divide-y divide-hairline border-t border-b border-hairline">
        {projectsData.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </ul>
    </section>
  );
};

export default WorkCard;
