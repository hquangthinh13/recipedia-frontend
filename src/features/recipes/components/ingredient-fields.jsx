import { useFieldArray } from 'react-hook-form';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormControl, FormDescription, FormField, FormItem, FormLabel } from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { unitGroups } from '../constants/ingredient-units';

export default function IngredientFields({
  control,
  description,
  editing = false,
  loading = false,
}) {
  const { fields, append, remove } = useFieldArray({ name: 'ingredients', control });

  return (
    <FormField
      control={control}
      name="ingredients"
      render={() => (
        <FormItem>
          <FormLabel>
            Ingredients
            {!editing && (
              <>
                {' '}
                <span className="text-red-500">*</span>
              </>
            )}
          </FormLabel>

          <div className={editing ? 'flex flex-col gap-2' : undefined}>
            {fields.map((field, idx) => (
              <div key={field.id} className="flex gap-2">
                <FormField
                  control={control}
                  name={`ingredients.${idx}.amount`}
                  render={({ field }) => (
                    <FormItem className={editing ? 'w-1/6' : 'w-2/6'}>
                      <Input
                        type={editing ? 'number' : undefined}
                        step={editing ? 'any' : undefined}
                        placeholder="Amount"
                        {...field}
                      />
                    </FormItem>
                  )}
                />
                <FormField
                  control={control}
                  name={`ingredients.${idx}.measurement`}
                  render={({ field }) => (
                    <FormItem className="w-2/6">
                      <Select onValueChange={field.onChange} value={field.value ?? ''}>
                        <FormControl>
                          <SelectTrigger className="cursor-pointer h-9 border border-input bg-white">
                            <SelectValue placeholder="Units" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="max-h-60 overflow-y-auto">
                          {unitGroups.map((group) => (
                            <SelectGroup key={group.label}>
                              <SelectLabel>{group.label}</SelectLabel>
                              {group.options.map((opt) => (
                                <SelectItem
                                  key={opt.value}
                                  value={opt.value}
                                  className="cursor-pointer"
                                >
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                <FormField
                  control={control}
                  name={`ingredients.${idx}.name`}
                  render={({ field }) => (
                    <Input
                      className={editing ? 'w-3/6' : 'w-2/6'}
                      placeholder={editing ? 'Ingredient name here' : 'Ingredient'}
                      {...field}
                    />
                  )}
                />

                <Button
                  variant="outline"
                  size="icon"
                  className="cursor-pointer"
                  disabled={idx === 0}
                  onClick={() => remove(idx)}
                >
                  <Trash2 />
                </Button>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            disabled={editing && loading}
            className="cursor-pointer"
            onClick={() => append({ name: '', measurement: '', amount: '' })}
          >
            <Plus />
            Add Ingredient
          </Button>
          {description && <FormDescription>{description}</FormDescription>}
        </FormItem>
      )}
    />
  );
}
