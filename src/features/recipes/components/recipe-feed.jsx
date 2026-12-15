import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRecipeListing } from '@/features/recipes/hooks/use-recipe-listing';
import { Spinner } from '@/components/common/spinner';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import RecipeCardHorizontal from '@/features/recipes/components/recipe-card-horizontal';
import { Button } from '@/components/ui/button';
import EditRecipeDialog from '@/features/recipes/components/edit-recipe-dialog';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RotateCcw } from 'lucide-react';
import { useAuth } from '@/features/auth/hooks/use-auth';
const RecipeFeed = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const cookingTime = searchParams.get('cookingTime') || '';
  const dishType = searchParams.get('dishType') || '';
  const sort = searchParams.get('sort') || '';
  const filters = new URLSearchParams();
  if (searchParams.get('q')) filters.set('q', searchParams.get('q'));
  if (cookingTime) filters.set('cookingTime', cookingTime);
  if (dishType) filters.set('dishType', dishType);
  if (sort) filters.set('sort', sort);
  const { recipes, setRecipes, isLoading, isLoadingMore, loadMoreRef } =
    useRecipeListing(filters.toString(), 9);

  const updateFilter = (key, value) => {
    if (value) filters.set(key, value);
    else filters.delete(key);
    setSearchParams(filters, { replace: true });
  };
  const resetFilters = () => {
    for (const key of ['cookingTime', 'dishType', 'sort']) filters.delete(key);
    setSearchParams(filters, { replace: true });
  };

  const [editOpen, setEditOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const { user: authUser } = useAuth();
  useEffect(() => {
    document.title = 'Recipedia | Feeds';
  }, []);
  return (
    <div className="min-h-screen">
      <div className="px-0 pt-0 max-w-6xl mx-auto">
        <Tabs
          value={dishType || 'all'}
          onValueChange={(val) => updateFilter('dishType', val === 'all' ? '' : val)}
          defaultValue="all"
          className="container w-full mx-auto max-w-6xl gap-2 p-4 mt-0 justify-center"
        >
          <h2 className="scroll-mt-24 flex flex-1 text-2xl font-bold mb-4 text-card-foreground items-center gap-1">
            <p className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[3px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
              Explore Recipes
            </p>
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap justify-between gap-2 flex-1 mb-6">
            <TabsList className="flex h-fit flex-wrap justify-center md:justify-start gap-2">
              <TabsTrigger value="all" className="cursor-pointer">
                All
              </TabsTrigger>
              <TabsTrigger value="starter" className="cursor-pointer">
                Starter
              </TabsTrigger>
              <TabsTrigger value="main" className="cursor-pointer">
                Main
              </TabsTrigger>
              <TabsTrigger value="side" className="cursor-pointer">
                Side
              </TabsTrigger>
              <TabsTrigger value="dessert" className="cursor-pointer">
                Dessert
              </TabsTrigger>
              <TabsTrigger value="drink" className="cursor-pointer">
                Drink
              </TabsTrigger>
            </TabsList>
            <div className="flex flex-row justify-between items-center w-full sm:w-auto">
              <div className="flex flex-1 flex-row gap-2 items-center">
                <a className="flex text-xs uppercase text-muted-foreground whitespace-nowrap">
                  Time
                </a>
                <Select
                  value={cookingTime || 'all'}
                  onValueChange={(val) => updateFilter('cookingTime', val === 'all' ? '' : val)}
                >
                  <SelectTrigger className="flex flex-1 md:w-[150px] cursor-pointer ">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="all" className="cursor-pointer">
                        All
                      </SelectItem>
                      <SelectItem value="quick" className="cursor-pointer">
                        {'<'} 30 minutes
                      </SelectItem>
                      <SelectItem value="medium" className="cursor-pointer">
                        30–60 minutes
                      </SelectItem>
                      <SelectItem value="long" className="cursor-pointer">
                        1-2 hours
                      </SelectItem>
                      <SelectItem value="veryLong" className="cursor-pointer">
                        {'>'} 2 hours
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="ml-4 flex flex-1 flex-row gap-2 items-center">
                <a className="flex text-xs uppercase text-muted-foreground whitespace-nowrap">
                  Sort by
                </a>
                <Select
                  value={sort || 'newest'}
                  onValueChange={(val) => updateFilter('sort', val)}
                >
                  <SelectTrigger className="flex-1 md:w-[150px] cursor-pointer ">
                    <SelectValue placeholder="Newest" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="liked" className="cursor-pointer">
                        Most Liked
                      </SelectItem>
                      <SelectItem value="newest" className="cursor-pointer">
                        Newest
                      </SelectItem>
                      <SelectItem value="oldest" className="cursor-pointer">
                        Oldest
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <Button
                size="icon"
                variant="ghost"
                className="ml-4 cursor-pointer"
                onClick={resetFilters}
              >
                <RotateCcw />
              </Button>
            </div>
          </div>
          {recipes.length === 0 && !isLoading && (
            <p className="text-muted-foreground text-sm text-center">
              No recipes found matching the selected filters.
            </p>
          )}
          {isLoading ? (
            <div className="w-full h-32 flex items-center justify-center">
              <Spinner />
            </div>
          ) : null}
          {recipes.length > 0 && (
            <div className="max-w-6xl mx-auto w-auto columns-1 md:columns-2 lg:columns-3">
              {recipes.map((recipe) => {
                const canEdit =
                  authUser &&
                  (authUser._id === recipe.author?._id || authUser.id === recipe.author?._id);
                return (
                  <div key={recipe._id} className="mb-4">
                    <RecipeCardHorizontal
                      //   key={recipe._id}
                      recipe={recipe}
                      className="break-inside-avoid-column"
                      isOwner={!!canEdit}
                      onEdit={(recipe) => {
                        setEditingRecipe(recipe);
                        setEditOpen(true);
                      }}
                      onDelete={(id) => {
                        setRecipes((prev) => prev.filter((rec) => rec._id !== id));
                      }}
                    />
                  </div>
                );
              })}
            </div>
          )}
          {isLoadingMore && (
            <div className="w-full h-32 flex items-center justify-center">
              <Spinner />
            </div>
          )}

          <div ref={loadMoreRef} className="h-3" />
        </Tabs>
        <EditRecipeDialog
          open={editOpen}
          onOpenChange={setEditOpen}
          recipe={editingRecipe}
          onUpdated={(updated) => {
            setRecipes((prev) => prev.map((r) => (r._id === updated._id ? updated : r)));
            setEditOpen(false);
          }}
        />
      </div>
    </div>
  );
};

export default RecipeFeed;
