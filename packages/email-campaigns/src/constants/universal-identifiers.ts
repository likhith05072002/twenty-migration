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
  '- Multi-account sending via Microsoft Graph API',
  '- Save as Outlook Draft per recipient',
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
export const LOG_SENDER_EMAIL_FIELD_IDENTIFIER =
  'd5e6f7a8-b9c0-4d1e-8f2a-3b4c5d6e7f8b';
export const LOG_SUBJECT_FIELD_IDENTIFIER =
  'e6f7a8b9-c0d1-4e2f-9a3b-4c5d6e7f8a9c';
export const LOG_CAMPAIGN_NAME_FIELD_IDENTIFIER =
  'f7a8b9c0-d1e2-4f3a-8b4c-5d6e7f8a9b0d';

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
export const GET_SEND_LOGS_LF_IDENTIFIER =
  'e2f3a4b5-6c7d-4e8f-9a0b-1c2d3e4f5a6c';
export const SAVE_DRAFT_LF_IDENTIFIER =
  'a1b2c3d4-e5f6-4789-8abc-def012345678';

// Front components
export const CAMPAIGN_DASHBOARD_FC_IDENTIFIER =
  'a9b0c1d2-3e4f-4a6b-8c8d-9e0f1a2b3c40';
export const CAMPAIGN_EDITOR_FC_IDENTIFIER =
  'b0c1d2e3-4f5a-4b7c-8d9e-0f1a2b3c4d51';
export const CAMPAIGN_DETAIL_FC_IDENTIFIER =
  'c1d2e3f4-5a6b-4c8d-9e0f-1a2b3c4d5e62';
export const EMAIL_SETTINGS_FC_IDENTIFIER =
  'b55222f6-cf3f-4794-8b1b-b74561ad773a';
export const EMAILS_SENT_FC_IDENTIFIER =
  'c0d1e2f3-a4b5-4c6d-9e7f-8a9b0c1d2e3a';

// Page layouts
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
export const EMAILS_SENT_TAB_IDENTIFIER =
  'a8b9c0d1-e2f3-4a4b-9c5d-6e7f8a9b0c1e';
export const EMAILS_SENT_TAB_WIDGET_IDENTIFIER =
  'b9c0d1e2-f3a4-4b5c-8d6e-7f8a9b0c1d2f';

// Connect Email
export const SETTINGS_TAB_IDENTIFIER =
  'a1b2c3d4-5e6f-4a8b-9c0d-e1f2a3b4c5d6';
export const SETTINGS_TAB_WIDGET_IDENTIFIER =
  'b2c3d4e5-6f7a-4b9c-8d1e-f2a3b4c5d6e7';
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

// Dashboard
export const GET_DASHBOARD_STATS_LF_IDENTIFIER =
  'f1e2d3c4-b5a6-4978-8c0d-1e2f3a4b5c6d';
export const STANDALONE_DASHBOARD_PAGE_LAYOUT_IDENTIFIER =
  'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5e';
export const STANDALONE_DASHBOARD_TAB_IDENTIFIER =
  'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d7e';
export const STANDALONE_DASHBOARD_WIDGET_IDENTIFIER =
  'c3d4e5f6-a7b8-4c9d-ae1f-2a3b4c5d6e8f';
export const STANDALONE_DASHBOARD_NAV_IDENTIFIER =
  'd4e5f6a7-b8c9-4d0e-af2a-3b4c5d6e7f9a';

// Scaffold originals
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
