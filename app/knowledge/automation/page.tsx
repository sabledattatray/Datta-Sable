import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('Automation learning path', 'Prerequisites, practical exercises and published Automation guides.', '/knowledge/automation');
export default function Topic() { return <TopicHub slug="automation" />; }
