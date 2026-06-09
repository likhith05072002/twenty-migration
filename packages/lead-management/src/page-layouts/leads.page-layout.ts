import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

import {
  LEADS_PAGE_LAYOUT_IDENTIFIER,
  LEADS_TAB_IDENTIFIER,
  LEADS_TAB_WIDGET_IDENTIFIER,
  LEADS_DASHBOARD_FC_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: LEADS_PAGE_LAYOUT_IDENTIFIER,
  name: 'Leads',
  type: 'STANDALONE_PAGE',
  tabs: [
    {
      universalIdentifier: LEADS_TAB_IDENTIFIER,
      title: 'Leads',
      position: 0,
      icon: 'IconUsers',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: LEADS_TAB_WIDGET_IDENTIFIER,
          title: 'Leads Groups',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: LEADS_DASHBOARD_FC_IDENTIFIER,
          },
        },
      ],
    },
  ],
});
