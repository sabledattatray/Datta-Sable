import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('Excel learning path', 'Prerequisites, practical exercises and published Excel guides.', '/knowledge/excel');
export default function Topic() { return <TopicHub slug="excel" />; }
