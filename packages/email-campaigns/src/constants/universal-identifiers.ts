// Application
export const APP_DISPLAY_NAME = 'Email Campaigns';
export const APP_DESCRIPTION =
  'Create and send personalized HTML email campaigns';
export const APP_ABOUT_DESCRIPTION = [
  'Build, preview, and send personalized HTML email campaigns to your contacts and companies directly from Twenty.',
  '',
  '**Features**',
  '- Visual HTML email editor with live preview',
  '- Template variables: {{firstName}}, {{lastName}}, {{companyName}}, {{email}}',
  '- Send to People or Companies from your CRM',
  '- Per-recipient send logs with status tracking',
  '- Campaign analytics dashboard',
  '',
  '**Configuration**',
  '- SMTP credentials (host, port, user, password)',
  '- Default sender name and email address',
].join('\n');

export const APPLICATION_UNIVERSAL_IDENTIFIER =
  '34d66238-e254-4217-b05b-5e2506399004';
export const DEFAULT_ROLE_UNIVERSAL_IDENTIFIER =
  '97dff5ff-aac7-4714-bfc2-8155de32e8f4';

// Application variables
export const SMTP_HOST_VARIABLE_IDENTIFIER =
  'a1b2c3d4-5e6f-4a8b-9c0d-1e2f3a4b5c6d';
export const SMTP_PORT_VARIABLE_IDENTIFIER =
  'b2c3d4e5-6f7a-4b9c-8d1e-2f3a4b5c6d7e';
export const SMTP_USER_VARIABLE_IDENTIFIER =
  'c3d4e5f6-7a8b-4c0d-9e2f-3a4b5c6d7e8f';
export const SMTP_PASS_VARIABLE_IDENTIFIER =
  'd4e5f6a7-8b9c-4d1e-af3a-4b5c6d7e8f9a';
export const DEFAULT_FROM_NAME_VARIABLE_IDENTIFIER =
  'e5f6a7b8-9c0d-4e2f-8a4b-5c6d7e8f9a0b';
export const DEFAULT_FROM_EMAIL_VARIABLE_IDENTIFIER =
  'f6a7b8c9-0d1e-4f3a-9b5c-6d7e8f9a0b1c';
export const GOOGLE_MAPS_API_KEY_VARIABLE_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345047';

// Objects
export const EMAIL_CAMPAIGN_OBJECT_IDENTIFIER =
  'a7b8c9d0-1e2f-4a4b-8c6d-7e8f9a0b1c2d';
export const CAMPAIGN_LOG_OBJECT_IDENTIFIER =
  'b8c9d0e1-2f3a-4b5c-ad7e-8f9a0b1c2d3e';

// EmailCampaign fields
export const CAMPAIGN_NAME_FIELD_IDENTIFIER =
  'c9d0e1f2-3a4b-4c6d-8e8f-9a0b1c2d3e4f';
export const CAMPAIGN_SUBJECT_FIELD_IDENTIFIER =
  'd0e1f2a3-4b5c-4d7e-8f9a-0b1c2d3e4f5a';
export const CAMPAIGN_HTML_TEMPLATE_FIELD_IDENTIFIER =
  'e1f2a3b4-5c6d-4e8f-9a0b-1c2d3e4f5a6b';
export const CAMPAIGN_FROM_NAME_FIELD_IDENTIFIER =
  'f2a3b4c5-6d7e-4f9a-8b1c-2d3e4f5a6b7c';
export const CAMPAIGN_FROM_EMAIL_FIELD_IDENTIFIER =
  'a3b4c5d6-7e8f-4a0b-9c2d-3e4f5a6b7c8d';
export const CAMPAIGN_STATUS_FIELD_IDENTIFIER =
  'b4c5d6e7-8f9a-4b1c-8d3e-4f5a6b7c8d9e';
export const CAMPAIGN_RECIPIENT_SOURCE_FIELD_IDENTIFIER =
  'c5d6e7f8-9a0b-4c2d-9e4f-5a6b7c8d9e0f';
