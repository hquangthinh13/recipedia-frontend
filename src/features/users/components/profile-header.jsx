import { format } from 'date-fns';
import { UserPlus, UserMinus } from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatFollowerCount } from '../utils/format-follower-count';

const FallBackAvatar = `https://api.dicebear.com/9.x/micah/svg?randomizeIds=false&flip=true&baseColor=f9c9b6&hair=turban&hairColor=ffeba4&&mouth=frown&shirt=collared&shirtColor=77311d&backgroundColor=ffdfbf`;

export default function ProfileHeader({
  profile,
  totalLikes,
  isOwner,
  following,
  isFollowing,
  onOpenList,
  onToggleFollow,
}) {
  const joinedDate = profile.createdAt
    ? format(new Date(profile.createdAt), 'MMM d, yyyy')
    : 'Unknown';
  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        {/* Content directly below the grouped block */}
        <div className="text-center">
          <div className="relative flex justify-center ">
            <Avatar className="object-cover w-32 h-32 cursor-pointer hover:brightness-95 transition duration-300 ">
              <AvatarImage src={profile.avatar || FallBackAvatar} alt={profile.name} />
            </Avatar>
          </div>
          <h2 className="pt-2 text-3xl font-bold text-card-foreground antialiased">
            {profile.name}{' '}
          </h2>
          <span className=" text-muted-foreground text-sm leading-2">Joined {joinedDate}</span>{' '}
          {/* Stats */}
          <div className="mt-2 flex-row flex w-full justify-center items-center gap-6">
            {/* Following */}
            <div className="w-16 flex flex-col gap-0 items-center justify-center">
              <span
                onClick={() => onOpenList('following')}
                className="text-lg font-bold text-card-foreground cursor-pointer hover:text-accent"
              >
                {formatFollowerCount(profile.followingCount)}
              </span>
              <span className="text-muted-foreground text-sm leading-2">following</span>
            </div>

            <Separator orientation="vertical" className="h-6" />

            {/* Followers */}
            <div className="w-16 flex flex-col gap-0 items-center justify-center">
              <span
                onClick={() => onOpenList('followers')}
                className="text-lg font-bold text-card-foreground cursor-pointer hover:text-accent"
              >
                {formatFollowerCount(profile.followersCount)}
              </span>
              <span className="text-muted-foreground text-sm leading-2">followers</span>
            </div>

            <Separator orientation="vertical" className="h-6" />
            {/* Likes */}
            <div className="w-16 flex flex-col gap-0 items-center justify-center">
              <span className="text-lg font-bold text-card-foreground cursor-pointer hover:text-accent">
                {totalLikes}
              </span>
              <span className="text-muted-foreground text-sm leading-2">likes</span>
            </div>
          </div>
          <div className="mt-4 flex flex-row gap-4 justify-center">
            {!isOwner && (
              <Button
                className="cursor-pointer"
                disabled={following}
                onClick={onToggleFollow}
                variant={isFollowing ? 'secondary' : 'default'}
              >
                {isFollowing ? (
                  <>
                    <UserMinus className="" />
                    Unfollow
                  </>
                ) : (
                  <>
                    <UserPlus className="" />
                    Follow
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
