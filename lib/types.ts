export type User = {
  id: number;
  email: string;
  password: string;
};

export type Person = {
  surname?: string;
  givenNames?: string;
  sex?: string;
  address?: string;
  age?: number;
  occupation?: string;
  regNo?: number;
  constituency?: string;
  pollingDivision?: string;
};

export type UserInputDTO = {
  email: string;
  name: string;
  password: string;
};
export type PersonWhereInput = {
  surname?: string | { contains: string; mode: "insensitive" };
  givenNames?: string | { contains: string; mode: "insensitive" };
  sex?: string;
  address?: string | { contains: string; mode: "insensitive" };
  age?: number | { gte?: number; lte?: number };
  occupation?: string | { contains: string; mode: "insensitive" };
  regNo?: number;
  constituency?: string;
  pollingDivision?: string;
  AND?: PersonWhereInput[];
  OR?: PersonWhereInput[];
  NOT?: PersonWhereInput;
};

type SortableFields =
  | "surname"
  | "givenNames"
  | "age"
  | "regNo"
  | "constituency";
export type PersonOrderByInput = {
  [K in SortableFields]?: "asc" | "desc";
};

export type PersonQuery = {
  // base filters
  surname?: string;
  givenNames?: string;
  sex?: string;
  address?: string;
  age?: number;
  occupation?: string;
  regNo?: number;
  constituency?: string;
  pollingDivision?: string;

  // Contains filters
  surnameContains?: string;
  givenNamesContains?: string;
  addressContains?: string;
  occupationContains?: string;

  // Range filters
  ageMin?: number;
  ageMax?: number;

  // Composite operators (recursive)
  AND?: PersonQuery[];
  OR?: PersonQuery[];
  NOT?: PersonQuery;

  // Pagination
  skip?: number;
  take?: number;

  // Sorting
  orderBy?: "surname" | "givenNames" | "age" | "regNo" | "constituency";
  orderDirection?: "asc" | "desc";
};
