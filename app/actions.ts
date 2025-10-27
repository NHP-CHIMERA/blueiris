"use server";

import { queryPersons } from "@/services/personService";

export async function searchConstituency(constituency: string) {
  return await queryPersons({ constituency, take: 50 });
}
