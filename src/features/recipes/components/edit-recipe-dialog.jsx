import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import EditRecipeForm from './edit-recipe-form';

export default function EditRecipeDialog({ open, onOpenChange, recipe, onUpdated }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby="edit-recipe-desc"
        className="max-w-3xl max-h-[90vh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle>Edit Recipe</DialogTitle>{' '}
          <DialogDescription id="edit-recipe-desc"></DialogDescription>
        </DialogHeader>
        {recipe && (
          <EditRecipeForm
            recipe={recipe}
            onClose={() => onOpenChange(false)}
            onUpdated={onUpdated}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
