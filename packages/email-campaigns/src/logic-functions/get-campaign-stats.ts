import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_CAMPAIGN_STATS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type GetCampaignStatsPayload = {
  campaignId?: string;
};

const handler = async (event: RoutePayload<GetCampaignStatsPayload>) => {
  const body = event.body ?? {};
  const { campaignId } = body;
  const client = new CoreApiClient();

  // Handle connected emails mode
  if ((body as Record<string, unknown>).connectedEmailsMode === true) {
    const result = await client.query({
      connectedEmails: {
        __args: { first: 100 },
        edges: {
          node: {
            id: true,
            accountName: true,
            emailAddress: true,
            smtpHost: true,
            smtpPort: true,
            smtpUser: true,
            smtpPass: true,
            imapHost: true,
            imapPort: true,
            provider: true,
            isActive: true,
          },
        },
      },
    });
    const accounts = (result?.connectedEmails?.edges ?? []).map(
      (e: { node: Record<string, unknown> }) => e.node,
    );
    return { accounts };
  }

  if (campaignId) {
    const campaignResult = await client.query({
      emailCampaign: {
        __args: { filter: { id: { eq: campaignId } } },
        id: true,
        name: true,
        subject: true,
        status: true,
        recipientCount: true,
        sentCount: true,
        failedCount: true,
        sentAt: true,
        createdAt: true,
      },
    });

    const campaign = campaignResult?.emailCampaign;

    if (!campaign) {
      throw new Error(`Campaign ${campaignId} not found.`);
    }

    const logsResult = await client.query({
      campaignLogs: {
        __args: {
          first: 500,
          filter: { emailCampaignId: { eq: campaignId } },
        },
        edges: {
          node: {
            id: true,
            recipientEmail: true,
            recipientName: true,
            status: true,
            sentAt: true,
            error: true,
          },
        },
      },
    });

    const logs = (logsResult?.campaignLogs?.edges ?? []).map(
      (e: { node: Record<string, unknown> }) => e.node,
    );

    return { campaign, logs };
  }

  // Fetch all campaigns
  const result = await client.query({
    emailCampaigns: {
      __args: { first: 100 },
      edges: {
        node: {
          id: true,
          name: true,
          subject: true,
          status: true,
          recipientCount: true,
          sentCount: true,
          failedCount: true,
          sentAt: true,
          createdAt: true,
        },
      },
    },
  });

  const campaigns = (result?.emailCampaigns?.edges ?? []).map(
    (e: { node: Record<string, unknown> }) => e.node,
  );

  return { campaigns };
};

export default defineLogicFunction({
  universalIdentifier: GET_CAMPAIGN_STATS_LF_IDENTIFIER,
  name: 'get-campaign-stats',
  description:
    'Returns campaign statistics. If campaignId provided, returns that campaign with its logs. Otherwise returns all campaigns.',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/get-campaign-stats',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
