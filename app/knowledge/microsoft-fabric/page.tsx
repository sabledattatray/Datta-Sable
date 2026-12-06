import TopicHub from '@/components/engineering/TopicHub';
import { engineeringMetadata } from '@/components/engineering/EngineeringPage';
export const metadata = engineeringMetadata('Microsoft Fabric learning path', 'Prerequisites, practical exercises and published Microsoft Fabric guides.', '/knowledge/microsoft-fabric');
export default function Topic() { return <TopicHub slug="microsoft-fabric" />; }
