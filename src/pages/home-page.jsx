import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getTrendingRecipes } from '@/features/recipes/api/recipe-reads';
import Pattern from '@/components/common/pattern';
import { useRecipeListing } from '@/features/recipes/hooks/use-recipe-listing';
import { Flame, RotateCcw } from 'lucide-react';
import RecipeCard from '@/features/recipes/components/recipe-card';
import { getTopUsers } from '@/features/users/api/user-requests';
import UserCard from '@/features/users/components/user-card';
import { ChefCardSkeleton, RecipeCardSkeleton } from '@/features/home/components/home-card-skeletons';
import HomeLinkCard from '@/features/home/components/home-link-card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useAuth } from '@/features/auth/hooks/use-auth';
import Autoplay from 'embla-carousel-autoplay';

const RECIPE_PAGE_SIZE = 6;
const CAROUSEL_PLACEHOLDERS = 3;

const HomePage = () => {
  const [topWeeklyRecipes, setTopWeeklyRecipes] = useState([]);
  const [topUsers, setTopUsers] = useState([]);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const cookingTime = searchParams.get('cookingTime') || '';
  const dishType = searchParams.get('dishType') || '';
  const sort = searchParams.get('sort') || '';
  const filters = new URLSearchParams();
  if (cookingTime) filters.set('cookingTime', cookingTime);
  if (dishType) filters.set('dishType', dishType);
  if (sort) filters.set('sort', sort);
  const { recipes, isLoading, isLoadingMore, loadMoreRef } =
    useRecipeListing(filters.toString(), RECIPE_PAGE_SIZE);

  const updateFilter = (key, value) => {
    if (value) filters.set(key, value);
    else filters.delete(key);
    setSearchParams(filters, { replace: true });
  };
  const resetFilters = () => {
    for (const key of ['cookingTime', 'dishType', 'sort']) filters.delete(key);
    setSearchParams(filters, { replace: true });
  };
  const { user } = useAuth();
  const username = user?.name || '';
  const [isLoadingTrending, setIsLoadingTrending] = useState(true);
  const [isLoadingChefs, setIsLoadingChefs] = useState(true);

  const fetchTopWeeklyRecipes = async () => {
    try {
      const res = await getTrendingRecipes(6);
      setTopWeeklyRecipes(res.data);
    } catch (error) {
      console.error('Error fetching top trending recipes:', error.code ?? error.name);
    } finally {
      setIsLoadingTrending(false);
    }
  };
  const fetchTopUsers = async () => {
    try {
      const res = await getTopUsers(6);
      setTopUsers(res.data.topUsers);
    } catch (error) {
      console.error('Error fetching top users.', error.code ?? error.name);
    } finally {
      setIsLoadingChefs(false);
    }
  };
  useEffect(() => {
    document.title = 'Recipedia | Home';
    fetchTopWeeklyRecipes();
    fetchTopUsers();
  }, []);

  return (
    <div className="min-h-screen mb-24">
      <div className="px-0 pt-0 max-w-6xl mx-auto">
        <div className="overflow-hidden relative flex w-auto h-fit px-4 items-center text-center">
          <div className="rounded-b-md relative container mx-auto p-4 max-w-6xl z-10 bg-primary">
            <h1 className="text-xl md:text-3xl font-bold text-white">
              {username ? `Welcome to Recipedia, ${username}!` : 'Welcome to Recipedia'}
            </h1>
            <p className="text-sm md:text-md text-white">Discover and share amazing recipes!</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto my-2 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        <HomeLinkCard
          onClick={() => navigate('/recipes')}
          index={1}
          title="Discover and Remix Recipes"
        />
        <HomeLinkCard
          index={2}
          title="Dress Your Chef"
          onClick={() => navigate('/customize-avatar')}
        />

        <HomeLinkCard
          index={3}
          title="Check Your Cooking Stats"
          onClick={() => navigate('/analytics')}
        />
      </div>
      <Pattern />

      <div className="w-full max-w-6xl px-4 mx-auto mt-4">
        <Carousel
          className="relative w-full"
          plugins={[
            Autoplay({
              delay: 5000, // 5 seconds between slides
              stopOnInteraction: false,
              stopOnMouseEnter: true,
              stopOnFocusIn: true,
            }),
          ]}
          opts={{
            loop: false, // makes the carousel loop infinitely
          }}
        >
          {/* Header row */}
          <div className="flex justify-between">
            <h2 className="flex flex-1 text-2xl font-bold mb-4 text-card-foreground items-center gap-1">
              <Flame className="text-primary fill-primary" />
              <p className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[3px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
                Trending This Week
              </p>
            </h2>

            <div className="flex justify-end items-center mb-3 gap-2">
              <CarouselPrevious className="cursor-pointer relative left-auto right-auto top-auto translate-y-0 h-8 w-8" />
              <CarouselNext className="cursor-pointer relative left-auto right-auto top-auto translate-y-0 h-8 w-8" />
            </div>
          </div>

          <CarouselContent aria-busy={isLoadingTrending}>
            {isLoadingTrending ? (
              Array.from({ length: CAROUSEL_PLACEHOLDERS }, (_, index) => (
                <CarouselItem className="md:basis-1/2 lg:basis-1/3" key={index} aria-hidden="true">
                  <RecipeCardSkeleton />
                </CarouselItem>
              ))
            ) : (
              topWeeklyRecipes.map((recipe) => (
                <CarouselItem className="md:basis-1/2 lg:basis-1/3" key={recipe._id}>
                  <RecipeCard isTrending={true} recipe={recipe} />
                </CarouselItem>
              ))
            )}
          </CarouselContent>
        </Carousel>
      </div>

      <Pattern />

      <div className="w-full max-w-6xl px-4 mx-auto mt-4">
        <Carousel className="relative w-full">
          {/* Header row */}
          <div className="flex justify-between">
            <h2 className="flex flex-1 text-2xl font-bold mb-4 text-card-foreground items-center gap-1">
              <p className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[3px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
                Chef's Hall of Fame
              </p>
            </h2>

            <div className="flex justify-end items-center mb-3 gap-2">
              <CarouselPrevious className="cursor-pointer relative left-auto right-auto top-auto translate-y-0 h-8 w-8" />
              <CarouselNext className="cursor-pointer relative left-auto right-auto top-auto translate-y-0 h-8 w-8" />
            </div>
          </div>

          <CarouselContent aria-busy={isLoadingChefs}>
            {isLoadingChefs ? (
              Array.from({ length: CAROUSEL_PLACEHOLDERS }, (_, index) => (
                <CarouselItem className="md:basis-1/2 lg:basis-1/3" key={index} aria-hidden="true">
                  <ChefCardSkeleton />
                </CarouselItem>
              ))
            ) : (
              topUsers.map((user) => (
                <CarouselItem className="md:basis-1/2 lg:basis-1/3" key={user._id}>
                  <UserCard rank={user.rank} user={user} />
                </CarouselItem>
              ))
            )}
          </CarouselContent>
        </Carousel>
      </div>
      <Pattern />

      <Tabs
        value={dishType || 'all'}
        onValueChange={(val) => updateFilter('dishType', val === 'all' ? '' : val)}
        defaultValue="all"
        className="container w-full mx-auto max-w-6xl gap-2 p-4 mt-0 justify-center"
      >
        <h2
          className="scroll-mt-24 flex flex-1 text-2xl font-bold mb-4 text-card-foreground items-center gap-1"
        >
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
              <a className="flex text-xs uppercase text-muted-foreground whitespace-nowrap">Time</a>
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
        <div
          aria-busy={isLoading || isLoadingMore}
          className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
        >
          {recipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
          {(isLoading || isLoadingMore) &&
            Array.from({ length: RECIPE_PAGE_SIZE }, (_, index) => (
              <RecipeCardSkeleton key={`loading-${index}`} />
            ))}
        </div>

        <div ref={loadMoreRef} className="h-3" />
      </Tabs>
    </div>
  );
};

export default HomePage;
