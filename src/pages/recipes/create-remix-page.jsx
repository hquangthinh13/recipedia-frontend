import { useParams } from 'react-router-dom';
import CreateRemixForm from '@/features/recipes/components/create-remix-form';

export default function CreateRemixPage() {
  const { id: parentId } = useParams();
  return <CreateRemixForm key={parentId} parentId={parentId} />;
}
