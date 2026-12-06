import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('Data quality learning path', 'Prerequisites, practical exercises and published Data quality guides.', '/knowledge/data-quality');
export default function Topic() { return <TopicHub slug="data-quality" />; }
