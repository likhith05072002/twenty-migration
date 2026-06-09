import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_RECIPIENTS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type GetRecipientsPayload = {
  source: 'people' | 'companies';
};

const handler = async (event: RoutePayload<GetRecipientsPayload>) => {
  const { source = 'people' } = event.body ?? {};
  const client = new CoreApiClient();
  const recipients: Record<string, string>[] = [];

  if (source === 'people') {
    const result = await client.query({
      people: {
        __args: { first: 500 },
        edges: {
          node: {
            id: true,
            name: { firstName: true, lastName: true },
            emails: { primaryEmail: true },
            phones: { primaryPhoneNumber: true },
            city: true,
            jobTitle: true,
          },
        },
      },
    });

    for (const edge of (result?.people?.edges ?? []) as Array<{ node: Record<string, unknown> }>) {
      const node = edge.node;
      const emails = node.emails as Record<string, string> | undefined;
      const email = emails?.primaryEmail ?? '';
      if (!email || email === 'null') continue;
      const name = node.name as Record<string, string> | undefined;
      const phones = node.phones as Record<string, string> | undefined;
      recipients.push({
        email,
        firstName: String(name?.firstName ?? ''),
        lastName: String(name?.lastName ?? ''),
        companyName: '',
        name: '',
        phone: String(phones?.primaryPhoneNumber ?? ''),
        city: String(node.city ?? ''),
        jobTitle: String(node.jobTitle ?? ''),
      });
    }
  } else {
    // Query only basic fields first — always works
    const basic = await client.query({
      companies: {
        __args: { first: 500 },
        edges: {
          node: {
            id: true,
            name: true,
            companyEmail: true,
            industry: true,
            employees: true,
            domainName: { primaryLinkUrl: true },
            address: { addressCity: true, addressState: true },
          },
        },
      },
    });

    // Query custom fields separately so a failure there doesn't break the list
    let customMap: Record<string, Record<string, string>> = {};
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const customResult = await (client.query as any)({
        companies: {
          __args: { first: 500 },
          edges: { node: { id: true, coldEmailMessage: true, linkedinMessage: true } },
        },
      });
      for (const edge of (customResult?.companies?.edges ?? []) as Array<{ node: Record<string, unknown> }>) {
        const n = edge.node;
        const id = String(n.id ?? '');
        customMap[id] = {
          coldEmailMessage: String(n.coldEmailMessage ?? ''),
          linkedinMessage: String(n.linkedinMessage ?? ''),
        };
      }
    } catch { /* custom fields not available, skip */ }

    for (const edge of (basic?.companies?.edges ?? []) as Array<{ node: Record<string, unknown> }>) {
      const node = edge.node;
      const email = String(node.companyEmail ?? '');
      if (!email || email === 'null') continue;
      const id = String(node.id ?? '');
      const domain = node.domainName as Record<string, string> | undefined;
      const address = node.address as Record<string, string> | undefined;
      const custom = customMap[id] ?? {};

      recipients.push({
        email,
        firstName: '',
        lastName: '',
        name: String(node.name ?? ''),
        companyName: String(node.name ?? ''),
        industry: String(node.industry ?? ''),
        employees: String(node.employees ?? ''),
        website: String(domain?.primaryLinkUrl ?? ''),
        address: [address?.addressCity, address?.addressState].filter(Boolean).join(', '),
        coldEmailMessage: custom.coldEmailMessage ?? '',
        linkedinMessage: custom.linkedinMessage ?? '',
      });
    }
  }

  return { recipients, count: recipients.length };
};

export default defineLogicFunction({
  universalIdentifier: GET_RECIPIENTS_LF_IDENTIFIER,
  name: 'get-recipients',
  description: 'Fetches recipients from People or Companies with all CRM fields.',
  timeoutSeconds: 60,
  handler,
  httpRouteTriggerSettings: {
    path: '/email-campaigns/get-recipients',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
