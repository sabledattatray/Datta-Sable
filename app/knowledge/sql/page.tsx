import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('SQL learning path', 'Prerequisites, practical exercises and published SQL guides.', '/knowledge/sql');
export default function Topic() { return <TopicHub slug="sql" />; }
