import { useEffect, useState, useCallback, useRef } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { getNotifications, markNotificationsRead } from '../api/user-requests';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { formatDate } from '@/lib/format-date';
import { SmallSpinner } from '@/components/common/spinner';

const PAGE_SIZE = 5;

export function NotificationPopover() {
  const { user, token } = useAuth();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [marking, setMarking] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const requestRef = useRef(null);

  const scrollContainerRef = useRef(null);
  const loadMoreRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.isRead === false).length;

  const userId = user?.id;
  const fetchNotifications = useCallback(async (pageToLoad, append = false) => {
    if (!userId || !token || requestRef.current) return;
    const controller = new AbortController();
    requestRef.current = controller;
    if (append) setIsLoadingMore(true);
    else setLoading(true);

    try {
      const params = new URLSearchParams({
        limit: String(PAGE_SIZE),
        page: String(pageToLoad),
      });
      const { data } = await getNotifications(params, token, controller.signal);
      if (controller.signal.aborted) return;

      const batch = data || [];
      setHasMore(batch.length === PAGE_SIZE);
      setPage(pageToLoad);
      setNotifications((previous) => {
        if (!append) return batch;
        const existingIds = new Set(previous.map((item) => item._id));
        return [...previous, ...batch.filter((item) => !existingIds.has(item._id))];
      });
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error('Failed to fetch notifications:', error.code);
        setHasMore(false);
      }
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
        setLoading(false);
        setIsLoadingMore(false);
      }
    }
  }, [userId, token]);

  useEffect(() => {
    setNotifications([]);
  }, [userId, token]);

  useEffect(() => {
    if (!open) return;
    setPage(1);
    setHasMore(true);
    fetchNotifications(1);
    return () => {
      requestRef.current?.abort();
      requestRef.current = null;
      setIsLoadingMore(false);
    };
  }, [open, fetchNotifications]);

  useEffect(() => {
    if (!open || !hasMore || loading || isLoadingMore) return;
    const root = scrollContainerRef.current;
    const sentinel = loadMoreRef.current;
    if (!root || !sentinel) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) fetchNotifications(page + 1, true);
    }, { root, threshold: 0.1 });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [open, hasMore, isLoadingMore, loading, page, fetchNotifications]);

  // Mark all as read when the popover opens (same behavior as before)
  const markAllRead = useCallback(async () => {
    if (!token || marking || unreadCount === 0) return;
    try {
      setMarking(true);
      // Optimistic update
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));

      await markNotificationsRead(token);
    } catch (e) {
      console.error('Failed to mark all as read:', e.code ?? e.name);
    } finally {
      setMarking(false);
    }
  }, [token, marking, unreadCount]);

  const handleOpenChange = (nextOpen) => {
    setOpen(nextOpen);
    if (nextOpen) {
      void markAllRead();
    }
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Notifications" className="cursor-pointer relative">
          <Bell />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-80 p-0">
        <div className="border-b px-4 py-2 text-sm font-semibold">Notifications</div>

        {loading && page === 1 ? (
          <div className="flex items-center justify-center py-4">
            <SmallSpinner />
          </div>
        ) : notifications.length === 0 ? (
          <div className="p-4 text-center text-sm text-muted-foreground">No notifications</div>
        ) : (
          <div ref={scrollContainerRef} className="max-h-64 divide-y overflow-y-auto">
            {notifications.map((n) => (
              <div
                key={n._id}
                className={`flex flex-row gap-2 items-center p-3 text-sm hover:bg-secondary ${
                  n.isRead ? 'text-muted-foreground' : 'bg-secondary'
                }`}
              >
                <Avatar className="h-8 w-8 align-middle">
                  <AvatarImage
                    src={
                      n.sender?.avatar ||
                      'https://api.dicebear.com/9.x/micah/svg?randomizeIds=false&flip=true&baseColor=FFE6CC&backgroundColor=c0aede&hair=mrClean&hairColor=f4d150&eyes=eyesShadow&mouth=nervous&shirt=collared&shirtColor=ffeba4&eyebrows=up&eyebrowsColor=000000&eyeShadowColor=ffeba4&nose=curve&facialHairProbability=0&glassesProbability=0'
                    }
                  />
                </Avatar>
                <div className="flex flex-col gap-1">
                  <div className="flex flex-col">
                    <span>
                      <span className="text-foreground font-medium">
                        {n.sender?.name || 'Mysterious Chef'}{' '}
                      </span>
                      {n.type === 'like'
                        ? 'liked your recipe'
                        : n.type === 'comment'
                          ? 'commented:'
                          : n.type === 'follow'
                            ? 'started following you.'
                            : n.type === 'remix'
                              ? 'remixed your recipe.'
                              : ''}
                    </span>
                    {n.type === 'like' && n.recipe?.title && (
                      <span className="block italic text-xs text-muted-foreground">
                        {n.recipe.title}
                      </span>
                    )}
                    {n.type === 'remix' && n.parentRecipe?.title && (
                      <span className="block italic text-xs text-muted-foreground">
                        {n.parentRecipe.title}
                      </span>
                    )}
                    {n.type === 'comment' && n.commentText && (
                      <span className="block italic text-xs text-muted-foreground">
                        {n.commentText}
                      </span>
                    )}
                  </div>
                  <span className="block text-xs text-muted-foreground">
                    {formatDate(new Date(n.createdAt))}
                  </span>
                </div>
              </div>
            ))}

            {/* Sentinel for infinite scroll */}
            <div ref={loadMoreRef} className="h-3" />

            {isLoadingMore && (
              <div className="flex items-center justify-center py-2">
                <SmallSpinner />
              </div>
            )}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
