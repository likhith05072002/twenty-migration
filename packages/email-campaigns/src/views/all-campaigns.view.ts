import {
  defineView,
  ViewKey,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import {
  EMAIL_CAMPAIGN_OBJECT_IDENTIFIER,
  CAMPAIGN_NAME_FIELD_IDENTIFIER,
  CAMPAIGN_SUBJECT_FIELD_IDENTIFIER,
  CAMPAIGN_STATUS_FIELD_IDENTIFIER,
  CAMPAIGN_SENT_COUNT_FIELD_IDENTIFIER,
  CAMPAIGN_SENT_AT_FIELD_IDENTIFIER,
  ALL_CAMPAIGNS_VIEW_IDENTIFIER,
  VIEW_FIELD_1_IDENTIFIER,
  VIEW_FIELD_2_IDENTIFIER,
  VIEW_FIELD_3_IDENTIFIER,
  VIEW_FIELD_4_IDENTIFIER,
  VIEW_FIELD_5_IDENTIFIER,
  VIEW_SORT_1_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: ALL_CAMPAIGNS_VIEW_IDENTIFIER,
  name: 'All Campaigns',
  objectUniversalIdentifier: EMAIL_CAMPAIGN_OBJECT_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconMail',
  key: ViewKey.INDEX,
  position: 0,
  fields: [
    {
      universalIdentifier: VIEW_FIELD_1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CAMPAIGN_NAME_FIELD_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: VIEW_FIELD_2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CAMPAIGN_SUBJECT_FIELD_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: VIEW_FIELD_3_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CAMPAIGN_STATUS_FIELD_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: VIEW_FIELD_4_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CAMPAIGN_SENT_COUNT_FIELD_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 100,
    },
    {
      universalIdentifier: VIEW_FIELD_5_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CAMPAIGN_SENT_AT_FIELD_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 150,
    },
  ],
  sorts: [
    {
      universalIdentifier: VIEW_SORT_1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CAMPAIGN_SENT_AT_FIELD_IDENTIFIER,
      direction: ViewSortDirection.DESC,
    },
  ],
});
