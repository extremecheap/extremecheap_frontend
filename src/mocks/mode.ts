import { HttpResponse } from 'msw/http';
import { delay } from 'msw/utils/delay';

export type MockMode = 'ok' | 'slow' | 'error' | 'empty';

export function getMockMode(): MockMode {
  try {
    const mode = localStorage.getItem('mock:mode');
    if (mode === 'slow' || mode === 'error' || mode === 'empty') return mode;
  } catch {
    /* storage unavailable */
  }
  return 'ok';
}

/** Adds fake latency, and returns a 500 response when mode is "error". */
export async function gate(): Promise<Response | null> {
  const mode = getMockMode();
  await delay(mode === 'slow' ? 3000 : 250);
  if (mode === 'error') {
    return HttpResponse.json(
      {
        error: {
          code: 'SERVER_ERROR',
          message: 'Something went wrong on our side. Please try again.',
        },
      },
      { status: 500 }
    );
  }
  return null;
}

export function maybeEmpty<T>(items: T[]): T[] {
  return getMockMode() === 'empty' ? [] : items;
}

export function apiError(status: number, code: string, message: string) {
  return HttpResponse.json({ error: { code, message } }, { status });
}
