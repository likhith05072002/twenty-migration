import { defineApplication } from 'twenty-sdk/define';
import {
  APPLICATION_UNIVERSAL_IDENTIFIER,
  DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  APP_DISPLAY_NAME,
  APP_DESCRIPTION,
  APP_ABOUT_DESCRIPTION,
  GOOGLE_MAPS_API_KEY_VARIABLE_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  aboutDescription: APP_ABOUT_DESCRIPTION,
  icon: 'IconMapPin',
  defaultRoleUniversalIdentifier: DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  applicationVariables: {
    GOOGLE_MAPS_API_KEY: {
      universalIdentifier: GOOGLE_MAPS_API_KEY_VARIABLE_IDENTIFIER,
      description: 'Google Maps API key (optional — Nominatim used by default)',
      isSecret: true,
    },
  },
});
