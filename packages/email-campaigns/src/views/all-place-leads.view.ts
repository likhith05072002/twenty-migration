import { defineView, ViewType, ViewKey } from 'twenty-sdk/define';

import {
  GOOGLE_PLACE_LEAD_OBJECT_IDENTIFIER,
  GOOGLE_PLACE_LEAD_NAME_FIELD_IDENTIFIER,
  GOOGLE_PLACE_LEAD_CITY_NAME_FIELD_IDENTIFIER,
  GOOGLE_PLACE_LEAD_STATUS_FIELD_IDENTIFIER,
  GOOGLE_PLACE_LEAD_SCORE_FIELD_IDENTIFIER,
  GOOGLE_PLACE_LEAD_SOLUTION_FIELD_IDENTIFIER,
  GOOGLE_PLACE_LEAD_REPLACES_FIELD_IDENTIFIER,
  ALL_PLACE_LEADS_VIEW_IDENTIFIER,
  PLACE_LEADS_VF1_IDENTIFIER,
  PLACE_LEADS_VF2_IDENTIFIER,
  PLACE_LEADS_VF3_IDENTIFIER,
  PLACE_LEADS_VF4_IDENTIFIER,
  PLACE_LEADS_VF5_IDENTIFIER,
  PLACE_LEADS_VF6_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: ALL_PLACE_LEADS_VIEW_IDENTIFIER,
  name: 'All Place Leads',
  objectUniversalIdentifier: GOOGLE_PLACE_LEAD_OBJECT_IDENTIFIER,
  type: ViewType.TABLE,
  key: ViewKey.INDEX,
  icon: 'IconMapPin',
  position: 0,
  fields: [
    {
      universalIdentifier: PLACE_LEADS_VF1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: GOOGLE_PLACE_LEAD_NAME_FIELD_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: PLACE_LEADS_VF2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: GOOGLE_PLACE_LEAD_CITY_NAME_FIELD_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: PLACE_LEADS_VF3_IDENTIFIER,
      fieldMetadataUniversalIdentifier: GOOGLE_PLACE_LEAD_STATUS_FIELD_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: PLACE_LEADS_VF4_IDENTIFIER,
      fieldMetadataUniversalIdentifier: GOOGLE_PLACE_LEAD_SCORE_FIELD_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 100,
    },
    {
      universalIdentifier: PLACE_LEADS_VF5_IDENTIFIER,
      fieldMetadataUniversalIdentifier: GOOGLE_PLACE_LEAD_SOLUTION_FIELD_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: PLACE_LEADS_VF6_IDENTIFIER,
      fieldMetadataUniversalIdentifier: GOOGLE_PLACE_LEAD_REPLACES_FIELD_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 120,
    },
  ],
  sorts: [],
});
