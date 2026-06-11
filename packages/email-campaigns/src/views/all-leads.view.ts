import { defineView, ViewKey, ViewType } from 'twenty-sdk/define';

import {
  LEAD_OBJECT_IDENTIFIER,
  LEAD_FIRST_NAME_FIELD_IDENTIFIER,
  LEAD_LAST_NAME_FIELD_IDENTIFIER,
  LEAD_EMAIL_FIELD_IDENTIFIER,
  LEAD_PHONE_FIELD_IDENTIFIER,
  LEAD_STATUS_FIELD_IDENTIFIER,
  ALL_LEADS_VIEW_IDENTIFIER,
  LEAD_VF1_IDENTIFIER,
  LEAD_VF2_IDENTIFIER,
  LEAD_VF3_IDENTIFIER,
  LEAD_VF4_IDENTIFIER,
  LEAD_VF5_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// Minimal migration: only VF4 changes (was COMPANY, now PHONE/foundDate).
// All other UUIDs stay on the same field UUID as before to avoid swap conflicts.
export default defineView({
  universalIdentifier: ALL_LEADS_VIEW_IDENTIFIER,
  name: 'All Leads',
  objectUniversalIdentifier: LEAD_OBJECT_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconUser',
  key: ViewKey.INDEX,
  position: 0,
  fields: [
    {
      universalIdentifier: LEAD_VF1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LEAD_FIRST_NAME_FIELD_IDENTIFIER, // url
      position: 0,
      isVisible: true,
      size: 300,
    },
    {
      universalIdentifier: LEAD_VF2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LEAD_LAST_NAME_FIELD_IDENTIFIER, // category
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: LEAD_VF3_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LEAD_EMAIL_FIELD_IDENTIFIER, // intent
      position: 2,
      isVisible: true,
      size: 300,
    },
    {
      universalIdentifier: LEAD_VF4_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LEAD_PHONE_FIELD_IDENTIFIER, // foundDate (was COMPANY)
      position: 3,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: LEAD_VF5_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LEAD_STATUS_FIELD_IDENTIFIER, // status
      position: 4,
      isVisible: true,
      size: 120,
    },
  ],
  sorts: [],
});
