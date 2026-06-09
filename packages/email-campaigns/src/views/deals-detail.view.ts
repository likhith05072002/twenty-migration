import {
  defineView,
  ViewType,
} from 'twenty-sdk/define';

import {
  DEAL_OBJECT_IDENTIFIER,
  DEAL_NAME_FIELD_IDENTIFIER,
  DEAL_AMOUNT_FIELD_IDENTIFIER,
  DEAL_STAGE_FIELD_IDENTIFIER,
  DEAL_CLOSE_DATE_FIELD_IDENTIFIER,
  DEAL_OWNER_FIELD_IDENTIFIER,
  DEALS_DETAIL_VIEW_IDENTIFIER,
  DEALS_DETAIL_VF1_IDENTIFIER,
  DEALS_DETAIL_VF2_IDENTIFIER,
  DEALS_DETAIL_VF3_IDENTIFIER,
  DEALS_DETAIL_VF4_IDENTIFIER,
  DEALS_DETAIL_VF5_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: DEALS_DETAIL_VIEW_IDENTIFIER,
  name: 'Deal Details',
  objectUniversalIdentifier: DEAL_OBJECT_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconTable',
  position: 2,
  fields: [
    {
      universalIdentifier: DEALS_DETAIL_VF1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_NAME_FIELD_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: DEALS_DETAIL_VF2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_AMOUNT_FIELD_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: DEALS_DETAIL_VF3_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_STAGE_FIELD_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: DEALS_DETAIL_VF4_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_CLOSE_DATE_FIELD_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: DEALS_DETAIL_VF5_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_OWNER_FIELD_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 140,
    },
  ],
  sorts: [],
});
