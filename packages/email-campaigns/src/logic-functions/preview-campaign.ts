import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';

import { PREVIEW_CAMPAIGN_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type PreviewCampaignPayload = {
  htmlTemplate: string;
  sampleData?: {
    firstName?: string;
    lastName?: string;
    companyName?: string;
    email?: string;
  };
};

const DEFAULT_SAMPLE_DATA = {
  firstName: 'Jane',
  lastName: 'Doe',
  companyName: 'Acme Corp',
  email: 'jane.doe@acme.com',
};

const handler = async (event: RoutePayload<PreviewCampaignPayload>) => {
  const { htmlTemplate, sampleData } = event.body ?? {};

  if (!htmlTemplate) {
    throw new Error('htmlTemplate is required.');
  }

  const data = { ...DEFAULT_SAMPLE_DATA, ...(sampleData ?? {}) };

  const html = htmlTemplate
    .replace(/\{\{firstName\}\}/g, data.firstName ?? '')
    .replace(/\{\{lastName\}\}/g, data.lastName ?? '')
    .replace(/\{\{companyName\}\}/g, data.companyName ?? '')
    .replace(/\{\{email\}\}/g, data.email ?? '');

  return { html };
};

export default defineLogicFunction({
  universalIdentifier: PREVIEW_CAMPAIGN_LF_IDENTIFIER,
  name: 'preview-campaign',
  description:
    'Replaces template variables with sample data and returns the rendered HTML for preview.',
  timeoutSeconds: 10,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/preview-campaign',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
