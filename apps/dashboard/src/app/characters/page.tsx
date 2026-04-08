import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CharacterCard } from "@/components/character-card";
import { getCharactersPage } from "@/lib/rick-and-morty";

export const metadata: Metadata = {
  title: "Characters — Rick and Morty",
  description: "Browse characters from the Rick and Morty API.",
};

type Props = {
  searchParams: Promise<{ page?: string }>;
};

function parsePageParam(raw: string | undefined): number {
  if (raw === undefined || raw === "") {
    return 1;
  }
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n) || n < 1) {
    notFound();
  }
  return n;
}

export default async function CharactersPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);
  const { info, results } = await getCharactersPage(page);

  const hasPrev = info.prev != null && page > 1;
  const hasNext = info.next != null && page < info.pages;

  return (
    <div className="min-h-full flex flex-col bg-zinc-50 dark:bg-black">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Characters
          </h1>
          <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            Data from the{" "}
            <a
              href="https://rickandmortyapi.com/"
              className="font-medium text-zinc-900 underline underline-offset-4 hover:no-underline dark:text-zinc-50"
              target="_blank"
              rel="noopener noreferrer"
            >
              Rick and Morty API
            </a>
            . {info.count} characters total.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>

        <nav
          className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800"
          aria-label="Pagination"
        >
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Page{" "}
            <span className="font-medium text-zinc-900 dark:text-zinc-50">
              {page}
            </span>{" "}
            of{" "}
            <span className="font-medium text-zinc-900 dark:text-zinc-50">
              {info.pages}
            </span>
          </p>
          <div className="flex gap-3">
            {hasPrev ? (
              <Link
                href={page === 2 ? "/characters" : `/characters?page=${page - 1}`}
                className="inline-flex h-10 items-center justify-center rounded-full border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
              >
                Previous
              </Link>
            ) : (
              <span className="inline-flex h-10 cursor-not-allowed items-center justify-center rounded-full border border-transparent px-5 text-sm font-medium text-zinc-400 dark:text-zinc-600">
                Previous
              </span>
            )}
            {hasNext ? (
              <Link
                href={`/characters?page=${page + 1}`}
                className="inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Next
              </Link>
            ) : (
              <span className="inline-flex h-10 cursor-not-allowed items-center justify-center rounded-full border border-transparent px-5 text-sm font-medium text-zinc-400 dark:text-zinc-600">
                Next
              </span>
            )}
          </div>
        </nav>

        <p className="text-center">
          <Link
            href="/"
            className="text-sm font-medium text-zinc-600 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Back to home
          </Link>
        </p>
      </main>
    </div>
  );
}
