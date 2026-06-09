import { defineView, ViewType, ViewKey } from 'twenty-sdk/define';

import {
  LINKEDIN_LEAD_OBJECT_IDENTIFIER,
  LINKEDIN_LEAD_URL_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_CATEGORY_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_STATUS_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_INTENT_FIELD_IDENTIFIER,
  LINKEDIN_LEADS_VIEW_IDENTIFIER,
  LINKEDIN_LEADS_VF1_IDENTIFIER,
  LINKEDIN_LEADS_VF2_IDENTIFIER,
  LINKEDIN_LEADS_VF3_IDENTIFIER,
  LINKEDIN_LEADS_VF4_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: LINKEDIN_LEADS_VIEW_IDENTIFIER,
  name: 'All LinkedIn Leads',
  objectUniversalIdentifier: LINKEDIN_LEAD_OBJECT_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconBrandLinkedin',
  key: ViewKey.INDEX,
  position: 0,
  fields: [
    {
      universalIdentifier: LINKEDIN_LEADS_VF1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LINKEDIN_LEAD_URL_FIELD_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 280,
    },
    {
      universalIdentifier: LINKEDIN_LEADS_VF2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LINKEDIN_LEAD_CATEGORY_FIELD_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: LINKEDIN_LEADS_VF3_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LINKEDIN_LEAD_STATUS_FIELD_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: LINKEDIN_LEADS_VF4_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LINKEDIN_LEAD_INTENT_FIELD_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 340,
    },
  ],
  sorts: [],
});
