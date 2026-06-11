const getEnv = (key: string): string | undefined => {
  if (typeof process === 'undefined') return undefined;
  return process.env?.[key];
};

type ErrorResponse = {
  messages?: string[];
  message?: string;
  error?: string;
  statusCode?: number;
};

function extractErrorMessage(text: string, status: number): string {
  try {
    const json = JSON.parse(text) as ErrorResponse;
    if (json.messages?.length) return json.messages[0];
    return json.message ?? json.error ?? `Server error (${status})`;
  } catch {
    return text || `Server error (${status})`;
  }
}

export async function callAppRoute(
  path: string,
  body: Record<string, unknown>,
): Promise<unknown> {
  const apiUrl = getEnv('TWENTY_API_URL') ?? '';
  const token = getEnv('TWENTY_APP_ACCESS_TOKEN');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${apiUrl}/s${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    credentials: 'include',
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(extractErrorMessage(text, res.status));
  }

  const text = await res.text();
  if (!text) return {};
  return JSON.parse(text);
}

// Direct GraphQL query — bypasses app routes, uses browser session auth
export async function queryGraphQL(gqlQuery: string): Promise<unknown> {
  const apiUrl = getEnv('TWENTY_API_URL') ?? '';
  const token = getEnv('TWENTY_APP_ACCESS_TOKEN');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${apiUrl}/graphql`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query: gqlQuery }),
    credentials: 'include',
  });

  if (!res.ok) {
    throw new Error(`GraphQL error: ${res.status}`);
  }

  const data = (await res.json()) as { data?: unknown; errors?: Array<{ message: string }> };
  if (data.errors?.length) {
    throw new Error(data.errors[0].message);
  }
  return data.data;
}
