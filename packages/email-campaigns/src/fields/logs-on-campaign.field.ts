import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import {
  EMAIL_CAMPAIGN_OBJECT_IDENTIFIER,
  CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  LOGS_ON_CAMPAIGN_FIELD_IDENTIFIER,
  CAMPAIGN_ON_LOG_FIELD_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: LOGS_ON_CAMPAIGN_FIELD_IDENTIFIER,
  objectUniversalIdentifier: EMAIL_CAMPAIGN_OBJECT_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'campaignLogs',
  label: 'Logs',
  icon: 'IconList',
  relationTargetObjectMetadataUniversalIdentifier:
    CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    CAMPAIGN_ON_LOG_FIELD_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
