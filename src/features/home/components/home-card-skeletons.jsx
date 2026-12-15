import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

export function RecipeCardSkeleton() {
  return (
    <Card className="flex h-full w-full flex-col overflow-hidden" aria-hidden="true">
      <Skeleton className="aspect-video w-full rounded-none" />
      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-1">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="size-4" />
        </div>
        <Skeleton className="h-8 w-3/4" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-12 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-24 rounded-full" />
        </div>
        <Separator className="mt-4" />
        <div className="grid grid-cols-3 gap-3 py-2">
          {[0, 1, 2].map((index) => (
            <div key={index} className="flex flex-col items-center gap-3">
              <Skeleton className="size-4" />
              <Skeleton className="h-3 w-12" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function ChefCardSkeleton() {
  return (
    <Card className="flex h-40 w-full flex-row items-end justify-center gap-2 overflow-hidden" aria-hidden="true">
      <Skeleton className="size-36 rounded-b-none" />
      <div className="flex h-full min-w-0 flex-col justify-center gap-2 pr-4">
        <Skeleton className="h-3 w-14" />
        <Skeleton className="h-6 w-28 max-w-full" />
        <Skeleton className="mt-2 h-3 w-24 max-w-full" />
        <div className="flex gap-2">
          {[0, 1, 2].map((index) => (
            <Skeleton key={index} className="h-3 w-6" />
          ))}
        </div>
      </div>
    </Card>
  );
}
