import { z } from 'zod';
import { unitGroups } from '../constants/ingredient-units';

const measurement = z.enum(unitGroups.flatMap(({ options }) => options.map(({ value }) => value)));
const cookingTime = z.enum(['quick', 'medium', 'long', 'veryLong']);
const dishType = z.enum(['starter', 'main', 'side', 'dessert', 'drink']);

// Ingredient schema (matches IngredientSchema in Mongoose)
export const IngredientFormSchema = z.object({
  name: z.string().trim().min(1),
  amount: z.coerce.number().min(0),
  measurement,
});

// Recipe form schema
export const RecipeFormSchema = z.object({
  title: z.string().trim().min(5, { message: 'Title must be at least 5 characters.' }),

  // Cover image can be either a URL string or a File (from input type="file")
  coverImage: z.union([z.string().url(), z.instanceof(File)]),

  // Example enums for dropdowns — adjust to match your UI
  cookingTime,
  dishType,

  ingredients: z
    .array(IngredientFormSchema)
    .min(1, { message: 'At least one ingredient is required.' }),

  instructions: z.string().trim().min(5, { message: 'Please provide instructions.' }),

  remixNote: z.string().max(1000).optional().default(''),
});

// relaxed schema for editing recipes
export const EditRecipeFormSchema = z.object({
  title: z.string().trim().optional(),
  coverImage: z.union([z.string().url(), z.instanceof(File)]).optional(),
  cookingTime: cookingTime.optional(),
  dishType: dishType.optional(),
  ingredients: z
    .array(
      z.object({
        name: z.string().trim().optional(),
        amount: z.coerce.number().optional(),
        measurement: measurement.optional(),
      }),
    )
    .optional(),
  instructions: z.string().trim().optional(),
});
