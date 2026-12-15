import { Card, CardContent } from '@/components/ui/card';
import { Loader2, ThumbsUp, MessageCircle } from 'lucide-react';

export default function AnalyticsCard({ className, type, value, loading }) {
  const label = type === 'like' ? 'Total likes' : 'Total comments';

  const Icon = type === 'like' ? ThumbsUp : MessageCircle;

  return (
    <Card className={`flex flex-col flex-1 h-fit ${className ?? ''}`}>
      <CardContent className="p-4">
        {loading ? (
          <div className="flex items-center gap-2">
            <Loader2 className="animate-spin w-5 h-5" />
            <span className="text-sm text-muted-foreground">Loading…</span>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {/* Icon + label */} <div className="text-sm text-muted-foreground">{label}</div>
            <div className="flex items-center gap-3">
              <div className="rounded-full p-2 bg-primary/10">
                <Icon className="text-primary" />
              </div>{' '}
              <div className="text-3xl font-bold leading-tight">{value}</div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
