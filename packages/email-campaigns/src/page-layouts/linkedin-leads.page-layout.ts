import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

import {
  LINKEDIN_LEADS_PAGE_LAYOUT_IDENTIFIER,
  LINKEDIN_LEADS_TAB_IDENTIFIER,
  LINKEDIN_LEADS_WIDGET_IDENTIFIER,
  LINKEDIN_LEADS_FC_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: LINKEDIN_LEADS_PAGE_LAYOUT_IDENTIFIER,
  name: 'LinkedIn Leads',
  type: 'STANDALONE_PAGE',
  tabs: [
    {
      universalIdentifier: LINKEDIN_LEADS_TAB_IDENTIFIER,
      title: 'LinkedIn Leads',
      position: 0,
      icon: 'IconBrandLinkedin',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: LINKEDIN_LEADS_WIDGET_IDENTIFIER,
          title: 'LinkedIn Leads AI Search',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: LINKEDIN_LEADS_FC_IDENTIFIER,
          },
        },
      ],
    },
  ],
});
