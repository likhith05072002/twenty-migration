import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import {
  GOOGLE_PLACES_NAV_IDENTIFIER,
  GOOGLE_PLACES_PAGE_LAYOUT_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: GOOGLE_PLACES_NAV_IDENTIFIER,
  name: 'Google Places Leads',
  icon: 'IconMapPin',
  color: 'orange',
  position: 5,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: GOOGLE_PLACES_PAGE_LAYOUT_IDENTIFIER,
});
