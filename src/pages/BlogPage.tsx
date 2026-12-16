import { usePageMeta } from '../utils/seo';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { ThinkingRoomSection } from '../components/ThinkingRoomSection';

export function BlogPage() {
  usePageMeta({
    title: 'The Thinking Room — Ideas That Make You Think Twice',
    description:
      'Marketing breakdowns, consumer psychology observations, experiments and occasional hot takes by Hiba Salim.',
    path: '/blog',
  });

  return (
    <ErrorBoundary>
      <ThinkingRoomSection />
    </ErrorBoundary>
  );
}
