// Application
export const APP_DISPLAY_NAME = 'Deals Pipeline';
export const APP_DESCRIPTION =
  'HubSpot-style deal tracking for Twenty CRM';
export const APP_ABOUT_DESCRIPTION = [
  'Track deals through your sales pipeline with stage management, amounts, close dates, and probability scoring.',
  '',
  '**Features**',
  '- Deal object with stage, amount, close date, probability',
  '- All Deals list view',
  '- Pipeline kanban view (Deals by Stage)',
  '- Deal detail view with all fields',
  '- Relation fields linking deals to Company and Person records',
].join('\n');

export const APPLICATION_UNIVERSAL_IDENTIFIER =
  'c0c01ev1-dea1-4000-8000-000000000001';
export const DEFAULT_ROLE_UNIVERSAL_IDENTIFIER =
  'c0c01ev1-dea1-4000-8000-000000000002';

// Deals object
export const DEAL_OBJECT_IDENTIFIER =
  'a1c2e3f4-5b6d-4e7f-8a9b-0c1d2e3f4a5b';

// Deal fields
export const DEAL_NAME_FIELD_IDENTIFIER =
  'b2d3f4a5-6c7e-4f8a-9b0c-1d2e3f4a5b6c';
export const DEAL_AMOUNT_FIELD_IDENTIFIER =
  'c3e4a5b6-7d8f-4a9b-8c1d-2e3f4a5b6c7d';
export const DEAL_STAGE_FIELD_IDENTIFIER =
  'd4f5b6c7-8e9a-4b0c-9d2e-3f4a5b6c7d8e';
export const DEAL_CLOSE_DATE_FIELD_IDENTIFIER =
  'e5a6c7d8-9f0b-4c1d-ae3f-4a5b6c7d8e9f';
export const DEAL_OWNER_FIELD_IDENTIFIER =
  'f6b7d8e9-0a1c-4d2e-8f4a-5b6c7d8e9f0a';
export const DEAL_DESCRIPTION_FIELD_IDENTIFIER =
  'a7c8e9f0-1b2d-4e3f-9a5b-6c7d8e9f0a1b';
export const DEAL_PROBABILITY_FIELD_IDENTIFIER =
  'b8d9f0a1-2c3e-4f4a-8b6c-7d8e9f0a1b2c';

// Deal fields (additional text fields)
export const DEAL_POINT_OF_CONTACT_FIELD_IDENTIFIER =
  '0b55bb33-58ba-4ff0-ad73-897036de8492';
export const DEAL_COMPANY_NAME_FIELD_IDENTIFIER =
  'f183ccbc-5f90-4b8f-88e6-22a01cab053e';

// Deal relation fields -> native Twenty Person / Company objects
// Person UUID: 20202020-e674-48e5-a542-72570eee7213 (deterministic across all workspaces)
// Company UUID: 20202020-b374-4779-a561-80086cb2e17f (deterministic across all workspaces)
export const DEAL_CONTACT_RELATION_FIELD_IDENTIFIER =
  'f7f9d3c3-cac0-44f4-8d84-08515a4da3e4';
export const DEAL_CONTACT_BACKREF_FIELD_IDENTIFIER =
  'c7b50707-a44a-4449-ac29-5969cdf7679c';
export const DEAL_COMPANY_RELATION_FIELD_IDENTIFIER =
  'f6c9e16c-6c1e-4d8a-ae12-5316a44c21f5';
export const DEAL_COMPANY_BACKREF_FIELD_IDENTIFIER =
  '3ca61adf-ad25-479e-9e3e-e0f0242535ea';

// Deal views
export const ALL_DEALS_VIEW_IDENTIFIER =
  'c9e0a1b2-3d4f-4a5b-9c7d-8e9f0a1b2c3d';
export const DEALS_BY_STAGE_VIEW_IDENTIFIER =
  'd0f1b2c3-4e5a-4b6c-8d9e-9f0a1b2c3d4e';

// Deal view fields
export const DEAL_VF1_IDENTIFIER =
  'e1a2c3d4-5f6b-4c7d-9e0f-0a1b2c3d4e5f';
export const DEAL_VF2_IDENTIFIER =
  'f2b3d4e5-6a7c-4d8e-8f1a-1b2c3d4e5f6a';
export const DEAL_VF3_IDENTIFIER =
  'a3c4e5f6-7b8d-4e9f-9a2b-2c3d4e5f6a7b';
export const DEAL_VF4_IDENTIFIER =
  '6810d9e6-3504-4a8c-bb22-69fd10c6e481';
export const DEAL_VF5_IDENTIFIER =
  'e3170758-00c5-4cb3-8e9d-e8b3b4811671';
export const DEAL_VF6_IDENTIFIER =
  'aa654336-53c9-41f3-b8a9-9cb4a210ae23';
export const DEAL_VF7_IDENTIFIER =
  'e2c727e9-16a6-4345-a08f-2a2c657b3edb';
export const DEAL_KANBAN_VF1_IDENTIFIER =
  'd6f7b8c9-0e1a-4b2c-8d5e-5f6a7b8c9d0e';
