import { Prisma } from "@/app/generated/prisma";
import { users } from "./data";
import personsMassData from "./persons.json";
import { updateOrCreateUser } from "@/services/userService";
import { updateOrCreatePerson } from "@/services/personService";

async function loadUsers(users: Prisma.UserCreateInput[]) {
  for (const user of users) {
    updateOrCreateUser(user);
  }
}
async function loadPerson(persons: Prisma.PersonCreateInput[]) {
  for (const person of persons) {
    updateOrCreatePerson(person);
  }
}

export default async function seedDb() {
  await loadUsers(users);
  await loadPerson(personsMassData);
}
