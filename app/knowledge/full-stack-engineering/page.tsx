import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('Full-stack engineering learning path', 'Prerequisites, practical exercises and published Full-stack engineering guides.', '/knowledge/full-stack-engineering');
export default function Topic() { return <TopicHub slug="full-stack-engineering" />; }
