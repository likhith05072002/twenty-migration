import { defineObject, FieldType } from 'twenty-sdk/define';

import {
  LEAD_OBJECT_IDENTIFIER,
  LEAD_FIRST_NAME_FIELD_IDENTIFIER,
  LEAD_LAST_NAME_FIELD_IDENTIFIER,
  LEAD_EMAIL_FIELD_IDENTIFIER,
  LEAD_PHONE_FIELD_IDENTIFIER,
  LEAD_STATUS_FIELD_IDENTIFIER,
  LEAD_LIST_RELATION_FIELD_IDENTIFIER,
  LEAD_LIST_OBJECT_IDENTIFIER,
  LEADS_ON_LIST_FIELD_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// Field UUIDs are reused from the old schema (firstName→url, lastName→category,
// email→intent, phone→foundDate) so migrations don't need to create new fields.
export default defineObject({
  universalIdentifier: LEAD_OBJECT_IDENTIFIER,
  nameSingular: 'lead',
  namePlural: 'leads',
  labelSingular: 'Lead',
  labelPlural: 'Leads',
  icon: 'IconUser',
  labelIdentifierFieldMetadataUniversalIdentifier: LEAD_FIRST_NAME_FIELD_IDENTIFIER,
  fields: [
    {
      universalIdentifier: LEAD_FIRST_NAME_FIELD_IDENTIFIER,
      name: 'url',
      type: FieldType.TEXT,
      label: 'URL',
      icon: 'IconLink',
    },
    {
      universalIdentifier: LEAD_LAST_NAME_FIELD_IDENTIFIER,
      name: 'category',
      type: FieldType.TEXT,
      label: 'Category',
      icon: 'IconTag',
    },
    {
      universalIdentifier: LEAD_STATUS_FIELD_IDENTIFIER,
      name: 'status',
      type: FieldType.SELECT,
      label: 'Status',
      icon: 'IconCircleCheck',
      options: [
        { label: 'Verified',   value: 'VERIFIED',   color: 'blue',   position: 0 },
        { label: 'Contacted',  value: 'CONTACTED',  color: 'orange', position: 1 },
        { label: 'Replied',    value: 'REPLIED',    color: 'green',  position: 2 },
        { label: 'Converted',  value: 'CONVERTED',  color: 'purple', position: 3 },
        { label: 'Skipped',    value: 'SKIPPED',    color: 'red',    position: 4 },
      ],
      defaultValue: "'VERIFIED'",
    },
    {
      universalIdentifier: LEAD_EMAIL_FIELD_IDENTIFIER,
      name: 'intent',
      type: FieldType.TEXT,
      label: 'Intent',
      icon: 'IconBulb',
    },
    {
      universalIdentifier: LEAD_PHONE_FIELD_IDENTIFIER,
      name: 'foundDate',
      type: FieldType.TEXT,
      label: 'Found Date',
      icon: 'IconCalendar',
    },
    {
      universalIdentifier: LEAD_LIST_RELATION_FIELD_IDENTIFIER,
      name: 'leadList',
      type: FieldType.RELATION,
      label: 'Lead List',
      icon: 'IconUsers',
      relationTargetObjectMetadataUniversalIdentifier: LEAD_LIST_OBJECT_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: LEADS_ON_LIST_FIELD_IDENTIFIER,
      universalSettings: {
        relationType: 'MANY_TO_ONE',
        joinColumnName: 'leadListId',
        targetObjectUniversalIdentifier: LEAD_LIST_OBJECT_IDENTIFIER,
        targetFieldUniversalIdentifier: LEADS_ON_LIST_FIELD_IDENTIFIER,
      },
    },
  ],
});
