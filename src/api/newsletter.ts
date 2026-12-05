import { post } from './client';

export const subscribeNewsletter = (email: string) =>
  post<{ status: 'pending_confirmation' }>('/newsletter', { email });
