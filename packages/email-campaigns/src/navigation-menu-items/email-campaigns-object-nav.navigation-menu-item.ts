import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
  EMAIL_CAMPAIGN_OBJECT_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: 'd8e9f0a1-2b3c-4d5e-af7a-8b9c0d1e2f4a',
  name: 'Campaign List',
  icon: 'IconMail',
  color: 'blue',
  position: 1,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: EMAIL_CAMPAIGN_OBJECT_IDENTIFIER,
  folderUniversalIdentifier: EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
});
