import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import UserList from './user-list';

export default function ProfileConnectionsDialog({
  open,
  onOpenChange,
  listType,
  userList,
  profile,
  isOwner,
  onDeltaFollowing,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby="list-desc"
        className="max-w-md max-h-[80vh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle>{listType === 'followers' ? 'Followers' : 'Following'}</DialogTitle>

          {/* This description now re-renders automatically */}
          <DialogDescription id="list-desc" key={`${listType}-${userList.length}`}>
            {listType === 'followers'
              ? `${profile?.followersCount ?? 0} followers`
              : `${profile?.followingCount ?? 0} following`}
          </DialogDescription>
        </DialogHeader>

        {userList.length > 0 && (
          <UserList
            users={userList}
            type={listType}
            isOwner={isOwner}
            onDeltaFollowing={onDeltaFollowing}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
