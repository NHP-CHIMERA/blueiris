import { redirect } from "next/navigation";
import { auth } from "@/lib/server/auth";
import { columns, DisplayPerson } from "./columns";
import { DataTable } from "./data-table";

type SearchQuery =
  | { column: "givenNames"; value: string }
  | { column: "surname"; value: string }
  | { column: "age"; value: number }
  | { column: "constituency"; value: string };
function buildWhere(queries: SearchQuery[]) {
  return queries.reduce((where, query) => {
    return {
      ...where,
      [query.column]: query.value,
    };
  }, {});
}
async function getPersonQuery(
  userQueries: SearchQuery[] | null
): Promise<DisplayPerson[] | null> {
  let persons: DisplayPerson[] | null = null;
  if (userQueries) {
    const result = await prisma?.person.findMany({
      select: {
        surname: true,
        givenNames: true,
        age: true,
        constituency: true,
      },
      where: buildWhere(userQueries),
    });
    persons = result as DisplayPerson[];
  } else {
    const result = await prisma?.person.findMany({
      select: {
        surname: true,
        givenNames: true,
        age: true,
        constituency: true,
      },
    });
    persons = result as DisplayPerson[];
  }

  if (!persons) {
    return null;
  }

  return persons;
}

export default async function DataDisplay() {
  const session = await auth();
  if (!session) {
    // Server-side redirect if no session
    redirect("/login");
  }
  const qdata = (await getPersonQuery(null)) ?? [];

  return (
    <div className="bg-green-950 min-h-screen flex flex-col">
      {/* Header */}
      <div
        id="dataview-header"
        className="sticky top-0 z-50 bg-amber-950 shadow w-full rounded-b-xl height"
      >
        <h1 className=" text-white text-2xl flex items-center justify-center">
          Welcome, {session.user?.email} This is the Header
        </h1>
      </div>
      <div
        id="dataview-search-bar"
        className=" bg-gray-500 shadow w-full rounded-xl h-1/4 mt-6"
      >
        {/* Search Bar */}
        <h1 className="text-white text-2xl flex items-center justify-center">
          Search Bar is here
        </h1>
      </div>

      {/* Data Table (flex-grow to fill remaining space) */}
      <div
        className="flex-1 overflow-auto  bg-gray-400 shadow w-full rounded-xl mt-6"
        id="dataview-query-results-table"
      >
        <DataTable columns={columns} data={qdata}></DataTable>
      </div>
      <div
        className=" bg-black shadow w-full rounded-t-xl h-auto mt-6"
        id="dataview-footer"
      >
        {/* Footer pinned to bottom */}
        <h1 className="text-white text-2xl flex items-center justify-center ">
          Site Footer is here
        </h1>
      </div>
    </div>
  );
}
