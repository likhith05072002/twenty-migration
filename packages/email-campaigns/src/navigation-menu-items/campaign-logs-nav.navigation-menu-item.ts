import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
  CAMPAIGN_LOG_OBJECT_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: 'e9f0a1b2-3c4d-4e6f-8a8b-9c0d1e2f3a5b',
  name: 'Send Logs',
  icon: 'IconFileText',
  color: 'blue',
  position: 2,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  folderUniversalIdentifier: EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER,
});
