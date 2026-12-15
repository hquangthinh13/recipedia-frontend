import { useEffect, useState } from 'react';
import UserInteractionDataCard from '@/features/users/components/user-interaction-data-card';
import { getInteractionSummary } from '@/features/users/api/user-requests';
import AnalyticsCard from '@/features/users/components/analytics-card';
import { useAuth } from '@/features/auth/hooks/use-auth';
import logo from '@/assets/images/recipedia-logo.svg';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { ArrowLeft } from 'lucide-react';

const UserDashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const userId = user?.id;
  const [totals, setTotals] = useState(null);

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    getInteractionSummary(userId, undefined, controller.signal).then(({ data }) => {
      if (controller.signal.aborted) return;
      let likes = 0;
      let comments = 0;
      for (const row of data?.data ?? []) {
        likes += row.likes || 0;
        comments += row.comments || 0;
      }
      setTotals({ userId, likes, comments });
    }).catch((error) => {
      if (controller.signal.aborted) return;
      console.error('Error fetching analytics totals:', error.code);
      setTotals({ userId, likes: 0, comments: 0 });
    });
    return () => controller.abort();
  }, [userId]);

  const currentTotals = totals?.userId === userId ? totals : null;
  useEffect(() => {
    document.title = 'Recipedia | Analytics Dashboard';
  }, []);

  if (!user)
    return (
      <div className="flex flex-1 items-center justify-center">
        <Empty>
          <EmptyHeader>
            <EmptyMedia>
              {' '}
              <Link to={'/'} className="flex flex-1">
                <img src={logo} alt="Recipedia Logo" className="h-12" />
              </Link>
            </EmptyMedia>
            <EmptyTitle>Looks like you haven’t logged in yet</EmptyTitle>
            <EmptyDescription>
              Sign in to see your analytics and interaction trends.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <div className="flex gap-2">
              <Button className="cursor-pointer" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button className="cursor-pointer" onClick={() => navigate('/')} variant="outline">
                Back to Home
              </Button>
            </div>
          </EmptyContent>
        </Empty>{' '}
      </div>
    );
  return (
    <div className="min-h-screen mb-24">
      <div className="flex mt-2 flex-col mx-auto max-w-6xl px-4 py-4 gap-4">
        <Link to={'/'}>
          <Button variant="ghost" className="cursor-pointer">
            <ArrowLeft />
            <div className="hidden md:flex lg:flex">Home</div>
          </Button>
        </Link>{' '}
        <div className="flex flex-col w-full gap-4">
          {' '}
          <UserInteractionDataCard />
          <div className="flex flex-row gap-4">
            <AnalyticsCard className="flex flex-1" type="like" value={currentTotals?.likes} loading={!currentTotals} />
            <AnalyticsCard className="flex flex-1 " type="comment" value={currentTotals?.comments} loading={!currentTotals} />
          </div>{' '}
        </div>
      </div>
    </div>
  );
};

export default UserDashboardPage;
