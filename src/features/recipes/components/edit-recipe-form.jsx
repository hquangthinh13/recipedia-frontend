import { useState, useEffect } from 'react';
import { updateRecipe } from '@/features/recipes/api/recipe-writes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCoverPreview } from '../hooks/use-cover-preview';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { EditRecipeFormSchema } from '@/features/recipes/schemas/recipe-form-schema';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { CookingPot } from 'lucide-react';
import IngredientFields from '@/features/recipes/components/ingredient-fields';

const EditRecipeForm = ({ recipe, onClose, onUpdated }) => {
  const [loading, setLoading] = useState(false);

  // Initialize form with defaults from recipe
  const form = useForm({
    resolver: zodResolver(EditRecipeFormSchema),
    defaultValues: {
      title: recipe.title || '',
      cookingTime: recipe.cookingTime || '',
      dishType: recipe.dishType || '',
      ingredients: recipe.ingredients || [{ name: '', measurement: '', amount: '' }],
      instructions: recipe.instructions || '',
    },
  });
  const image = useCoverPreview(form.watch('coverImage'), recipe.coverImage);


  // Submit handler
  const onSubmit = async (values) => {
    const file = values.coverImage instanceof File ? values.coverImage : null;
    try {
      setLoading(true);
      const res = await updateRecipe(recipe._id, values, file);

      toast.success('Recipe updated successfully!');
      onUpdated(res.data.recipe);
      onClose();
    } catch (error) {
      console.error('Update recipe error:', error.code ?? error.name);
      toast.error('Failed to update recipe');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    form.reset({
      title: recipe.title || '',
      cookingTime: recipe.cookingTime || '',
      dishType: recipe.dishType || '',
      ingredients: recipe.ingredients?.length
        ? recipe.ingredients
        : [{ name: '', measurement: '', amount: '' }],
      instructions: recipe.instructions || '',
    });
  }, [recipe, form]);
  return (
    <div className="w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Recipe Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Give your masterpiece a name (e.g., Grandma’s Secret Apple Pie)"
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* Dish Type and Cooking Time */}
          <div className="w-full flex flex-row gap-3">
            {/* Dish Type */}
            <div className="flex-1">
              <FormField
                control={form.control}
                name="dishType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dish Type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value ?? ''}>
                      <FormControl>
                        <SelectTrigger className="cursor-pointer h-9 border border-input bg-white">
                          <SelectValue placeholder="Select dish type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="starter">Starter</SelectItem>
                        <SelectItem value="main">Main</SelectItem>
                        <SelectItem value="side">Side</SelectItem>
                        <SelectItem value="dessert">Dessert</SelectItem>
                        <SelectItem value="drink">Drink</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>

            {/* Cooking Time */}
            <div className="flex-1">
              <FormField
                control={form.control}
                name="cookingTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time to Make</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value ?? ''}>
                      <FormControl>
                        <SelectTrigger className="cursor-pointer h-9 border border-input bg-white">
                          <SelectValue placeholder="How long till we eat?" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="quick">{'<'} 30 minutes</SelectItem>
                        <SelectItem value="medium">30-60 minutes</SelectItem>
                        <SelectItem value="long">1-2 hours</SelectItem>
                        <SelectItem value="veryLong">{'>'} 2 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
          </div>

          <IngredientFields control={form.control} editing loading={loading} />

          {/* Instructions */}
          <FormField
            control={form.control}
            name="instructions"
            render={({ field }) => (
              <FormItem>
                <FormLabel>How to Cook It</FormLabel>
                <FormControl>
                  <Textarea
                    className="border border-input bg-white"
                    rows="7"
                    placeholder="Step 1: Chop veggies… Step 2: Sauté to glory!"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Image Upload */}
          <FormField
            control={form.control}
            name="coverImage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cover Photo</FormLabel>
                <FormControl className="cursor-pointer">
                  <Input
                    type="file"
                    accept="image/*"
                    className="text-muted-foreground"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      field.onChange(file);
                    }}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {image && (
            <img
              className="aspect-video h-48 object-cover border-accent border-1 rounded-sm"
              src={image}
              alt="Preview"
            />
          )}

          <div className="flex w-full justify-end">
            <Button
              className={`cursor-pointer ${loading ? 'opacity-60' : ''}`}
              type="submit"
              disabled={loading}
            >
              <CookingPot /> {loading ? 'Updating...' : 'Update Recipe'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default EditRecipeForm;
