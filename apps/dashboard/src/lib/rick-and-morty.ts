import { notFound } from "next/navigation";

export const RICK_AND_MORTY_CHARACTER_API =
  "https://rickandmortyapi.com/api/character";

export type CharacterOrigin = {
  name: string;
  url: string;
};

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: CharacterOrigin;
  location: CharacterOrigin;
  image: string;
  episode: string[];
  url: string;
  created: string;
};

export type CharacterListInfo = {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
};

export type CharacterListResponse = {
  info: CharacterListInfo;
  results: Character[];
};

const MAX_FETCH_ATTEMPTS = 5;
const MAX_RETRY_AFTER_MS = 30_000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Parse Retry-After as seconds or HTTP-date; cap delay to avoid hanging the request. */
function retryAfterMs(header: string | null): number | null {
  if (!header) return null;
  const asInt = Number.parseInt(header, 10);
  if (Number.isFinite(asInt) && asInt >= 0) {
    return Math.min(asInt * 1000, MAX_RETRY_AFTER_MS);
  }
  const when = Date.parse(header);
  if (Number.isFinite(when)) {
    const delta = when - Date.now();
    return delta > 0 ? Math.min(delta, MAX_RETRY_AFTER_MS) : null;
  }
  return null;
}

export async function getCharactersPage(
  page: number
): Promise<CharacterListResponse> {
  const url =
    page <= 1
      ? RICK_AND_MORTY_CHARACTER_API
      : `${RICK_AND_MORTY_CHARACTER_API}?page=${page}`;

  for (let attempt = 0; attempt < MAX_FETCH_ATTEMPTS; attempt++) {
    const res = await fetch(url, { next: { revalidate: 3600 } });

    if (res.status === 404) {
      notFound();
    }

    if (res.ok) {
      return res.json() as Promise<CharacterListResponse>;
    }

    const retryable = res.status === 429 || res.status === 503;
    if (retryable && attempt < MAX_FETCH_ATTEMPTS - 1) {
      const fromHeader = retryAfterMs(res.headers.get("retry-after"));
      const expBackoff = Math.min(
        1000 * 2 ** attempt + Math.random() * 400,
        10_000
      );
      await sleep(fromHeader ?? expBackoff);
      continue;
    }

    throw new Error(`Rick and Morty API error: ${res.status}`);
  }

  throw new Error("Rick and Morty API error: unexpected end of retries");
}
