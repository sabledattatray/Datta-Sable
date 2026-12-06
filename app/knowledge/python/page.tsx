import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('Python learning path', 'Prerequisites, practical exercises and published Python guides.', '/knowledge/python');
export default function Topic() { return <TopicHub slug="python" />; }
