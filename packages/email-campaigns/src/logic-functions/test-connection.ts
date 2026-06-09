import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';

import { TEST_CONNECTION_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type TestConnectionPayload = {
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpPass: string;
};

const EMAIL_SENDER_BASE = 'http://172.17.0.1:3002';

const handler = async (event: RoutePayload<TestConnectionPayload>) => {
  const { smtpHost, smtpPort, smtpUser, smtpPass } = event.body ?? {};

  if (!smtpUser || !smtpPass) {
    return { success: false, error: 'SMTP username and password are required' };
  }

  try {
    // Try /test endpoint first (if port 3002 supports it)
    const testRes = await fetch(`${EMAIL_SENDER_BASE}/test`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ smtpHost, smtpPort, smtpUser, smtpPass }),
    });

    if (testRes.ok) {
      const json = (await testRes.json()) as { success: boolean; error?: string };
      return json;
    }

    // Fallback: check if the service is reachable at all
    const healthRes = await fetch(`${EMAIL_SENDER_BASE}/health`, { method: 'GET' });
    if (healthRes.ok) {
      return {
        success: true,
        message: 'Email service reachable. Credentials will be validated on first send.',
      };
    }

    return { success: false, error: 'Email sender service not reachable' };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Connection test failed',
    };
  }
};

export default defineLogicFunction({
  universalIdentifier: TEST_CONNECTION_LF_IDENTIFIER,
  name: 'test-connection',
  description: 'Tests SMTP connectivity for a connected email account.',
  timeoutSeconds: 15,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/test-connection',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
