import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import RecipeCardHorizontal from '@/features/recipes/components/recipe-card-horizontal';
import logo from '@/assets/images/recipedia-logo.svg';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/common/spinner';
import { toast } from 'sonner';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import EditRecipeDialog from '@/features/recipes/components/edit-recipe-dialog';
import { getUserConnections, toggleUserFollow, getUserProfile } from '@/features/users/api/user-requests';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { getTotalLikes } from '@/features/users/utils/get-total-likes';
import ProfileHeader from '@/features/users/components/profile-header';
import ProfileConnectionsDialog from '@/features/users/components/profile-connections-dialog';
const ProfilePage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [editOpen, setEditOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [favRecipes, setFavRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState(false);

  const isOwner = authUser?._id === id || authUser?.id === id;
  const totalLikes = getTotalLikes(recipes);
  const [open, setOpen] = useState(false);
  const [userList, setUserList] = useState([]);
  const [listType, setListType] = useState(''); // "followers" or "following"
  const [isFollowing, setIsFollowing] = useState(false);
  const location = useLocation();
  const { token } = useAuth();
  // Close dialog whenever route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const handleOpenList = async (type) => {
    try {
      // 1) fetch the viewed user's list
      const res = await getUserConnections(id, type);
      let list = res.data[type] || [];

      // 2) annotate with YOUR follow state (for button logic) if logged in
      if (authUser?.id || authUser?._id) {
        const meId = authUser.id || authUser._id;
        const mine = await getUserConnections(meId, 'following');
        const followingSet = new Set((mine.data.following || []).map((u) => u._id));

        list = list.map((u) => {
          // owner + following: you follow *all* the rows by definition
          if (isOwner && type === 'following') return { ...u, isFollowing: true };
          // otherwise infer from your following set
          return { ...u, isFollowing: followingSet.has(u._id) };
        });
      }

      setUserList(list);
      setListType(type);
      setOpen(true);
    } catch (err) {
      console.error(`Error fetching ${type}:`, err.code ?? err.name);
    }
  };
  const handleFollowToggle = async () => {
    if (!token) {
      toast.error('Please log in to follow this chef');
      return;
    }
    try {
      setFollowing(true);
      const res = await toggleUserFollow(id);
      toast.success(res.data.msg);
      // Update button and counts
      setIsFollowing(res.data.isFollowing);
      setProfile((prev) => ({
        ...prev,
        followersCount: res.data.followersCount, // update follower count
      }));
    } catch (err) {
      console.error('Follow toggle failed:', err.code ?? err.name);
      toast.error('Failed to update follow status');
    } finally {
      setFollowing(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setProfile(null);
    const fetchProfile = async () => {
      try {
        const res = await getUserProfile(id, controller.signal);
        if (controller.signal.aborted) return;
        setProfile(res.data.user);
        setFavRecipes(res.data.favorites);
        setRecipes(res.data.recipes);
        setIsFollowing(res.data.isFollowing || false);
        document.title = `Kitchen | ${res.data.user.name}`;
      } catch (err) {
        if (!controller.signal.aborted) console.error('Failed to fetch profile:', err.code);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchProfile();
    return () => controller.abort();
  }, [id]);

  if (loading)
    return (
      <Spinner />
    );
  if (!profile)
    return (
      <div className="flex flex-1 items-center justify-center">
        <Empty>
          <EmptyHeader>
            <EmptyMedia>
              <Link to={'/'} className="flex flex-1">
                <img src={logo} alt="Recipedia Logo" className="h-12" />
              </Link>
            </EmptyMedia>
            <EmptyTitle>Kitchen not available</EmptyTitle>
            <EmptyDescription>
              We couldn’t load this user’s profile. It might have been removed or made private.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <div className="flex gap-2">
              <Button className="cursor-pointer" onClick={() => navigate('/')}>
                Back to Home
              </Button>
            </div>
          </EmptyContent>
        </Empty>{' '}
      </div>
    );

  return (
    <div className="min-h-screen">
      {/* Kitchen Section */}
      <div className="flex mt-2 flex-col mx-auto max-w-lg px-4 py-4">
        <ProfileHeader
          profile={profile}
          totalLikes={totalLikes}
          isOwner={isOwner}
          following={following}
          isFollowing={isFollowing}
          onOpenList={handleOpenList}
          onToggleFollow={handleFollowToggle}
        />

        <Tabs defaultValue="shared" className="mt-4 ">
          <TabsList className="flex flex-1 gap-2">
            <TabsTrigger className="cursor-pointer flex flex-1" value="shared">
              Shared Recipes
            </TabsTrigger>
            <TabsTrigger className="cursor-pointer flex flex-1" value="favorites">
              Favorites
            </TabsTrigger>
          </TabsList>
          <TabsContent value="shared">
            <div className="flex flex-row gap-4 max-w-lg mx-auto justify-center">
              <div className="mt-2 flex flex-col gap-2">
                {recipes.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {recipes.map((r) => {
                      const canEdit =
                        authUser &&
                        (authUser._id === r.author?._id || authUser.id === r.author?._id);

                      return (
                        <RecipeCardHorizontal
                          key={r._id}
                          recipe={r}
                          isOwner={!!canEdit}
                          onEdit={(recipe) => {
                            setEditingRecipe(recipe);
                            setEditOpen(true);
                          }}
                          onDelete={(id) => {
                            setRecipes((prev) => prev.filter((rec) => rec._id !== id));
                          }}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm text-center">
                    {isOwner
                      ? "You haven't shared any recipes yet."
                      : 'This chef hasn’t shared any recipes yet.'}
                  </p>
                )}
              </div>
            </div>
          </TabsContent>
          <TabsContent value="favorites">
            <div className="flex flex-row gap-4 max-w-lg mx-auto justify-center">
              <div className="mt-2 flex flex-col gap-2">
                {favRecipes.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {favRecipes.map((r) => {
                      const canEdit =
                        authUser &&
                        (authUser._id === r.author?._id || authUser.id === r.author?._id);

                      return (
                        <RecipeCardHorizontal
                          key={r._id}
                          recipe={r}
                          isOwner={!!canEdit}
                          onEdit={(recipe) => {
                            setEditingRecipe(recipe);
                            setEditOpen(true);
                          }}
                          onDelete={(id) => {
                            setRecipes((prev) => prev.filter((rec) => rec._id !== id));
                          }}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm text-center">
                    {isOwner
                      ? "You haven't saved any recipes yet."
                      : 'This chef hasn’t saved any recipes yet.'}
                  </p>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <EditRecipeDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        recipe={editingRecipe}
        onUpdated={(updated) => {
          setRecipes((prev) => prev.map((r) => (r._id === updated._id ? updated : r)));
          setEditOpen(false);
        }}
      />
      <ProfileConnectionsDialog
        open={open}
        onOpenChange={setOpen}
        listType={listType}
        userList={userList}
        profile={profile}
        isOwner={isOwner}
        onDeltaFollowing={(delta) => {
          // Only update the header counts if you are viewing your own profile
          if (!isOwner) return;
          if (!delta) return;

          setProfile((prev) => ({
            ...prev,
            // Only followingCount changes from actions inside the dialogs
            followingCount: Math.max(0, (prev.followingCount || 0) + delta),
          }));

          // Also update the dialog list “count” live when the row is removed in “following”
          if (listType === 'following' && delta < 0) {
            setUserList((prev) => prev.slice()); // trigger re-render (already removed in child)
          }
        }}
      />
    </div>
  );
};

export default ProfilePage;
