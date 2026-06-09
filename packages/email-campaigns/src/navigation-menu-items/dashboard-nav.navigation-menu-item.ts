import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  STANDALONE_DASHBOARD_NAV_IDENTIFIER,
  STANDALONE_DASHBOARD_PAGE_LAYOUT_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: STANDALONE_DASHBOARD_NAV_IDENTIFIER,
  name: 'Dashboard',
  icon: 'IconLayoutDashboard',
  color: 'blue',
  position: -1,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: STANDALONE_DASHBOARD_PAGE_LAYOUT_IDENTIFIER,
});
