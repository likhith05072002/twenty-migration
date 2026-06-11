import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  DEALS_FOLDER_IDENTIFIER,
  DEALS_LIST_NAV_IDENTIFIER,
  DEAL_OBJECT_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: DEALS_LIST_NAV_IDENTIFIER,
  name: 'All Deals',
  icon: 'IconList',
  color: 'green',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: DEAL_OBJECT_IDENTIFIER,
  folderUniversalIdentifier: DEALS_FOLDER_IDENTIFIER,
});
