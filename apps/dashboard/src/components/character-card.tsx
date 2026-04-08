import Image from "next/image";
import type { Character } from "@/lib/rick-and-morty";

type Props = {
  character: Character;
};

export function CharacterCard({ character }: Props) {
  return (
    <article className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover"
          sizes="112px"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="truncate font-semibold text-zinc-900 dark:text-zinc-50">
          {character.name}
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <span className="font-medium text-zinc-800 dark:text-zinc-300">
            {character.status}
          </span>
          {" · "}
          {character.species}
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-500">
          {character.gender}
        </p>
        <p className="line-clamp-2 text-xs text-zinc-500 dark:text-zinc-500">
          {character.location.name}
        </p>
      </div>
    </article>
  );
}
