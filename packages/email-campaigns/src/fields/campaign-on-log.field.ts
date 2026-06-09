import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import {
  CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  EMAIL_CAMPAIGN_OBJECT_IDENTIFIER,
  CAMPAIGN_ON_LOG_FIELD_IDENTIFIER,
  LOGS_ON_CAMPAIGN_FIELD_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: CAMPAIGN_ON_LOG_FIELD_IDENTIFIER,
  objectUniversalIdentifier: CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'emailCampaign',
  label: 'Campaign',
  icon: 'IconMail',
  relationTargetObjectMetadataUniversalIdentifier:
    EMAIL_CAMPAIGN_OBJECT_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    LOGS_ON_CAMPAIGN_FIELD_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    joinColumnName: 'emailCampaignId',
  },
});
