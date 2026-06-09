import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_SEND_LOGS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type GetSendLogsPayload = {
  senderEmail?: string;
  limit?: number;
};

type LogRecord = {
  id: string;
  recipientEmail: string;
  recipientName: string;
  senderEmail: string;
  subject: string;
  campaignName: string;
  status: string;
  sentAt: string;
  error: string;
};

const handler = async (event: RoutePayload<GetSendLogsPayload>) => {
  const { senderEmail, limit = 500 } = event.body ?? {};
  const client = new CoreApiClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await (client.query as any)({
    campaignLogs: {
      __args: { first: limit, orderBy: { sentAt: 'DescNullsLast' } },
      edges: {
        node: {
          id: true,
          recipientEmail: true,
          recipientName: true,
          senderEmail: true,
          subject: true,
          campaignName: true,
          status: true,
          sentAt: true,
          error: true,
        },
      },
    },
  });

  let logs: LogRecord[] = ((result?.campaignLogs?.edges ?? []) as Array<{ node: LogRecord }>)
    .map((e) => e.node);

  if (senderEmail) {
    logs = logs.filter((l) => l.senderEmail === senderEmail);
  }

  // Aggregate by sender account
  const summaryMap = new Map<string, { senderEmail: string; total: number; sent: number; failed: number }>();
  for (const log of logs) {
    const key = log.senderEmail || 'unknown';
    if (!summaryMap.has(key)) {
      summaryMap.set(key, { senderEmail: key, total: 0, sent: 0, failed: 0 });
    }
    const s = summaryMap.get(key)!;
    s.total++;
    if (log.status === 'SENT') s.sent++;
    else if (log.status === 'FAILED') s.failed++;
  }

  return {
    logs,
    summary: Array.from(summaryMap.values()),
    total: logs.length,
  };
};

export default defineLogicFunction({
  universalIdentifier: GET_SEND_LOGS_LF_IDENTIFIER,
  name: 'get-send-logs',
  description: 'Fetches campaign send logs with optional sender filter and per-account summary',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/get-send-logs',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
