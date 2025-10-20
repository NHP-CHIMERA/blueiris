import { prisma } from "@/lib/db/prisma";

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
  return prisma.person.create({ data });
}

export async function addMultiplePersons(
  data: {
    surname: string;
    givenNames: string;
    sex: string;
    address: string;
    age: number;
    occupation: string;
    regNo: number;
    constituency: string;
    pollingDivision: string;
  }[]
) {
  return prisma.person.createMany({ data });
}

export async function getPersonByQuery(query: unknown) {}
