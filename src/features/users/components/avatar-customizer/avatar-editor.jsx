import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Brush, Check, Eye, Glasses, Laugh, Palette, RotateCcw, Scissors, Shirt, Shuffle, Smile, UserRound, Wand,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardFooter } from '@/components/ui/card';
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Spinner } from '@/components/ui/spinner';
import { AVATAR_CATEGORIES } from '../../constants/avatar-options';
import { useAvatarCustomizer } from '../../hooks/use-avatar-customizer';
import AvatarControls from './avatar-controls';

const CATEGORY_ICONS = { Brush, Eye, Glasses, Laugh, Palette, Scissors, Shirt, Smile, Wand };

const DESKTOP = '(min-width: 64rem)';

export default function AvatarEditor({ user, setUser }) {
  const navigate = useNavigate();
  const editor = useAvatarCustomizer(user, setUser);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [failedPreview, setFailedPreview] = useState(null);

  const [vertical, setVertical] = useState(() => window.matchMedia(DESKTOP).matches);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    const updateOrientation = () => setVertical(desktop.matches);
    desktop.addEventListener('change', updateOrientation);
    return () => desktop.removeEventListener('change', updateOrientation);
  }, []);

  function cancel() {
    if (editor.dirty) setConfirmCancel(true);
    else navigate('/');
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-4">
      <header className="mb-3">
        <h1 className="text-3xl font-bold tracking-tight">Dress Your Chef</h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Customize your chef and make it uniquely yours.
        </p>
      </header>

      <Card className="gap-0 py-0">
        <Tabs
          defaultValue="hair"
          orientation={vertical ? 'vertical' : 'horizontal'}
          className="grid min-w-0 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[10rem_minmax(0,4fr)_minmax(0,5fr)]"
        >
          <div className="order-2 min-w-0 px-3 pt-2 md:order-first md:col-span-2 lg:col-span-1 lg:border-r lg:border-border lg:p-3">
            <TabsList
              aria-label="Avatar categories"
              className="flex h-auto w-full justify-start overflow-x-auto rounded-lg border border-accent bg-background p-0 sm:grid sm:grid-cols-20 lg:flex lg:flex-col lg:items-stretch lg:overflow-hidden"
            >
              {AVATAR_CATEGORIES.map(({ key, label, icon }) => {
                const Icon = CATEGORY_ICONS[icon];
                return (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="min-h-10 shrink-0 cursor-pointer gap-2 rounded-none px-3 text-foreground delay-0 duration-150 focus-visible:z-10 focus-visible:ring-inset motion-reduce:transition-none data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-none sm:col-span-4 sm:nth-[n+6]:col-span-5 lg:justify-start"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          <section aria-labelledby="avatar-preview-title" className="order-1 min-w-0 p-3 md:order-none md:border-r md:border-border">
            <div className="flex flex-col items-center gap-2 md:sticky md:top-24">
              <h2 id="avatar-preview-title" className="self-start text-lg font-bold">Live preview</h2>
              {failedPreview === editor.avatarUrl ? (
                <div role="img" aria-label="Your chef avatar is unavailable" className="flex aspect-square w-full max-w-56 flex-col items-center justify-center gap-2 rounded-full text-muted-foreground md:max-w-64">
                  <UserRound className="size-12" aria-hidden="true" />
                  <span className="text-sm">Preview unavailable</span>
                </div>
              ) : (
                <img
                  src={editor.avatarUrl}
                  width={320}
                  height={320}
                  alt="Your chef avatar"
                  className="aspect-square w-full max-w-56 rounded-full object-contain md:max-w-64"
                  onLoad={() => setFailedPreview(null)}
                  onError={() => setFailedPreview(editor.avatarUrl)}
                />
              )}
              <div className="flex flex-wrap justify-center gap-2">
                <Button type="button" variant="outline" className="min-h-11" onClick={editor.randomize} disabled={editor.saving}>
                  <Shuffle data-icon="inline-start" />
                  Randomize
                </Button>
                <Button type="button" variant="ghost" className="min-h-11" onClick={editor.reset} disabled={!editor.dirty || editor.saving}>
                  <RotateCcw data-icon="inline-start" />
                  Reset
                </Button>
              </div>
            </div>
          </section>

          <div className="order-3 min-w-0 p-3 md:order-none">
            {AVATAR_CATEGORIES.map((category) => (
              <TabsContent key={category.key} value={category.key} className="mt-0">
                <AvatarControls
                  category={category}
                  options={editor.options}
                  source={user.avatar}
                  onChange={editor.update}
                  disabled={editor.saving}
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>

        <CardFooter className="flex-col items-stretch justify-between gap-2 border-t border-border p-3 sm:flex-row sm:items-center sm:px-4">
          <div className="text-sm">
            {editor.error ? (
              <p role="alert" className="text-destructive">{editor.error}</p>
            ) : (
              <p role="status" className="text-muted-foreground">
                {editor.saving ? 'Saving your avatar…' : editor.dirty ? 'Unsaved changes' : user.avatar ? 'Look saved' : 'Ready to save'}
              </p>
            )}
          </div>
          <div className="flex gap-2 sm:shrink-0">
            <Button type="button" variant="outline" className="min-h-11" onClick={cancel} disabled={editor.saving}>
              Cancel
            </Button>
            <Button
              type="button"
              className="min-h-11 flex-1"
              onClick={editor.save}
              disabled={editor.saving || (!editor.dirty && Boolean(user.avatar))}
              aria-busy={editor.saving}
            >
              {editor.saving ? <Spinner data-icon="inline-start" /> : <Check data-icon="inline-start" />}
              {editor.saving ? 'Saving…' : 'Serve the Look'}
            </Button>
          </div>
        </CardFooter>
      </Card>

      <Dialog open={confirmCancel} onOpenChange={setConfirmCancel}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Discard unsaved changes?</DialogTitle>
            <DialogDescription>Your saved chef avatar will still be on your profile.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Keep editing</Button></DialogClose>
            <Button variant="destructive" onClick={() => navigate('/')}>Discard changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
