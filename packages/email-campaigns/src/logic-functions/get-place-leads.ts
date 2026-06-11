import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_PLACE_LEADS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type PlaceLead = {
  id: string;
  name: string;
  businessAddress: string;
  phone?: string;
  website?: string;
  searchQuery?: string;
  cityName?: string;
  categories?: string;
  status: string;
  opportunityScore: number;
  recommendedSolution?: string;
  replacesSaas?: string;
  companySummary?: string;
  pitch?: string;
  estimatedSavings?: string;
  aiAnalysis?: string;
  pushedToLeads: boolean;
  rating?: number;
  reviewCount?: number;
  googleMapsUrl?: string;
};

const handler = async (_event: RoutePayload<Record<string, never>>) => {
  const client = new CoreApiClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = await (client.query as any)({
    googlePlaceLeads: {
      __args: {
        first: 500,
        orderBy: { createdAt: 'DescNullsLast' },
      },
      edges: {
        node: {
          id: true,
          name: true,
          businessAddress: true,
          phone: true,
          website: true,
          searchQuery: true,
          cityName: true,
          categories: true,
          status: true,
          opportunityScore: true,
          recommendedSolution: true,
          replacesSaas: true,
          companySummary: true,
          pitch: true,
          estimatedSavings: true,
          aiAnalysis: true,
          pushedToLeads: true,
          rating: true,
          reviewCount: true,
          googleMapsUrl: true,
        },
      },
    },
  });

  const leads: PlaceLead[] = (result?.googlePlaceLeads?.edges ?? []).map(
    (e: { node: PlaceLead }) => e.node,
  );

  return { leads };
};

export default defineLogicFunction({
  universalIdentifier: GET_PLACE_LEADS_LF_IDENTIFIER,
  name: 'get-place-leads',
  description: 'Fetch all Google Place leads for the scraper dashboard',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/places/get-leads',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