export const CAMPAIGN_RECIPIENT_COUNT_FIELD_IDENTIFIER =
  'd6e7f8a9-0b1c-4d3e-af5a-6b7c8d9e0f1a';
export const CAMPAIGN_SENT_COUNT_FIELD_IDENTIFIER =
  'e7f8a9b0-1c2d-4e4f-8a6b-7c8d9e0f1a2b';
export const CAMPAIGN_FAILED_COUNT_FIELD_IDENTIFIER =
  'f8a9b0c1-2d3e-4f5a-9b7c-8d9e0f1a2b3c';
export const CAMPAIGN_SENT_AT_FIELD_IDENTIFIER =
  'a9b0c1d2-3e4f-4a6b-8c8d-9e0f1a2b3c4d';

// CampaignLog fields
export const LOG_RECIPIENT_EMAIL_FIELD_IDENTIFIER =
  'b0c1d2e3-4f5a-4b7c-8d9e-0f1a2b3c4d5e';
export const LOG_RECIPIENT_NAME_FIELD_IDENTIFIER =
  'c1d2e3f4-5a6b-4c8d-9e0f-1a2b3c4d5e6f';
export const LOG_STATUS_FIELD_IDENTIFIER =
  'd2e3f4a5-6b7c-4d9e-af1a-2b3c4d5e6f7a';
export const LOG_SENT_AT_FIELD_IDENTIFIER =
  'e3f4a5b6-7c8d-4e0f-8a2b-3c4d5e6f7a8b';
export const LOG_ERROR_FIELD_IDENTIFIER =
  'f4a5b6c7-8d9e-4f1a-9b3c-4d5e6f7a8b9c';

// Relation fields
export const CAMPAIGN_ON_LOG_FIELD_IDENTIFIER =
  'a5b6c7d8-9e0f-4a2b-8c4d-5e6f7a8b9c0d';
export const LOGS_ON_CAMPAIGN_FIELD_IDENTIFIER =
  'b6c7d8e9-0f1a-4b3c-8d5e-6f7a8b9c0d1e';

// Views
export const ALL_CAMPAIGNS_VIEW_IDENTIFIER =
  'c7d8e9f0-1a2b-4c4d-9e6f-7a8b9c0d1e2f';
export const ALL_CAMPAIGN_LOGS_VIEW_IDENTIFIER =
  'd8e9f0a1-2b3c-4d5e-af7a-8b9c0d1e2f3a';

// View field UUIDs
export const VIEW_FIELD_1_IDENTIFIER =
  'e9f0a1b2-3c4d-4e6f-8a8b-9c0d1e2f3a4b';
export const VIEW_FIELD_2_IDENTIFIER =
  'f0a1b2c3-4d5e-4f7a-8b9c-0d1e2f3a4b5c';
export const VIEW_FIELD_3_IDENTIFIER =
  'a1b2c3d4-5e6f-4a8b-9c0d-1e2f3a4b5c6e';
export const VIEW_FIELD_4_IDENTIFIER =
  'b2c3d4e5-6f7a-4b9c-8d1e-2f3a4b5c6d7f';
export const VIEW_FIELD_5_IDENTIFIER =
  'c3d4e5f6-7a8b-4c0d-9e2f-3a4b5c6d7e80';
export const VIEW_SORT_1_IDENTIFIER =
  'd4e5f6a7-8b9c-4d1e-af3a-4b5c6d7e8f91';
export const LOG_VIEW_FIELD_1_IDENTIFIER =
  'e5f6a7b8-9c0d-4e2f-8a4b-5c6d7e8f9a02';
export const LOG_VIEW_FIELD_2_IDENTIFIER =
  'f6a7b8c9-0d1e-4f3a-9b5c-6d7e8f9a0b13';
export const LOG_VIEW_FIELD_3_IDENTIFIER =
  'a7b8c9d0-1e2f-4a4b-8c6d-7e8f9a0b1c24';
export const LOG_VIEW_FIELD_4_IDENTIFIER =
  'b8c9d0e1-2f3a-4b5c-ad7e-8f9a0b1c2d35';
