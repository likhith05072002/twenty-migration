import { defineView, ViewKey, ViewType } from 'twenty-sdk/define';

import {
  DEAL_OBJECT_IDENTIFIER,
  DEAL_AMOUNT_FIELD_IDENTIFIER,
  DEAL_STAGE_FIELD_IDENTIFIER,
  DEAL_CLOSE_DATE_FIELD_IDENTIFIER,
  PIPELINE_VIEW_IDENTIFIER,
  PIPELINE_KVF1_IDENTIFIER,
  PIPELINE_KVF2_IDENTIFIER,
  PIPELINE_KG1_IDENTIFIER,
  PIPELINE_KG2_IDENTIFIER,
  PIPELINE_KG3_IDENTIFIER,
  PIPELINE_KG4_IDENTIFIER,
  PIPELINE_KG5_IDENTIFIER,
  PIPELINE_KG6_IDENTIFIER,
  PIPELINE_KG7_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: PIPELINE_VIEW_IDENTIFIER,
  name: 'Pipeline',
  objectUniversalIdentifier: DEAL_OBJECT_IDENTIFIER,
  type: ViewType.KANBAN,
  icon: 'IconLayoutKanban',
  key: ViewKey.INDEX,
  position: 0,
  mainGroupByFieldMetadataUniversalIdentifier: DEAL_STAGE_FIELD_IDENTIFIER,
  fields: [
    {
      universalIdentifier: PIPELINE_KVF1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_AMOUNT_FIELD_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: PIPELINE_KVF2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_CLOSE_DATE_FIELD_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 140,
    },
  ],
  groups: [
    { universalIdentifier: PIPELINE_KG1_IDENTIFIER, fieldValue: 'APPOINTMENT_SCHEDULED', position: 0, isVisible: true },
    { universalIdentifier: PIPELINE_KG2_IDENTIFIER, fieldValue: 'QUALIFIED_TO_BUY', position: 1, isVisible: true },
    { universalIdentifier: PIPELINE_KG3_IDENTIFIER, fieldValue: 'PRESENTATION_SCHEDULED', position: 2, isVisible: true },
    { universalIdentifier: PIPELINE_KG4_IDENTIFIER, fieldValue: 'DECISION_MAKER_BOUGHT_IN', position: 3, isVisible: true },
    { universalIdentifier: PIPELINE_KG5_IDENTIFIER, fieldValue: 'CONTRACT_SENT', position: 4, isVisible: true },
    { universalIdentifier: PIPELINE_KG6_IDENTIFIER, fieldValue: 'CLOSED_WON', position: 5, isVisible: true },
    { universalIdentifier: PIPELINE_KG7_IDENTIFIER, fieldValue: 'CLOSED_LOST', position: 6, isVisible: true },
  ],
});
