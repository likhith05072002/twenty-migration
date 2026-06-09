import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import {
  LEADS_SINGLE_NAV_IDENTIFIER,
  LEADS_PAGE_LAYOUT_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: LEADS_SINGLE_NAV_IDENTIFIER,
  name: 'Leads Group',
  icon: 'IconUsers',
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: LEADS_PAGE_LAYOUT_IDENTIFIER,
  position: 3,
});