export const DEAL_KANBAN_VF2_IDENTIFIER =
  '831411da-ffc2-4836-b0be-f3e5d0c0c945';
export const DEAL_KANBAN_VF3_IDENTIFIER =
  '256fefd9-90c2-44a8-b971-bff17383cf30';
export const DEAL_SORT1_IDENTIFIER =
  'e7a8c9d0-1f2b-4c3d-9e6f-6a7b8c9d0e1f';

// Deal groups (kanban stages)
export const DEAL_GROUP_APPT_IDENTIFIER =
  'f8b9d0e1-2a3c-4d4e-8f7a-7b8c9d0e1f2a';
export const DEAL_GROUP_QUALIFIED_IDENTIFIER =
  'a9c0e1f2-3b4d-4e5f-9a8b-8c9d0e1f2a3b';
export const DEAL_GROUP_PRESENTATION_IDENTIFIER =
  'b0d1f2a3-4c5e-4f6a-8b9c-9d0e1f2a3b4c';
export const DEAL_GROUP_DECISION_IDENTIFIER =
  'c1e2a3b4-5d6f-4a7b-9c0d-0e1f2a3b4c5d';
export const DEAL_GROUP_CONTRACT_IDENTIFIER =
  'd2f3b4c5-6e7a-4b8c-8d1e-1f2a3b4c5d6e';
export const DEAL_GROUP_CLOSED_WON_IDENTIFIER =
  'e3a4c5d6-7f8b-4c9d-9e2f-2a3b4c5d6e7f';
export const DEAL_GROUP_CLOSED_LOST_IDENTIFIER =
  'f4b5d6e7-8a9c-4d0e-8f3a-3b4c5d6e7f8a';

// Pipeline kanban view (fresh, replaces deals-by-stage)
export const PIPELINE_VIEW_IDENTIFIER =
  '7055607f-e4f3-461a-983e-169090a80917';
export const PIPELINE_KVF1_IDENTIFIER =
  '2905a5f9-807c-4054-a11f-0367a21e96c1';
export const PIPELINE_KVF2_IDENTIFIER =
  'f274a989-01c3-4eef-9f82-f579b76dfa83';
export const PIPELINE_KVF3_IDENTIFIER =
  '9b3cd8e9-12db-436c-a30e-4b8525923bca';
export const PIPELINE_KVF4_IDENTIFIER =
  '77d6df1a-e095-4064-a400-74377714bbbf';
export const PIPELINE_KG1_IDENTIFIER =
  'be08147d-5731-492c-a163-003c908e30ba';
export const PIPELINE_KG2_IDENTIFIER =
  '93124710-0501-48b6-a9e5-69a54b1b26d1';
export const PIPELINE_KG3_IDENTIFIER =
  '2e20fc61-c2b3-4dc2-873b-7e0a7c723251';
export const PIPELINE_KG4_IDENTIFIER =
  'ae0c548f-3838-4771-ae00-cc366256977a';
export const PIPELINE_KG5_IDENTIFIER =
  'e96451ba-ff90-4f1b-bea2-df169376e4c8';
export const PIPELINE_KG6_IDENTIFIER =
  'ab56c17e-e15e-407f-ad7e-82e865526bdc';
export const PIPELINE_KG7_IDENTIFIER =
  '5f78feb6-0815-470f-a461-ac2998b80411';

// Deal detail view (all fields)
export const DEALS_DETAIL_VIEW_IDENTIFIER =
  '376399a6-b872-453b-ac3f-a514682953ae';
export const DEALS_DETAIL_VF1_IDENTIFIER =
  'e47fb5e9-87f9-4368-a318-7c084f236d7a';
export const DEALS_DETAIL_VF2_IDENTIFIER =
  'f6c184aa-b841-4cf8-8e3c-1b4d01c87c8e';
export const DEALS_DETAIL_VF3_IDENTIFIER =
  '6dc7acbf-ae36-4c76-bbf3-5bdc452f5226';
export const DEALS_DETAIL_VF4_IDENTIFIER =
  'c33a55c3-6f2b-4fbe-a005-ea599f202a30';
export const DEALS_DETAIL_VF5_IDENTIFIER =
  '046a164d-7430-45df-b6d9-a42ce1e9893a';
export const DEALS_DETAIL_VF6_IDENTIFIER =
  '1943ad70-e0a4-4147-81c0-b4abf53ed944';
export const DEALS_DETAIL_VF7_IDENTIFIER =
  '15322108-ef23-4852-b671-a76ce0bfc6ea';

// Deal navigation
export const DEALS_FOLDER_IDENTIFIER =
  'a5c6e7f8-9b0d-4e1f-9a4b-4c5d6e7f8a9b';
export const DEALS_LIST_NAV_IDENTIFIER =
  'b6d7f8a9-0c1e-4f2a-8b5c-5d6e7f8a9b0c';
export const DEALS_KANBAN_NAV_IDENTIFIER =
  'c7e8a9b0-1d2f-4a3b-9c6d-6e7f8a9b0c1d';
