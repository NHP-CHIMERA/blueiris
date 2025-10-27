import { queryPersons } from "@/services/personService";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const results = await queryPersons({
    constituency: body.constituency,
    take: 50, // limit to 50 results
  });

  return NextResponse.json(results);
}
