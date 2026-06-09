import {
  defineObject,
  FieldType,
  RelationType,
  OnDeleteAction,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import {
  DEAL_OBJECT_IDENTIFIER,
  DEAL_NAME_FIELD_IDENTIFIER,
  DEAL_AMOUNT_FIELD_IDENTIFIER,
  DEAL_STAGE_FIELD_IDENTIFIER,
  DEAL_CLOSE_DATE_FIELD_IDENTIFIER,
  DEAL_OWNER_FIELD_IDENTIFIER,
  DEAL_CONTACT_RELATION_FIELD_IDENTIFIER,
  DEAL_CONTACT_BACKREF_FIELD_IDENTIFIER,
  DEAL_COMPANY_RELATION_FIELD_IDENTIFIER,
  DEAL_COMPANY_BACKREF_FIELD_IDENTIFIER,
  DEAL_DESCRIPTION_FIELD_IDENTIFIER,
  DEAL_PROBABILITY_FIELD_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: DEAL_OBJECT_IDENTIFIER,
  nameSingular: 'deal',
  namePlural: 'deals',
  labelSingular: 'Deal',
  labelPlural: 'Deals',
  icon: 'IconCurrencyDollar',
  labelIdentifierFieldMetadataUniversalIdentifier: DEAL_NAME_FIELD_IDENTIFIER,
  fields: [
    {
      universalIdentifier: DEAL_NAME_FIELD_IDENTIFIER,
      name: 'name',
      type: FieldType.TEXT,
      label: 'Deal Name',
      icon: 'IconTag',
    },
    {
      universalIdentifier: DEAL_AMOUNT_FIELD_IDENTIFIER,
      name: 'amount',
      type: FieldType.NUMBER,
      label: 'Amount',
      icon: 'IconCurrencyDollar',
      defaultValue: 0,
    },
    {
      universalIdentifier: DEAL_STAGE_FIELD_IDENTIFIER,
      name: 'stage',
      type: FieldType.SELECT,
      label: 'Stage',
      icon: 'IconLayoutKanban',
      options: [
        { label: 'Appointment Scheduled', value: 'APPOINTMENT_SCHEDULED', color: 'blue', position: 0 },
        { label: 'Qualified To Buy', value: 'QUALIFIED_TO_BUY', color: 'orange', position: 1 },
        { label: 'Presentation Scheduled', value: 'PRESENTATION_SCHEDULED', color: 'pink', position: 2 },
        { label: 'Decision Maker Bought-In', value: 'DECISION_MAKER_BOUGHT_IN', color: 'purple', position: 3 },
        { label: 'Contract Sent', value: 'CONTRACT_SENT', color: 'yellow', position: 4 },
        { label: 'Closed Won', value: 'CLOSED_WON', color: 'green', position: 5 },
        { label: 'Closed Lost', value: 'CLOSED_LOST', color: 'red', position: 6 },
      ],
      defaultValue: "'APPOINTMENT_SCHEDULED'",
    },
    {
      universalIdentifier: DEAL_CLOSE_DATE_FIELD_IDENTIFIER,
      name: 'closeDate',
      type: FieldType.TEXT,
      label: 'Close Date',
      icon: 'IconCalendar',
    },
    {
      universalIdentifier: DEAL_OWNER_FIELD_IDENTIFIER,
      name: 'owner',
      type: FieldType.TEXT,
      label: 'Owner',
      icon: 'IconUser',
    },
    // True relational links to native Twenty Person and Company objects
    {
      universalIdentifier: DEAL_CONTACT_RELATION_FIELD_IDENTIFIER,
      name: 'contact',
      type: FieldType.RELATION,
      label: 'Contact',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier:
        DEAL_CONTACT_BACKREF_FIELD_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'contactId',
      },
    },
    {
      universalIdentifier: DEAL_COMPANY_RELATION_FIELD_IDENTIFIER,
      name: 'company',
      type: FieldType.RELATION,
      label: 'Company',
      icon: 'IconBuildingSkyscraper',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier:
        DEAL_COMPANY_BACKREF_FIELD_IDENTIFIER,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'companyId',
      },
    },
    {
      universalIdentifier: DEAL_PROBABILITY_FIELD_IDENTIFIER,
      name: 'probability',
      type: FieldType.NUMBER,
      label: 'Probability (%)',
      icon: 'IconPercentage',
      defaultValue: 0,
    },
    {
      universalIdentifier: DEAL_DESCRIPTION_FIELD_IDENTIFIER,
      name: 'description',
      type: FieldType.TEXT,
      label: 'Description',
      icon: 'IconNotes',
    },
  ],
});
