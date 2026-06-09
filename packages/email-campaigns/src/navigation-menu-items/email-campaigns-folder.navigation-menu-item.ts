import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import { EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER } from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
  name: 'Email Campaigns',
  icon: 'IconMail',
  color: 'blue',
  position: 0,
  type: NavigationMenuItemType.FOLDER,
});
