import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('Power BI learning path', 'Prerequisites, practical exercises and published Power BI guides.', '/knowledge/power-bi');
export default function Topic() { return <TopicHub slug="power-bi" />; }
