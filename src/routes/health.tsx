import { createFileRoute } from '@tanstack/react-router';
import { Company } from '@/components/emerald/company';
export const Route = createFileRoute('/health')({ validateSearch: (search: Record<string, unknown>): { layer?: string } => typeof search['layer'] === 'string' ? { layer: search['layer'] } : {}, head: () => ({ meta: [
  { title: 'Emerald Health — Health Technology | Emerald Group' },
  { name: 'description', content: 'Digital solutions for healthcare institutions, clinical management and healthcare information systems.' },
  { property: 'og:title', content: 'Emerald Health — Health Technology' },
  { property: 'og:description', content: 'Better technology. Better healthcare. Part of the Emerald Group ecosystem.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: () => <Company company="health"/> });