export const LOG_VIEW_FIELD_5_IDENTIFIER =
  'c9d0e1f2-3a4b-4c6d-8e8f-9a0b1c2d3e46';
export const LOG_VIEW_SORT_1_IDENTIFIER =
  'd0e1f2a3-4b5c-4d7e-8f9a-0b1c2d3e4f57';

// Navigation
export const EMAIL_CAMPAIGNS_FOLDER_IDENTIFIER =
  'e1f2a3b4-5c6d-4e8f-9a0b-1c2d3e4f5a68';
export const CAMPAIGNS_NAV_IDENTIFIER =
  'f2a3b4c5-6d7e-4f9a-8b1c-2d3e4f5a6b79';

// Logic functions
export const GET_RECIPIENTS_LF_IDENTIFIER =
  'a3b4c5d6-7e8f-4a0b-9c2d-3e4f5a6b7c8a';
export const SAVE_CAMPAIGN_LF_IDENTIFIER =
  'b4c5d6e7-8f9a-4b1c-8d3e-4f5a6b7c8d9b';
export const SEND_CAMPAIGN_LF_IDENTIFIER =
  'c5d6e7f8-9a0b-4c2d-9e4f-5a6b7c8d9e0c';
export const PREVIEW_CAMPAIGN_LF_IDENTIFIER =
  'd6e7f8a9-0b1c-4d3e-af5a-6b7c8d9e0f1d';
export const GET_CAMPAIGN_STATS_LF_IDENTIFIER =
  'e7f8a9b0-1c2d-4e4f-8a6b-7c8d9e0f1a2e';

// Front components
export const CALL_APP_ROUTE_FC_IDENTIFIER =
  'f8a9b0c1-2d3e-4f5a-9b7c-8d9e0f1a2b3f';
export const CAMPAIGN_DASHBOARD_FC_IDENTIFIER =
  'a9b0c1d2-3e4f-4a6b-8c8d-9e0f1a2b3c40';
export const CAMPAIGN_EDITOR_FC_IDENTIFIER =
  'b0c1d2e3-4f5a-4b7c-8d9e-0f1a2b3c4d51';
export const CAMPAIGN_DETAIL_FC_IDENTIFIER =
  'c1d2e3f4-5a6b-4c8d-9e0f-1a2b3c4d5e62';

// Page layout
export const EMAIL_CAMPAIGNS_PAGE_LAYOUT_IDENTIFIER =
  'd2e3f4a5-6b7c-4d9e-af1a-2b3c4d5e6f73';
export const CAMPAIGNS_TAB_IDENTIFIER =
  'e3f4a5b6-7c8d-4e0f-8a2b-3c4d5e6f7a84';
export const CAMPAIGNS_TAB_WIDGET_IDENTIFIER =
  'f4a5b6c7-8d9e-4f1a-9b3c-4d5e6f7a8b95';
export const EDITOR_TAB_IDENTIFIER =
  'a5b6c7d8-9e0f-4a2b-8c4d-5e6f7a8b9c06';
export const EDITOR_TAB_WIDGET_IDENTIFIER =
  'c7d8e9f0-1a2b-4c3d-9e5f-7a8b9c0d1e2f';
export const HISTORY_TAB_IDENTIFIER =
  'c7d8e9f0-1a2b-4c4d-9e6f-7a8b9c0d1e2a';
export const HISTORY_TAB_WIDGET_IDENTIFIER =
  'd8e9f0a1-2b3c-4d5e-af7a-8b9c0d1e2f3b';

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

// Deal views
export const ALL_DEALS_VIEW_IDENTIFIER =
  'c9e0a1b2-3d4f-4a5b-9c7d-8e9f0a1b2c3d';
export const DEALS_BY_STAGE_VIEW_IDENTIFIER =
  'd0f1b2c3-4e5a-4b6c-8d9e-9f0a1b2c3d4e';

// Deal fields (additional text fields)
export const DEAL_POINT_OF_CONTACT_FIELD_IDENTIFIER =
  '0b55bb33-58ba-4ff0-ad73-897036de8492';
