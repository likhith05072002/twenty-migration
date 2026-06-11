import {
  defineView,
  ViewType,
} from 'twenty-sdk/define';

import {
  DEAL_OBJECT_IDENTIFIER,
  DEAL_NAME_FIELD_IDENTIFIER,
  DEAL_AMOUNT_FIELD_IDENTIFIER,
  DEAL_STAGE_FIELD_IDENTIFIER,
  ALL_DEALS_VIEW_IDENTIFIER,
  DEAL_VF1_IDENTIFIER,
  DEAL_VF2_IDENTIFIER,
  DEAL_VF3_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: ALL_DEALS_VIEW_IDENTIFIER,
  name: 'All Deals',
  objectUniversalIdentifier: DEAL_OBJECT_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconList',
  position: 1,
  fields: [
    {
      universalIdentifier: DEAL_VF1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_NAME_FIELD_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: DEAL_VF2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_AMOUNT_FIELD_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: DEAL_VF3_IDENTIFIER,
      fieldMetadataUniversalIdentifier: DEAL_STAGE_FIELD_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 200,
    },
  ],
  sorts: [],
});
