import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('Power Query learning path', 'Prerequisites, practical exercises and published Power Query guides.', '/knowledge/power-query');
export default function Topic() { return <TopicHub slug="power-query" />; }
