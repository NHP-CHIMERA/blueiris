import { prisma } from "@/lib/db/prisma";
import { personInputSchema, personQuerySchema } from "@/lib/schema";
import { PersonOrderByInput, PersonQuery, PersonWhereInput } from "@/lib/types";

export async function addPerson(data: {
  surname: string;
  givenNames: string;
  sex: string;
  address: string;
  age: number;
  occupation: string;
  regNo: number;
  constituency: string;
  pollingDivision: string;
}) {
  return await prisma.person.create({ data });
}
export async function updateOrCreatePerson(data: unknown) {
  const personUpsert = personInputSchema.parse(data);
  await prisma.person.upsert({
    where: { regNo: personUpsert.regNo },
    update: {},
    create: personUpsert,
  });
}

function buildWhereClause(query: PersonQuery): PersonWhereInput {
  const where: PersonWhereInput = {};
  // Exact matches
  if (query.sex) where.sex = query.sex;
  if (query.regNo) where.regNo = query.regNo;
  if (query.constituency) where.constituency = query.constituency;
  if (query.pollingDivision) where.pollingDivision = query.pollingDivision;

  // For fields that support both exact and contains: prioritize contains
  if (query.surnameContains) {
    where.surname = { contains: query.surnameContains, mode: "insensitive" };
  } else if (query.surname) {
    where.surname = query.surname;
  }

  if (query.givenNamesContains) {
    where.givenNames = {
      contains: query.givenNamesContains,
      mode: "insensitive",
    };
  } else if (query.givenNames) {
    where.givenNames = query.givenNames;
  }

  if (query.addressContains) {
    where.address = { contains: query.addressContains, mode: "insensitive" };
  } else if (query.address) {
    where.address = query.address;
  }

  if (query.occupationContains) {
    where.occupation = {
      contains: query.occupationContains,
      mode: "insensitive",
    };
  } else if (query.occupation) {
    where.occupation = query.occupation;
  }

  // Age: handle both exact and range
  if (query.ageMin !== undefined || query.ageMax !== undefined) {
    where.age = {};
    if (query.ageMin !== undefined) where.age.gte = query.ageMin;
    if (query.ageMax !== undefined) where.age.lte = query.ageMax;
  } else if (query.age !== undefined) {
    where.age = query.age;
  }

  // Age range
  if (query.ageMin !== undefined || query.ageMax !== undefined) {
    where.age = {};
    if (query.ageMin !== undefined) where.age.gte = query.ageMin;
    if (query.ageMax !== undefined) where.age.lte = query.ageMax;
  }

  // Composite operators (recursive)
  if (query.AND) {
    where.AND = query.AND.map(buildWhereClause);
  }
  if (query.OR) {
    where.OR = query.OR.map(buildWhereClause);
  }
  if (query.NOT) {
    where.NOT = buildWhereClause(query.NOT);
  }

  return where;
}

export async function queryPersons(queryData: unknown) {
  const query = personQuerySchema.parse(queryData);

  // Build where clause
  const where = buildWhereClause(query);

  const orderBy: PersonOrderByInput | undefined = query.orderBy
    ? { [query.orderBy]: query.orderDirection }
    : undefined;
  const userFields = Object.keys(prisma.person.fields).filter(
    (f) => f !== "id"
  );
  const select = Object.fromEntries(userFields.map((f) => [f, true]));
  // Execute both queries in parallel
  const [persons, total] = await Promise.all([
    prisma.person.findMany({
      where,
      orderBy,
      skip: query.skip,
      take: query.take,
      select,
    }),
    prisma.person.count({ where }),
  ]);

  return {
    data: persons,
    total,
    skip: query.skip || 0,
    take: query.take,
  };
}
