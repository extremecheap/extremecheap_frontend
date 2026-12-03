import type { ApiErrorBody } from '@/types/api';

const BASE = `${import.meta.env.VITE_API_URL ?? ''}/api/v1`;

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

type QueryValue = string | number | boolean | string[] | null | undefined;
type Query = Record<string, QueryValue>;

function buildUrl(path: string, query?: Query) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value === undefined || value === null || value === '') continue;
    params.set(key, Array.isArray(value) ? value.join(',') : String(value));
  }
  const qs = params.toString();
  return `${BASE}${path}${qs ? `?${qs}` : ''}`;
}

interface RequestOptions {
  query?: Query;
  signal?: AbortSignal;
}

/** GET helper. POST/PATCH/DELETE helpers arrive with the cart. */
export async function api<T>(
  path: string,
  { query, signal }: RequestOptions = {}
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(buildUrl(path, query), {
      headers: { Accept: 'application/json' },
      credentials: 'include', // for the cookie-based session later
      signal,
    });
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') throw e;
    throw new ApiError(
      0,
      'NETWORK_ERROR',
      'Could not reach the server. Check your connection.'
    );
  }

  if (!res.ok) {
    let body: Partial<ApiErrorBody> | null = null;
    try {
      body = await res.json();
    } catch {
      /* response had no JSON body */
    }
    throw new ApiError(
      res.status,
      body?.error?.code ?? 'UNKNOWN_ERROR',
      body?.error?.message ?? res.statusText,
      body?.error?.details
    );
  }

  return res.json() as Promise<T>;
}

export const isNotFound = (error: unknown) =>
  error instanceof ApiError && error.status === 404;
