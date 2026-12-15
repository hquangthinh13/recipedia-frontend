import { useId } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AVATAR_COLOR_NAMES, AVATAR_PALETTES } from '../../constants/avatar-options';
import { createAvatarThumbnailUrl } from '../../utils/avatar-configuration';

function ColorPicker({ paletteKey, selected, onSelect }) {
  const name = useId();
  const { label, values } = AVATAR_PALETTES[paletteKey];

  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 text-sm font-semibold">{label}</legend>
      <div className="grid max-w-96 grid-cols-6 gap-1.5 sm:grid-cols-8">
        {values.map((color) => {
          const active = selected === color;
          const colorName = AVATAR_COLOR_NAMES[color];
          return (
            <label key={color} className="relative grid min-h-9 min-w-0 cursor-pointer place-items-center">
              <input
                className="peer sr-only"
                type="radio"
                name={name}
                checked={active}
                onChange={() => onSelect(color)}
                aria-label={colorName}
              />
              <span
                title={colorName}
                style={{ backgroundColor: '#' + color }}
                className={cn(
                  'grid size-8 place-items-center rounded-full border border-border shadow-xs transition-shadow motion-reduce:transition-none',
                  'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2',
                  'peer-disabled:opacity-50',
                  active && 'ring-2 ring-primary ring-offset-2 ring-offset-card',
                )}
              >
                {active && (
                  <span className="grid size-5 place-items-center rounded-full bg-background text-foreground">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function AvatarControls({ category, options, source, onChange, disabled }) {
  const optionName = useId();

  return (
    <fieldset disabled={disabled} className="flex min-w-0 flex-col gap-3">
      <legend className="mb-2 text-xl font-bold tracking-tight">{category.heading}</legend>
      {category.options && (
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {category.options.map(({ id, label }) => {
            const active = options[category.key] === id;
            return (
              <label key={id} className="relative flex min-w-0 cursor-pointer">
                <input
                  type="radio"
                  name={optionName}
                  className="peer sr-only"
                  checked={active}
                  onChange={() => onChange(category.key, id)}
                  aria-label={label}
                />
                <span className={cn(
                  'relative flex w-full min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl border border-border bg-card p-1.5 transition-colors hover:border-primary motion-reduce:transition-none',
                  'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-disabled:opacity-50',
                  active && 'border-primary ring-2 ring-primary/25',
                )}>
                  <img
                    className="aspect-square w-full max-w-14 object-contain"
                    src={createAvatarThumbnailUrl({ ...options, [category.key]: id }, source)}
                    alt=""
                    decoding="async"
                  />
                  <span className="grid min-h-4 place-items-center text-center text-xs font-medium wrap-anywhere">
                    {label}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      )}
      {category.colors.map((key) => (
        <ColorPicker
          key={key}
          paletteKey={key}
          selected={options[key]}
          onSelect={(value) => onChange(key, value)}
        />
      ))}
    </fieldset>
  );
}
