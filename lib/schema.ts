import { z } from "zod";
import { hashPassword } from "./server/passwordHandler";
import { PersonQuery } from "./types";

export const userSchema = z.object({
  email: z.email(),
  name: z.string().min(1),
  password: z.string().min(8),
});

export type UserDTO = z.infer<typeof userSchema>;

export async function toUserCreateInput(data: unknown) {
  const validated = userSchema.parse(data);
  return { ...validated, password: await hashPassword(validated.password) };
}

export const userLoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export type UserLogin = z.infer<typeof userLoginSchema>;

export const personInputSchema = z.object({
  surname: z.string(),
  givenNames: z.string(),
  sex: z.string(),
  address: z.string(),
  age: z.number().min(18),
  occupation: z.string(),
  regNo: z.number(),
  constituency: z.string(),
  pollingDivision: z.string(),
});

export type PersonInput = z.infer<typeof personInputSchema>;

const baseFilterSchema = z.object({
  // exact match searches
  surname: z
    .string()
    .optional()
    .transform((t) => t?.toUpperCase().trim() ?? undefined),
  givenNames: z
    .string()
    .optional()
    .transform((t) => t?.toUpperCase().trim() ?? undefined),
  sex: z
    .string()
    .optional()
    .transform((t) => t?.toUpperCase().trim() ?? undefined),
  address: z
    .string()
    .optional()
    .transform((t) => t?.toUpperCase().trim() ?? undefined),
  age: z.number().int().optional(),
  occupation: z
    .string()
    .optional()
    .transform((t) => t?.toUpperCase().trim() ?? undefined),
  regNo: z.number().int().optional(),
  constituency: z
    .string()
    .optional()
    .transform((t) => t?.toUpperCase().trim() ?? undefined),
  pollingDivision: z
    .string()
    .optional()
    .transform((t) => t?.toUpperCase().trim() ?? undefined),

  // contains searches
  surnameContains: z.string().optional(),
  givenNamesContains: z.string().optional(),
  addressContains: z.string().optional(),
  occupationContains: z.string().optional(),

  // age ranges
  ageMin: z.number().int().optional(),
  ageMax: z.number().int().optional(),
});

export const personQuerySchema: z.ZodType<PersonQuery> = z.object({
  // Simple filters (top level defaults to AND)
  ...baseFilterSchema.shape,

  // Composite operators
  AND: z.array(z.lazy(() => personQuerySchema)).optional(),
  OR: z.array(z.lazy(() => personQuerySchema)).optional(),
  NOT: z.lazy(() => personQuerySchema).optional(),

  // Pagination
  skip: z.number().int().nonnegative().optional(),
  take: z.number().int().positive().optional(),

  // Sorting
  orderBy: z
    .enum(["surname", "givenNames", "age", "regNo", "constituency"])
    .optional(),
  orderDirection: z.enum(["asc", "desc"]).optional().default("asc"),
});