export const DEAL_COMPANY_NAME_FIELD_IDENTIFIER =
  'f183ccbc-5f90-4b8f-88e6-22a01cab053e';

// Deal relation fields → native Twenty Person / Company objects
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

// Connect Email (Settings tab inside Dashboard page layout)
export const SETTINGS_TAB_IDENTIFIER =
  'a1b2c3d4-5e6f-4a8b-9c0d-e1f2a3b4c5d6';
export const SETTINGS_TAB_WIDGET_IDENTIFIER =
  'b2c3d4e5-6f7a-4b9c-8d1e-f2a3b4c5d6e7';
export const EMAIL_SETTINGS_FC_IDENTIFIER =
  'b55222f6-cf3f-4794-8b1b-b74561ad773a';

// Connect Email standalone page layout + nav
export const CONNECT_EMAIL_PAGE_LAYOUT_IDENTIFIER =
  'd1e2f3a4-5b6c-4d7e-8f9a-0b1c2d3e4f5a';
export const CONNECT_EMAIL_TAB_IDENTIFIER =
  'e2f3a4b5-6c7d-4e8f-9a0b-1c2d3e4f5a6b';
export const CONNECT_EMAIL_TAB_WIDGET_IDENTIFIER =
  'f3a4b5c6-7d8e-4f9a-8b1c-2d3e4f5a6b7c';
export const CONNECT_EMAIL_NAV_IDENTIFIER =
  'a4b5c6d7-8e9f-4a0b-9c2d-3e4f5a6b7c8d';

// ConnectedEmail object
export const CONNECTED_EMAIL_OBJECT_IDENTIFIER =
  'b5c6d7e8-9f0a-4b1c-8d2e-3f4a5b6c7d8e';
export const CONNECTED_EMAIL_ACCOUNT_NAME_FIELD_IDENTIFIER =
  'c6d7e8f9-0a1b-4c2d-9e3f-4a5b6c7d8e9f';
export const CONNECTED_EMAIL_ADDRESS_FIELD_IDENTIFIER =
  'd7e8f9a0-1b2c-4d3e-8f4a-5b6c7d8e9f0a';
export const CONNECTED_EMAIL_SMTP_HOST_FIELD_IDENTIFIER =
  'e8f9a0b1-2c3d-4e4f-9a5b-6c7d8e9f0a1b';
export const CONNECTED_EMAIL_SMTP_PORT_FIELD_IDENTIFIER =
  'f9a0b1c2-3d4e-4f5a-8b6c-7d8e9f0a1b2c';
export const CONNECTED_EMAIL_SMTP_USER_FIELD_IDENTIFIER =
  'a0b1c2d3-4e5f-4a6b-9c7d-8e9f0a1b2c3d';
export const CONNECTED_EMAIL_SMTP_PASS_FIELD_IDENTIFIER =
  'b1c2d3e4-5f6a-4b7c-8d9e-9f0a1b2c3d4e';
export const CONNECTED_EMAIL_IMAP_HOST_FIELD_IDENTIFIER =
  'c2d3e4f5-6a7b-4c8d-9e0f-0a1b2c3d4e5f';
export const CONNECTED_EMAIL_IMAP_PORT_FIELD_IDENTIFIER =
  'd3e4f5a6-7b8c-4d9e-8f1a-1b2c3d4e5f6a';
export const CONNECTED_EMAIL_PROVIDER_FIELD_IDENTIFIER =
  'e4f5a6b7-8c9d-4e0f-9a2b-2c3d4e5f6a7b';
export const CONNECTED_EMAIL_IS_ACTIVE_FIELD_IDENTIFIER =
  'f5a6b7c8-9d0e-4f1a-8b3c-3d4e5f6a7b8c';

// ConnectedEmail logic functions
export const GET_CONNECTED_EMAILS_LF_IDENTIFIER =
  'a6b7c8d9-0e1f-4a2b-9c4d-4e5f6a7b8c9d';
