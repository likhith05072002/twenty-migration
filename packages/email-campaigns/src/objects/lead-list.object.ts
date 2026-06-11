import { defineObject, FieldType } from 'twenty-sdk/define';

import {
  LEAD_LIST_OBJECT_IDENTIFIER,
  LEAD_LIST_NAME_FIELD_IDENTIFIER,
  LEAD_LIST_DESCRIPTION_FIELD_IDENTIFIER,
  LEAD_LIST_COLOR_FIELD_IDENTIFIER,
  LEADS_ON_LIST_FIELD_IDENTIFIER,
  LEAD_OBJECT_IDENTIFIER,
  LEAD_LIST_RELATION_FIELD_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: LEAD_LIST_OBJECT_IDENTIFIER,
  nameSingular: 'leadList',
  namePlural: 'leadLists',
  labelSingular: 'Lead List',
  labelPlural: 'Lead Lists',
  icon: 'IconUsers',
  labelIdentifierFieldMetadataUniversalIdentifier: LEAD_LIST_NAME_FIELD_IDENTIFIER,
  fields: [
    {
      universalIdentifier: LEAD_LIST_NAME_FIELD_IDENTIFIER,
      name: 'name',
      type: FieldType.TEXT,
      label: 'List Name',
      icon: 'IconTag',
    },
    {
      universalIdentifier: LEAD_LIST_DESCRIPTION_FIELD_IDENTIFIER,
      name: 'description',
      type: FieldType.TEXT,
      label: 'Description',
      icon: 'IconNotes',
    },
    {
      universalIdentifier: LEAD_LIST_COLOR_FIELD_IDENTIFIER,
      name: 'color',
      type: FieldType.SELECT,
      label: 'Color',
      icon: 'IconPalette',
      options: [
        { label: 'Blue',   value: 'BLUE',   color: 'blue',   position: 0 },
        { label: 'Green',  value: 'GREEN',  color: 'green',  position: 1 },
        { label: 'Orange', value: 'ORANGE', color: 'orange', position: 2 },
        { label: 'Purple', value: 'PURPLE', color: 'purple', position: 3 },
        { label: 'Red',    value: 'RED',    color: 'red',    position: 4 },
      ],
      defaultValue: "'BLUE'",
    },
    {
      universalIdentifier: LEADS_ON_LIST_FIELD_IDENTIFIER,
      name: 'leads',
      type: FieldType.RELATION,
      label: 'Leads',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier: LEAD_OBJECT_IDENTIFIER,
      relationTargetFieldMetadataUniversalIdentifier: LEAD_LIST_RELATION_FIELD_IDENTIFIER,
      universalSettings: {
        relationType: 'ONE_TO_MANY',
        targetObjectUniversalIdentifier: LEAD_OBJECT_IDENTIFIER,
        targetFieldUniversalIdentifier: LEAD_LIST_RELATION_FIELD_IDENTIFIER,
      },
    },
  ],
});
