/** Persist an explicit newsletter signup; never simulate a successful save. */
export async function subscribeToNewsletter(email: string, request: typeof fetch = fetch): Promise<void> {
  const response = await request('/api/newsletter/subscribe', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email.trim() }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success !== true) {
    throw new Error('Subscription could not be saved. Please try again.');
  }
}
