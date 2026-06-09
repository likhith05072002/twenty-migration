import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

import {
  STANDALONE_DASHBOARD_PAGE_LAYOUT_IDENTIFIER,
  STANDALONE_DASHBOARD_TAB_IDENTIFIER,
  STANDALONE_DASHBOARD_WIDGET_IDENTIFIER,
  CAMPAIGN_DASHBOARD_FC_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: STANDALONE_DASHBOARD_PAGE_LAYOUT_IDENTIFIER,
  name: 'Dashboard',
  type: 'STANDALONE_PAGE',
  tabs: [
    {
      universalIdentifier: STANDALONE_DASHBOARD_TAB_IDENTIFIER,
      title: 'Overview',
      position: 0,
      icon: 'IconLayoutDashboard',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: STANDALONE_DASHBOARD_WIDGET_IDENTIFIER,
          title: 'CRM Dashboard',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: CAMPAIGN_DASHBOARD_FC_IDENTIFIER,
          },
        },
      ],
    },
  ],
});
