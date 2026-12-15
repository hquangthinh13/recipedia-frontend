import { useParams } from 'react-router-dom';
import RecipeDetail from '@/features/recipes/components/recipe-detail';

export default function RecipeDetailPage({ navbar }) {
  const { id } = useParams();
  return <RecipeDetail key={id} id={id} navbar={navbar} />;
}
