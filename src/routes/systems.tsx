import { createFileRoute } from '@tanstack/react-router';
import { Company } from '@/components/emerald/company';
export const Route = createFileRoute('/systems')({ validateSearch: (search: Record<string, unknown>): { layer?: string } => typeof search['layer'] === 'string' ? { layer: search['layer'] } : {}, head: () => ({ meta: [
  { title: 'Emerald Systems — Software Engineering | Emerald Group' },
  { name: 'description', content: 'Software engineering, enterprise systems, digital platforms and custom technology solutions.' },
  { property: 'og:title', content: 'Emerald Systems — Software Engineering' },
  { property: 'og:description', content: 'Complex challenges. Engineered solutions. Part of the Emerald Group ecosystem.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: () => <Company company="systems"/> });
