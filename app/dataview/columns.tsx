"use client";
import { ColumnDef } from "@tanstack/react-table";
export type DisplayPerson = {
  surname: string;
  givenNames: string;
  age: number;
  constituency: string;
};
export const columns: ColumnDef<DisplayPerson>[] = [
  {
    accessorKey: "surname",
    header: "Surname",
  },
  {
    accessorKey: "givenNames",
    header: "Given Names",
  },
  {
    accessorKey: "age",
    header: "Age",
  },
  {
    accessorKey: "constituency",
    header: "Constituency",
  },
];
