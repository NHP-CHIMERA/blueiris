import { hashPassword } from "@/lib/server/auth";
import { Prisma } from "@/app/generated/prisma";
import { prisma } from "@/lib/server/prisma";
import { users, persons } from "./data";

async function loadUsers(users: Prisma.UserCreateInput[]) {
  for (const user of users) {
    const hashedPassword = await hashPassword(user.password);
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        email: user.email,
        password: hashedPassword,
      },
    });
  }
}
async function loadPerson(persons: Prisma.PersonCreateInput[]) {
  for (const person of persons) {
    await prisma.person.upsert({
      where: { regNo: person.regNo },
      update: {},
      create: {
        surname: person.surname,
        givenNames: person.givenNames,
        sex: person.sex,
        address: person.address,
        age: person.age,
        occupation: person.occupation,
        regNo: person.regNo,
        constituency: person.constituency,
        pollingDivision: person.pollingDivision,
      },
    });
  }
}
async function main() {
  await loadUsers(users);
  await loadPerson(persons);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
