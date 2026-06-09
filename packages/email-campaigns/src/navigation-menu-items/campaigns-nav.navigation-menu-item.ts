import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  CAMPAIGNS_NAV_IDENTIFIER,
  EMAIL_CAMPAIGNS_PAGE_LAYOUT_IDENTIFIER,
  EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: CAMPAIGNS_NAV_IDENTIFIER,
  name: 'Email Dashboard',
  icon: 'IconLayoutDashboard',
  color: 'blue',
  position: 0,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: EMAIL_CAMPAIGNS_PAGE_LAYOUT_IDENTIFIER,
  folderUniversalIdentifier: EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
});
