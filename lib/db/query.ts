import { queryPersons } from "@/services/personService";
import { PersonQuery } from "../types";

async function getRetirees() {
  const query: PersonQuery = {
    occupation: "Retired",
  };
  const results = await queryPersons(query);
  console.log(results);
}
export default async function queryDbPersons() {
  await getRetirees();
}