export const SAVE_CONNECTED_EMAIL_LF_IDENTIFIER =
  'b7c8d9e0-1f2a-4b3c-8d5e-5f6a7b8c9d0e';
export const TEST_CONNECTION_LF_IDENTIFIER =
  'c8d9e0f1-2a3b-4c4d-9e6f-6a7b8c9d0e1f';
export const SAVE_DRAFT_LF_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345678';

// Dashboard stats
export const GET_DASHBOARD_STATS_LF_IDENTIFIER =
  'f1e2d3c4-b5a6-4978-8c0d-1e2f3a4b5c6d';

// Standalone Dashboard page (top-level nav)
export const STANDALONE_DASHBOARD_PAGE_LAYOUT_IDENTIFIER =
  'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5e';
export const STANDALONE_DASHBOARD_TAB_IDENTIFIER =
  'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d7e';
export const STANDALONE_DASHBOARD_WIDGET_IDENTIFIER =
  'c3d4e5f6-a7b8-4c9d-ae1f-2a3b4c5d6e8f';
export const STANDALONE_DASHBOARD_NAV_IDENTIFIER =
  'd4e5f6a7-b8c9-4d0e-af2a-3b4c5d6e7f9a';

// Emails Sent page
export const LOG_SENDER_EMAIL_FIELD_IDENTIFIER =
  'd5e6f7a8-b9c0-4d1e-8f2a-3b4c5d6e7f8b';
export const LOG_SUBJECT_FIELD_IDENTIFIER =
  'e6f7a8b9-c0d1-4e2f-9a3b-4c5d6e7f8a9c';
export const LOG_CAMPAIGN_NAME_FIELD_IDENTIFIER =
  'f7a8b9c0-d1e2-4f3a-8b4c-5d6e7f8a9b0d';
export const EMAILS_SENT_TAB_IDENTIFIER =
  'a8b9c0d1-e2f3-4a4b-9c5d-6e7f8a9b0c1e';
export const EMAILS_SENT_TAB_WIDGET_IDENTIFIER =
  'b9c0d1e2-f3a4-4b5c-8d6e-7f8a9b0c1d2f';
export const EMAILS_SENT_FC_IDENTIFIER =
  'c0d1e2f3-a4b5-4c6d-9e7f-8a9b0c1d2e3a';
export const GET_SEND_LOGS_LF_IDENTIFIER =
  'e2f3a4b5-6c7d-4e8f-9a0b-1c2d3e4f5a6c';

// Leads feature
export const LEAD_LIST_OBJECT_IDENTIFIER =
  '05bd538d-cc56-48b7-9c9a-3f97b16e8c21';
export const LEAD_LIST_NAME_FIELD_IDENTIFIER =
  'cf994474-7300-4b69-b9ce-74f0340d349c';
export const LEAD_LIST_DESCRIPTION_FIELD_IDENTIFIER =
  '2b6b4a29-16a2-460c-a2c7-80e999ca0002';
export const LEAD_LIST_COLOR_FIELD_IDENTIFIER =
  'e5866973-34bf-4e00-a32b-ca4af74eaa7e';
export const LEAD_OBJECT_IDENTIFIER =
  'e45f88c9-8323-445e-a729-2468bb8300df';
export const LEAD_FIRST_NAME_FIELD_IDENTIFIER =
  '017503db-f986-41a7-9e1d-40ba29ad53eb';
export const LEAD_LAST_NAME_FIELD_IDENTIFIER =
  '5684d72c-424b-4c7a-92e0-0e6b029efe2f';
export const LEAD_EMAIL_FIELD_IDENTIFIER =
  '7f8ad43f-6c70-4527-8085-154825ee3449';
export const LEAD_PHONE_FIELD_IDENTIFIER =
  '223af235-0816-4ba6-ba49-5766dc6b79ed';
export const LEAD_COMPANY_FIELD_IDENTIFIER =
  'bc98c00e-0753-4833-bad3-0db550ca88a8';
export const LEAD_STATUS_FIELD_IDENTIFIER =
  '2186482c-cb66-4ddb-9aac-8637229001f0';
