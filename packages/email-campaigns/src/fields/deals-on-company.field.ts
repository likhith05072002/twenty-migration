import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import {
  DEAL_OBJECT_IDENTIFIER,
  DEAL_COMPANY_RELATION_FIELD_IDENTIFIER,
  DEAL_COMPANY_BACKREF_FIELD_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: DEAL_COMPANY_BACKREF_FIELD_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.RELATION,
  name: 'deals',
  label: 'Deals',
  icon: 'IconCurrencyDollar',
  relationTargetObjectMetadataUniversalIdentifier: DEAL_OBJECT_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    DEAL_COMPANY_RELATION_FIELD_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
