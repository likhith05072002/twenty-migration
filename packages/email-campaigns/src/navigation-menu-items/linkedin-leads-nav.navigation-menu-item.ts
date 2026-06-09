import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  LINKEDIN_LEADS_NAV_IDENTIFIER,
  LINKEDIN_LEADS_PAGE_LAYOUT_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: LINKEDIN_LEADS_NAV_IDENTIFIER,
  name: 'LinkedIn Leads',
  icon: 'IconBrandLinkedin',
  color: 'blue',
  position: 3,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: LINKEDIN_LEADS_PAGE_LAYOUT_IDENTIFIER,
});