export const LEAD_URL_FIELD_IDENTIFIER =
  '06007253-3b69-4729-b63f-5fff8513400c';
export const LEAD_CATEGORY_FIELD_IDENTIFIER =
  'fb468f0b-40dc-4e9f-9cac-ca0122c39e1c';
export const LEAD_INTENT_FIELD_IDENTIFIER =
  '91773c92-1867-44b6-b8cd-b1c23f4081b0';
export const LEAD_FOUND_DATE_FIELD_IDENTIFIER =
  '35e3a0bd-f9f7-44cc-89de-2243b23a4aae';
export const LEAD_LIST_RELATION_FIELD_IDENTIFIER =
  '09fe75cc-7bf7-4408-9550-a2e3f7fdd9a9';
export const LEADS_ON_LIST_FIELD_IDENTIFIER =
  '001233ce-3237-4d09-9869-9411df7c6d92';
export const ALL_LEAD_LISTS_VIEW_IDENTIFIER =
  '901b64d7-401d-46f0-9f8d-7702a613d760';
export const ALL_LEADS_VIEW_IDENTIFIER =
  'cbbafe89-7f7b-45d2-a3a5-3a0c251994f1';
export const LEAD_LIST_VF1_IDENTIFIER =
  '2d4f675d-a863-4be7-af48-2d9a2ed49cdd';
export const LEAD_LIST_VF2_IDENTIFIER =
  'e928bd7d-07c4-4295-8bbc-bb8c2327a546';
export const LEAD_VF1_IDENTIFIER =
  '278973c7-f9e2-4082-8712-68cce8952453';
export const LEAD_VF2_IDENTIFIER =
  '8aa7cd0d-328e-44d5-bc70-ae6892ec4183';
export const LEAD_VF3_IDENTIFIER =
  '63a73d4f-2bd6-46f2-888c-c1291d1d9161';
export const LEAD_VF4_IDENTIFIER =
  '06813160-9fe4-42f7-a20c-9ede29796d73';
export const LEAD_VF5_IDENTIFIER =
  'efda7f5f-e9e7-454d-8532-23b89ba10c61';
export const LEADS_FOLDER_NAV_IDENTIFIER =
  '27d593e3-2325-4598-99a6-2f2bb3d34146';
export const LEAD_LISTS_NAV_IDENTIFIER =
  '59354257-a4bd-4be5-b531-948cc4c45b08';
export const ALL_LEADS_NAV_IDENTIFIER =
  '7cb1bdf5-926c-4cbf-a483-49ea4fc1a513';
export const GET_LEAD_GROUPS_LF_IDENTIFIER =
  '813be964-8c98-48bb-b6b2-ae5d65988584';
export const CREATE_LEAD_GROUP_LF_IDENTIFIER =
  'c9b6fed6-c8a6-4ccb-9919-cfc2ac93af04';
export const GET_LEADS_IN_GROUP_LF_IDENTIFIER =
  '5077deee-aaa9-4b27-9a0b-ef464aae0a4e';
export const CREATE_LEAD_LF_IDENTIFIER =
  'afc69dca-006a-4cef-9867-450f4b38e500';
export const LEADS_DASHBOARD_FC_IDENTIFIER =
  'e9948df3-69d3-4b0d-a6a6-ff6360806612';
export const LEADS_PAGE_LAYOUT_IDENTIFIER =
  '1e5815bf-429b-4eca-ad23-0841f2e25705';
export const LEADS_TAB_IDENTIFIER =
  'a4db7578-5f02-4e3f-8371-7b4a89a0bb9e';
export const LEADS_TAB_WIDGET_IDENTIFIER =
  'e28b87de-88bf-4aa7-a4c3-64985c5be3ad';
export const LEADS_SINGLE_NAV_IDENTIFIER =
  '2a3fe382-db52-417b-8fdf-0ae41d2335a9';

// LinkedIn Leads feature
export const LINKEDIN_LEAD_OBJECT_IDENTIFIER =
  'b1c2d3e4-f5a6-4b78-9cde-f0a1b2c3d4e5';
