import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

import {
  CONNECT_EMAIL_PAGE_LAYOUT_IDENTIFIER,
  CONNECT_EMAIL_TAB_IDENTIFIER,
  CONNECT_EMAIL_TAB_WIDGET_IDENTIFIER,
  EMAIL_SETTINGS_FC_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: CONNECT_EMAIL_PAGE_LAYOUT_IDENTIFIER,
  name: 'Connect Email',
  type: 'STANDALONE_PAGE',
  tabs: [
    {
      universalIdentifier: CONNECT_EMAIL_TAB_IDENTIFIER,
      title: 'Connect Email',
      position: 0,
      icon: 'IconPlugConnected',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: CONNECT_EMAIL_TAB_WIDGET_IDENTIFIER,
          title: 'Connect Email',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: EMAIL_SETTINGS_FC_IDENTIFIER,
          },
        },
      ],
    },
  ],
});
