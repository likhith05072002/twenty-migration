import {
  defineView,
  ViewKey,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import {
  CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  LOG_RECIPIENT_EMAIL_FIELD_IDENTIFIER,
  LOG_RECIPIENT_NAME_FIELD_IDENTIFIER,
  LOG_STATUS_FIELD_IDENTIFIER,
  LOG_SENT_AT_FIELD_IDENTIFIER,
  LOG_ERROR_FIELD_IDENTIFIER,
  ALL_CAMPAIGN_LOGS_VIEW_IDENTIFIER,
  LOG_VIEW_FIELD_1_IDENTIFIER,
  LOG_VIEW_FIELD_2_IDENTIFIER,
  LOG_VIEW_FIELD_3_IDENTIFIER,
  LOG_VIEW_FIELD_4_IDENTIFIER,
  LOG_VIEW_FIELD_5_IDENTIFIER,
  LOG_VIEW_SORT_1_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: ALL_CAMPAIGN_LOGS_VIEW_IDENTIFIER,
  name: 'All Campaign Logs',
  objectUniversalIdentifier: CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconList',
  key: ViewKey.INDEX,
  position: 0,
  fields: [
    {
      universalIdentifier: LOG_VIEW_FIELD_1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LOG_RECIPIENT_EMAIL_FIELD_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: LOG_VIEW_FIELD_2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LOG_RECIPIENT_NAME_FIELD_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: LOG_VIEW_FIELD_3_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LOG_STATUS_FIELD_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 100,
    },
    {
      universalIdentifier: LOG_VIEW_FIELD_4_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LOG_SENT_AT_FIELD_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: LOG_VIEW_FIELD_5_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LOG_ERROR_FIELD_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 200,
    },
  ],
  sorts: [
    {
      universalIdentifier: LOG_VIEW_SORT_1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LOG_SENT_AT_FIELD_IDENTIFIER,
      direction: ViewSortDirection.DESC,
    },
  ],
});