export const LINKEDIN_LEAD_URL_FIELD_IDENTIFIER =
  'c2d3e4f5-a6b7-4c89-abcd-e1f2a3b4c5d6';
export const LINKEDIN_LEAD_SNIPPET_FIELD_IDENTIFIER =
  'd3e4f5a6-b7c8-4d9a-bcde-f2a3b4c5d6e7';
export const LINKEDIN_LEAD_FOUND_DATE_FIELD_IDENTIFIER =
  'e4f5a6b7-c8d9-4eab-9cde-a3b4c5d6e7f8';
export const LINKEDIN_LEAD_STATUS_FIELD_IDENTIFIER =
  'f5a6b7c8-d9ea-4fbc-8def-b4c5d6e7f8a9';
export const LINKEDIN_LEAD_INTENT_FIELD_IDENTIFIER =
  'a6b7c8d9-eafb-4acd-9ef0-c5d6e7f8a9b0';
export const LINKEDIN_LEAD_CATEGORY_FIELD_IDENTIFIER =
  'b7c8d9ea-fbac-4bde-aef1-d6e7f8a9b0c1';
export const LINKEDIN_LEAD_PUSHED_FIELD_IDENTIFIER =
  'c8d9eafb-acbd-4cef-bf02-e7f8a9b0c1d2';

// LinkedIn logic functions
export const SEARCH_LINKEDIN_LF_IDENTIFIER =
  'd9eafbac-bdce-4df0-9013-f8a9b0c1d2e3';
export const VALIDATE_LINKEDIN_LF_IDENTIFIER =
  'eafbacbd-cedf-4e01-ab24-a9b0c1d2e3f4';
export const GET_LINKEDIN_LEADS_LF_IDENTIFIER =
  'fbacbdce-def0-4f12-bc35-b0c1d2e3f4a5';
export const PUSH_LINKEDIN_TO_CRM_LF_IDENTIFIER =
  'acbdcedf-ef01-4012-9d46-c1d2e3f4a5b6';

// LinkedIn front component + page layout + nav
export const LINKEDIN_LEADS_FC_IDENTIFIER =
  'bdcedfe0-f012-4123-ae57-d2e3f4a5b6c7';
export const LINKEDIN_LEADS_VIEW_IDENTIFIER =
  'cedfe0f1-0123-4234-bf68-e3f4a5b6c7d8';
export const LINKEDIN_LEADS_VF1_IDENTIFIER =
  'dfe0f102-1234-4345-9a79-f4a5b6c7d8e9';
export const LINKEDIN_LEADS_VF2_IDENTIFIER =
  'e0f10213-2345-4456-ab8a-a5b6c7d8e9f0';
export const LINKEDIN_LEADS_VF3_IDENTIFIER =
  'f1021324-3456-4567-bc9b-b6c7d8e9f0a1';
export const LINKEDIN_LEADS_VF4_IDENTIFIER =
  '02132435-4567-4678-9dac-c7d8e9f0a1b2';
export const LINKEDIN_LEADS_PAGE_LAYOUT_IDENTIFIER =
  '13243546-5678-4789-aebd-d8e9f0a1b2c3';
export const LINKEDIN_LEADS_TAB_IDENTIFIER =
  '24354657-6789-489a-bfce-e9f0a1b2c3d4';
export const LINKEDIN_LEADS_WIDGET_IDENTIFIER =
  '35465768-789a-49ab-9adf-f0a1b2c3d4e5';
export const LINKEDIN_LEADS_NAV_IDENTIFIER =
  '46576879-89ab-4abc-bb0e-a1b2c3d4e5f6';

