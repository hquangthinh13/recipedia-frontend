import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { Spinner } from '@/components/common/spinner';
import { Button } from '@/components/ui/button';
import {
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,
} from '@/components/ui/empty';
import logo from '@/assets/images/recipedia-logo.svg';
import AvatarEditor from './avatar-customizer/avatar-editor';

export default function AvatarCustomizer() {
  const { user, setUser, loading } = useAuth();

  useEffect(() => {
    document.title = 'Recipedia | Dress Your Chef';
  }, []);

  if (loading && !user) return <Spinner />;
  if (user) return <AvatarEditor key={user.id} user={user} setUser={setUser} />;

  return (
    <div className="flex flex-1 items-center justify-center">
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <Link to="/">
              <img src={logo} alt="Recipedia Logo" className="h-12" />
            </Link>
          </EmptyMedia>
          <EmptyTitle>Looks like you haven’t logged in yet</EmptyTitle>
          <EmptyDescription>Sign in to customize your own chef.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button asChild><Link to="/login">Login</Link></Button>
            <Button asChild variant="outline"><Link to="/">Back to Home</Link></Button>
          </div>
        </EmptyContent>
      </Empty>
    </div>
  );
}
