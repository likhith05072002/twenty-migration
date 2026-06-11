import { defineObject, FieldType } from 'twenty-sdk/define';

import {
  LINKEDIN_LEAD_OBJECT_IDENTIFIER,
  LINKEDIN_LEAD_URL_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_SNIPPET_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_FOUND_DATE_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_STATUS_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_INTENT_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_CATEGORY_FIELD_IDENTIFIER,
  LINKEDIN_LEAD_PUSHED_FIELD_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: LINKEDIN_LEAD_OBJECT_IDENTIFIER,
  nameSingular: 'linkedinLead',
  namePlural: 'linkedinLeads',
  labelSingular: 'LinkedIn Lead',
  labelPlural: 'LinkedIn Leads',
  icon: 'IconBrandLinkedin',
  labelIdentifierFieldMetadataUniversalIdentifier: LINKEDIN_LEAD_URL_FIELD_IDENTIFIER,
  fields: [
    {
      universalIdentifier: LINKEDIN_LEAD_URL_FIELD_IDENTIFIER,
      name: 'url',
      type: FieldType.TEXT,
      label: 'LinkedIn URL',
      icon: 'IconLink',
    },
    {
      universalIdentifier: LINKEDIN_LEAD_SNIPPET_FIELD_IDENTIFIER,
      name: 'snippet',
      type: FieldType.TEXT,
      label: 'Snippet',
      icon: 'IconFileText',
    },
    {
      universalIdentifier: LINKEDIN_LEAD_FOUND_DATE_FIELD_IDENTIFIER,
      name: 'foundDate',
      type: FieldType.TEXT,
      label: 'Found Date',
      icon: 'IconCalendar',
    },
    {
      universalIdentifier: LINKEDIN_LEAD_STATUS_FIELD_IDENTIFIER,
      name: 'status',
      type: FieldType.SELECT,
      label: 'Status',
      icon: 'IconCircleCheck',
      options: [
        { label: 'Pending', value: 'PENDING', color: 'yellow', position: 0 },
        { label: 'Valid', value: 'VALID', color: 'green', position: 1 },
        { label: 'Invalid', value: 'INVALID', color: 'red', position: 2 },
      ],
      defaultValue: "'PENDING'",
    },
    {
      universalIdentifier: LINKEDIN_LEAD_INTENT_FIELD_IDENTIFIER,
      name: 'intent',
      type: FieldType.TEXT,
      label: 'AI Intent',
      icon: 'IconBrain',
    },
    {
      universalIdentifier: LINKEDIN_LEAD_CATEGORY_FIELD_IDENTIFIER,
      name: 'category',
      type: FieldType.SELECT,
      label: 'Category',
      icon: 'IconTag',
      options: [
        { label: 'HubSpot', value: 'HUBSPOT', color: 'orange', position: 0 },
        { label: 'Jira', value: 'JIRA', color: 'blue', position: 1 },
        { label: 'Open Source', value: 'OPENSOURCE', color: 'purple', position: 2 },
        { label: 'Cocolevio Lead', value: 'COCOLEVIO', color: 'green', position: 3 },
        { label: 'Other', value: 'OTHER', color: 'gray', position: 4 },
      ],
    },
    {
      universalIdentifier: LINKEDIN_LEAD_PUSHED_FIELD_IDENTIFIER,
      name: 'pushed',
      type: FieldType.BOOLEAN,
      label: 'Pushed to CRM',
      icon: 'IconCheck',
      defaultValue: false,
    },
  ],
});
