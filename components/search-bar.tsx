"use client";
import { Input } from "@/components/ui/input";
import { Person } from "@/lib/types";
import { useState } from "react";
import { Button } from "./ui/button";
import { searchConstituency } from "@/app/actions";
export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");

  const [results, setResults] = useState<Person[]>([]);

  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (searchTerm.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);

    try {
      const data = await searchConstituency(searchTerm);
      setResults(data.data);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div>
      <div className="flex gap-2">
        {" "}
        {/* flex puts things in a row, gap-2 adds space between */}
        <div className="relative flex-grow">
          {" "}
          {/* flex-grow makes input take up remaining space */}
          <Input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="w-full py-3 pl-12 pr-4 rounded-full border border-gray-300"
            placeholder="Search constituency..."
          />
          <svg
            className="w-5 h-5 absolute left-4 top-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <Button onClick={handleSearch} disabled={isLoading}>
          {isLoading ? "Searching..." : "Search"}
        </Button>
      </div>

      {/* Results */}
      <div className="mt-4">
        {results.map((person) => (
          <div key={person.regNo} className="border p-4 mb-2 rounded">
            <p>
              <strong>
                {person.givenNames} {person.surname}
              </strong>
            </p>
            <p>{person.constituency}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
