import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  CONNECT_EMAIL_NAV_IDENTIFIER,
  CONNECT_EMAIL_PAGE_LAYOUT_IDENTIFIER,
  EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: CONNECT_EMAIL_NAV_IDENTIFIER,
  name: 'Connect Email',
  icon: 'IconPlugConnected',
  color: 'blue',
  position: 3,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: CONNECT_EMAIL_PAGE_LAYOUT_IDENTIFIER,
  folderUniversalIdentifier: EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
});
