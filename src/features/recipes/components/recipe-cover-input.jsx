import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { RECIPE_COVER_ACCEPT, recipeCoverError } from '../utils/recipe-cover';

export default function RecipeCoverInput({ onFileChange, ...props }) {
  return (
    <Input
      {...props}
      type="file"
      accept={RECIPE_COVER_ACCEPT}
      className="text-muted-foreground"
      onChange={(event) => {
        const file = event.currentTarget.files?.[0];
        if (!file) {
          onFileChange('');
          return;
        }
        const error = recipeCoverError(file);
        if (error) {
          toast.error(error);
          event.currentTarget.value = '';
          onFileChange('');
          return;
        }
        onFileChange(file);
      }}
    />
  );
}
