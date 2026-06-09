import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

import {
  GOOGLE_PLACES_PAGE_LAYOUT_IDENTIFIER,
  GOOGLE_PLACES_TAB_IDENTIFIER,
  GOOGLE_PLACES_WIDGET_IDENTIFIER,
  GOOGLE_PLACES_FC_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: GOOGLE_PLACES_PAGE_LAYOUT_IDENTIFIER,
  name: 'Google Places Leads',
  type: 'STANDALONE_PAGE',
  tabs: [
    {
      universalIdentifier: GOOGLE_PLACES_TAB_IDENTIFIER,
      title: 'Google Places Bulk Leads',
      position: 0,
      icon: 'IconMapPin',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: GOOGLE_PLACES_WIDGET_IDENTIFIER,
          title: 'Google Places Bulk Leads',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: GOOGLE_PLACES_FC_IDENTIFIER,
          },
        },
      ],
    },
  ],
});
