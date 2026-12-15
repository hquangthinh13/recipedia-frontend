import { useEffect, useState } from 'react';
import { createRecipe } from '@/features/recipes/api/recipe-writes';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import RecipeCardPreview from '@/features/recipes/components/recipe-card-preview';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { CookingPot, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCoverPreview } from '../hooks/use-cover-preview';
import RecipeCoverInput from './recipe-cover-input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { RecipeFormSchema } from '@/features/recipes/schemas/recipe-form-schema';
import {
  Form,
  FormControl,
  FormField,
  FormDescription,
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
import IngredientFields from '@/features/recipes/components/ingredient-fields';

const CreateRecipeForm = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'Recipedia | Create Recipe';
  }, []);

  const form = useForm({
    resolver: zodResolver(RecipeFormSchema),
    defaultValues: {
      title: '',
      coverImage: '',
      cookingTime: '',
      dishType: '',
      ingredients: [{ name: '', measurement: '', amount: '' }],
      instructions: '',
    },
  });
  const image = useCoverPreview(form.watch('coverImage'));

  const watchedTitle = form.watch('title');
  const watchedDishType = form.watch('dishType');
  const watchedCookingTime = form.watch('cookingTime');
  const watchedInstructions = form.watch('instructions');

  // Build a "fake" recipe object for preview
  const previewRecipe = {
    title: watchedTitle || null,
    coverImage: image || null,
    dishType: watchedDishType || null,
    cookingTime: watchedCookingTime || null,
    instructions: watchedInstructions || null,

    author: {
      _id: user?.id,
      name: user?.name,
      avatar: user?.avatar,
    },
    createdAt: new Date().toISOString(),
  };

  const onSubmit = async (values) => {
    const file = values.coverImage instanceof File ? values.coverImage : null;
    try {
      setLoading(true);
      if (!file) {
        toast.error('Please select an image');
        return;
      }

      const res = await createRecipe(values, file);
      toast.success('Your dish is served!');
      navigate(`/recipes/${res.data.recipe._id}`);
    } catch (error) {
      console.error('Create recipe error:', error.code ?? error.name);
      toast.error('Failed to create recipe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl mt-2 mb-24 p-4">
        <Link to={'/'}>
          <Button variant="ghost" className="cursor-pointer">
            <ArrowLeft />
            <div className="hidden md:flex lg:flex">Home</div>
          </Button>
        </Link>
        <div className="flex lg:flex-row flex-col gap-4 items-start mt-4">
          <Card className="flex-2/3">
            <CardHeader>
              <CardTitle>Create your Recipe</CardTitle>
              <CardDescription>
                Share your favorite dish with the world — start by adding your ingredients and
                steps.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Title */}
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Recipe Name<span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="Give your masterpiece a name" {...field} />
                        </FormControl>
                        <FormDescription>
                          Make it catchy — your title is the first thing foodies see!
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="w-full flex flex-row gap-3">
                    <div className="flex-1">
                      {/* Dish Type dropdown */}
                      <FormField
                        control={form.control}
                        name="dishType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Dish Type<span className="text-red-500">*</span>
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                            <FormDescription>Pick the dish’s role in the meal.</FormDescription>
                          </FormItem>
                        )}
                      />
                    </div>
                    {/* Time to Make dropdown */}
                    <div className="flex-1">
                      <FormField
                        control={form.control}
                        name="cookingTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Time to Make<span className="text-red-500">*</span>
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                            <FormDescription>Tell the clock what’s cooking.</FormDescription>
                          </FormItem>
                        )}
                      />{' '}
                    </div>
                  </div>

                  <IngredientFields control={form.control} description="Fill in the amount, unit, and ingredient — repeat until delicious. Use ingredient amounts for 4 servings (original recipe)." />

                  {/* Instructions */}
                  <FormField
                    control={form.control}
                    name="instructions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          How to Cook It<span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            className="border border-input bg-white"
                            rows="7"
                            placeholder="Step 1: Chop veggies… Step 2: Try not to cry over onions… Step 3: Sauté to glory!"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                        <FormDescription>
                          Write it step by step so even kitchen newbies can follow along.
                        </FormDescription>
                      </FormItem>
                    )}
                  />

                  {/* Image upload */}
                  <FormField
                    control={form.control}
                    name="coverImage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Cover Photo<span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl className="cursor-pointer">
                          <RecipeCoverInput onFileChange={field.onChange} />
                        </FormControl>
                        <FormDescription>
                          Upload a high-quality image (JPG, JPEG, PNG, WEBP, HEIC, AVIF, TIFF, SVG).
                          File size must be under 10MB.
                        </FormDescription>
                      </FormItem>
                    )}
                  />
                  {image && (
                    <img
                      className="aspect-video h-48 object-cover border-accent border-1 rounded-sm"
                      src={image}
                      alt="Preview Image"
                    />
                  )}
                  <div className="flex w-full justify-end">
                    <Button
                      className={`cursor-pointer ${loading ? 'opacity-60' : ''}`}
                      type="submit"
                      disabled={loading}
                    >
                      {' '}
                      <CookingPot /> {loading ? 'Cooking...' : 'Create Recipe'}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>{' '}
          <div className="flex flex-col gap-4 w-full lg:w-sm">
            {' '}
            <RecipeCardPreview className="w-lg lg:w-fit" recipe={previewRecipe} />
          </div>
        </div>
      </div>{' '}
    </div>
  );
};

export default CreateRecipeForm;