// Google Places Bulk Leads feature
export const GOOGLE_PLACE_GRID_OBJECT_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345001';
export const GOOGLE_PLACE_GRID_CITY_NAME_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345002';
export const GOOGLE_PLACE_GRID_GRID_REF_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345003';
export const GOOGLE_PLACE_GRID_CENTER_LAT_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345004';
export const GOOGLE_PLACE_GRID_CENTER_LNG_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345005';
export const GOOGLE_PLACE_GRID_BOUNDS_NORTH_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345006';
export const GOOGLE_PLACE_GRID_BOUNDS_SOUTH_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345007';
export const GOOGLE_PLACE_GRID_BOUNDS_EAST_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345008';
export const GOOGLE_PLACE_GRID_BOUNDS_WEST_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345009';
export const GOOGLE_PLACE_GRID_STATUS_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345010';
export const GOOGLE_PLACE_GRID_PLACES_FOUND_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345011';

export const GOOGLE_PLACE_LEAD_OBJECT_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345012';
export const GOOGLE_PLACE_LEAD_NAME_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345013';
export const GOOGLE_PLACE_LEAD_ADDRESS_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345014';
export const GOOGLE_PLACE_LEAD_PHONE_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345015';
export const GOOGLE_PLACE_LEAD_WEBSITE_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345016';
export const GOOGLE_PLACE_LEAD_PLACE_ID_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345017';
export const GOOGLE_PLACE_LEAD_SEARCH_QUERY_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345018';
export const GOOGLE_PLACE_LEAD_CITY_NAME_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345019';
export const GOOGLE_PLACE_LEAD_CATEGORIES_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345020';
export const GOOGLE_PLACE_LEAD_STATUS_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345021';
export const GOOGLE_PLACE_LEAD_SCORE_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345022';
export const GOOGLE_PLACE_LEAD_SOLUTION_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345023';
export const GOOGLE_PLACE_LEAD_REPLACES_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345024';
export const GOOGLE_PLACE_LEAD_SUMMARY_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345025';
export const GOOGLE_PLACE_LEAD_PITCH_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345026';
export const GOOGLE_PLACE_LEAD_SAVINGS_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345027';
export const GOOGLE_PLACE_LEAD_AI_ANALYSIS_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345028';
export const GOOGLE_PLACE_LEAD_PUSHED_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345029';
export const GOOGLE_PLACE_LEAD_RATING_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345050';
export const GOOGLE_PLACE_LEAD_REVIEW_COUNT_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345051';
export const GOOGLE_PLACE_LEAD_MAPS_URL_FIELD_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345052';

// Google Places view
export const ALL_PLACE_LEADS_VIEW_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345030';
export const PLACE_LEADS_VF1_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345031';
export const PLACE_LEADS_VF2_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345032';
export const PLACE_LEADS_VF3_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345033';
export const PLACE_LEADS_VF4_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345034';
export const PLACE_LEADS_VF5_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345035';
export const PLACE_LEADS_VF6_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345036';

// Google Places logic functions
export const GET_CITY_GRIDS_LF_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345037';
export const SEARCH_PLACE_GRIDS_LF_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345038';
export const ANALYZE_PLACE_LEADS_LF_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345039';
export const PUSH_PLACES_TO_CRM_LF_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345040';
export const GET_PLACE_LEADS_LF_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345046';

// Google Places front component + page layout + nav
export const GOOGLE_PLACES_FC_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345041';
export const GOOGLE_PLACES_PAGE_LAYOUT_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345042';
export const GOOGLE_PLACES_TAB_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345043';
export const GOOGLE_PLACES_WIDGET_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345044';
export const GOOGLE_PLACES_NAV_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345045';

// Scaffold originals (keep for backward compat)
export const MAIN_PAGE_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER =
  '529f7fc9-ace1-4874-8208-450b63d1a484';
export const MAIN_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER =
  '16242d64-9428-406c-84ba-941fd0e51bd9';
export const MAIN_PAGE_LAYOUT_TAB_UNIVERSAL_IDENTIFIER =
  '0a328537-6a3c-4621-ad71-4832788703ca';
export const MAIN_PAGE_WIDGET_UNIVERSAL_IDENTIFIER =
  'cfa82e22-18af-4255-bcc4-d024523891e1';
export const MAIN_PAGE_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER =
  '3b416435-8796-463f-965a-b0754569326b';
