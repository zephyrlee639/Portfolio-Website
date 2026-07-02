import { HomeLanding } from '@/components/home/HomeLanding';
import { getFeaturedProjects } from '@/lib/projects';

export default function HomePage() {
  return <HomeLanding projects={getFeaturedProjects()} />;
}
