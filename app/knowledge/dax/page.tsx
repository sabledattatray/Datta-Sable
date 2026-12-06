import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('DAX learning path', 'Prerequisites, practical exercises and published DAX guides.', '/knowledge/dax');
export default function Topic() { return <TopicHub slug="dax" />; }
