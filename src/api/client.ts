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
  body?: unknown;
  signal?: AbortSignal;
}

async function request<T>(
  method: 'GET' | 'POST',
  path: string,
  { query, body, signal }: RequestOptions = {}
): Promise<T> {
  const hasBody = body !== undefined;
  let res: Response;
  try {
    res = await fetch(buildUrl(path, query), {
      method,
      headers: {
        Accept: 'application/json',
        ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
      },
      body: hasBody ? JSON.stringify(body) : undefined,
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
    let errorBody: Partial<ApiErrorBody> | null = null;
    try {
      errorBody = await res.json();
    } catch {
      /* response had no JSON body */
    }
    throw new ApiError(
      res.status,
      errorBody?.error?.code ?? 'UNKNOWN_ERROR',
      errorBody?.error?.message ?? res.statusText,
      errorBody?.error?.details
    );
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = <T>(
  path: string,
  options: Omit<RequestOptions, 'body'> = {}
) => request<T>('GET', path, options);

export const post = <T>(
  path: string,
  body?: unknown,
  options: Omit<RequestOptions, 'body' | 'query'> = {}
) => request<T>('POST', path, { ...options, body });

export const isNotFound = (error: unknown) =>
  error instanceof ApiError && error.status === 404;
