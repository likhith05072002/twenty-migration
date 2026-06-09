import { defineApplication } from 'twenty-sdk/define';

import {
  APP_ABOUT_DESCRIPTION,
  APP_DESCRIPTION,
  APP_DISPLAY_NAME,
  APPLICATION_UNIVERSAL_IDENTIFIER,
  DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  SMTP_HOST_VARIABLE_IDENTIFIER,
  SMTP_PORT_VARIABLE_IDENTIFIER,
  SMTP_USER_VARIABLE_IDENTIFIER,
  SMTP_PASS_VARIABLE_IDENTIFIER,
  DEFAULT_FROM_NAME_VARIABLE_IDENTIFIER,
  DEFAULT_FROM_EMAIL_VARIABLE_IDENTIFIER,
  GOOGLE_MAPS_API_KEY_VARIABLE_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  aboutDescription: APP_ABOUT_DESCRIPTION,
  icon: 'IconMail',
  defaultRoleUniversalIdentifier: DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  applicationVariables: {
    SMTP_HOST: {
      universalIdentifier: SMTP_HOST_VARIABLE_IDENTIFIER,
      description: 'SMTP server hostname (e.g. smtp.gmail.com)',
      isSecret: false,
    },
    SMTP_PORT: {
      universalIdentifier: SMTP_PORT_VARIABLE_IDENTIFIER,
      description: 'SMTP server port (e.g. 587 for TLS, 465 for SSL)',
      isSecret: false,
    },
    SMTP_USER: {
      universalIdentifier: SMTP_USER_VARIABLE_IDENTIFIER,
      description: 'SMTP authentication username',
      isSecret: false,
    },
    SMTP_PASS: {
      universalIdentifier: SMTP_PASS_VARIABLE_IDENTIFIER,
      description: 'SMTP authentication password',
      isSecret: true,
    },
    DEFAULT_FROM_NAME: {
      universalIdentifier: DEFAULT_FROM_NAME_VARIABLE_IDENTIFIER,
      description:
        'Default sender name for outgoing emails (e.g. "Your Company")',
      isSecret: false,
    },
    DEFAULT_FROM_EMAIL: {
      universalIdentifier: DEFAULT_FROM_EMAIL_VARIABLE_IDENTIFIER,
      description:
        'Default sender email address for outgoing emails (e.g. hello@yourcompany.com)',
      isSecret: false,
    },
    GOOGLE_MAPS_API_KEY: {
      universalIdentifier: GOOGLE_MAPS_API_KEY_VARIABLE_IDENTIFIER,
      description:
        'Google Maps API key for Google Places Text Search and Geocoding (requires Places API + Geocoding API enabled)',
      isSecret: true,
    },
  },
});
