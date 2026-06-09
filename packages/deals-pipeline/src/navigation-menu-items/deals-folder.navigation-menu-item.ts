import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import { DEALS_FOLDER_IDENTIFIER } from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: DEALS_FOLDER_IDENTIFIER,
  name: 'Deals',
  icon: 'IconCurrencyDollar',
  color: 'green',
  position: 1,
  type: NavigationMenuItemType.FOLDER,
});
