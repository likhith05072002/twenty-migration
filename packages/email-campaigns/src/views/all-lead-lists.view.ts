import { defineView, ViewKey, ViewType } from 'twenty-sdk/define';

import {
  LEAD_LIST_OBJECT_IDENTIFIER,
  LEAD_LIST_NAME_FIELD_IDENTIFIER,
  LEAD_LIST_DESCRIPTION_FIELD_IDENTIFIER,
  ALL_LEAD_LISTS_VIEW_IDENTIFIER,
  LEAD_LIST_VF1_IDENTIFIER,
  LEAD_LIST_VF2_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: ALL_LEAD_LISTS_VIEW_IDENTIFIER,
  name: 'Lead Lists',
  objectUniversalIdentifier: LEAD_LIST_OBJECT_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconUsers',
  key: ViewKey.INDEX,
  position: 0,
  fields: [
    {
      universalIdentifier: LEAD_LIST_VF1_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LEAD_LIST_NAME_FIELD_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: LEAD_LIST_VF2_IDENTIFIER,
      fieldMetadataUniversalIdentifier: LEAD_LIST_DESCRIPTION_FIELD_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 300,
    },
  ],
  sorts: [],
});
