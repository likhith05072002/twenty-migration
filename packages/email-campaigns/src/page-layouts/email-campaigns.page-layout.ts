import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

import {
  EMAIL_CAMPAIGNS_PAGE_LAYOUT_IDENTIFIER,
  CAMPAIGNS_TAB_IDENTIFIER,
  CAMPAIGNS_TAB_WIDGET_IDENTIFIER,
  CAMPAIGN_DASHBOARD_FC_IDENTIFIER,
  EDITOR_TAB_IDENTIFIER,
  EDITOR_TAB_WIDGET_IDENTIFIER,
  CAMPAIGN_EDITOR_FC_IDENTIFIER,
  HISTORY_TAB_IDENTIFIER,
  HISTORY_TAB_WIDGET_IDENTIFIER,
  CAMPAIGN_DETAIL_FC_IDENTIFIER,
  SETTINGS_TAB_IDENTIFIER,
  SETTINGS_TAB_WIDGET_IDENTIFIER,
  EMAIL_SETTINGS_FC_IDENTIFIER,
  EMAILS_SENT_TAB_IDENTIFIER,
  EMAILS_SENT_TAB_WIDGET_IDENTIFIER,
  EMAILS_SENT_FC_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: EMAIL_CAMPAIGNS_PAGE_LAYOUT_IDENTIFIER,
  name: 'Email Campaigns',
  type: 'STANDALONE_PAGE',
  tabs: [
    {
      universalIdentifier: CAMPAIGNS_TAB_IDENTIFIER,
      title: 'Campaigns',
      position: 0,
      icon: 'IconMail',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: CAMPAIGNS_TAB_WIDGET_IDENTIFIER,
          title: 'Campaign Dashboard',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier:
              CAMPAIGN_DASHBOARD_FC_IDENTIFIER,
          },
        },
      ],
    },
    {
      universalIdentifier: EDITOR_TAB_IDENTIFIER,
      title: 'Create Campaign',
      position: 1,
      icon: 'IconPencil',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: EDITOR_TAB_WIDGET_IDENTIFIER,
          title: 'Campaign Editor',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier:
              CAMPAIGN_EDITOR_FC_IDENTIFIER,
          },
        },
      ],
    },
    {
      universalIdentifier: HISTORY_TAB_IDENTIFIER,
      title: 'Send History',
      position: 2,
      icon: 'IconHistory',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: HISTORY_TAB_WIDGET_IDENTIFIER,
          title: 'Campaign Detail',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier:
              CAMPAIGN_DETAIL_FC_IDENTIFIER,
          },
        },
      ],
    },
    {
      universalIdentifier: SETTINGS_TAB_IDENTIFIER,
      title: 'Connect Email',
      position: 3,
      icon: 'IconPlugConnected',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: SETTINGS_TAB_WIDGET_IDENTIFIER,
          title: 'Connect Email',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: EMAIL_SETTINGS_FC_IDENTIFIER,
          },
        },
      ],
    },
    {
      universalIdentifier: EMAILS_SENT_TAB_IDENTIFIER,
      title: 'Emails Sent',
      position: 4,
      icon: 'IconChartBar',
      layoutMode: PageLayoutTabLayoutMode.GRID,
      widgets: [
        {
          universalIdentifier: EMAILS_SENT_TAB_WIDGET_IDENTIFIER,
          title: 'Emails Sent',
          type: 'FRONT_COMPONENT',
          gridPosition: { row: 0, column: 0, rowSpan: 18, columnSpan: 12 },
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: EMAILS_SENT_FC_IDENTIFIER,
          },
        },
      ],
    },
  ],
});
