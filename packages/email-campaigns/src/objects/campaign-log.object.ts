import { defineObject, FieldType } from 'twenty-sdk/define';

import {
  CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  LOG_RECIPIENT_EMAIL_FIELD_IDENTIFIER,
  LOG_RECIPIENT_NAME_FIELD_IDENTIFIER,
  LOG_STATUS_FIELD_IDENTIFIER,
  LOG_SENT_AT_FIELD_IDENTIFIER,
  LOG_ERROR_FIELD_IDENTIFIER,
  LOG_SENDER_EMAIL_FIELD_IDENTIFIER,
  LOG_SUBJECT_FIELD_IDENTIFIER,
  LOG_CAMPAIGN_NAME_FIELD_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: CAMPAIGN_LOG_OBJECT_IDENTIFIER,
  nameSingular: 'campaignLog',
  namePlural: 'campaignLogs',
  labelSingular: 'Campaign Log',
  labelPlural: 'Campaign Logs',
  icon: 'IconList',
  labelIdentifierFieldMetadataUniversalIdentifier:
    LOG_RECIPIENT_EMAIL_FIELD_IDENTIFIER,
  fields: [
    {
      universalIdentifier: LOG_RECIPIENT_EMAIL_FIELD_IDENTIFIER,
      name: 'recipientEmail',
      type: FieldType.TEXT,
      label: 'Recipient Email',
      icon: 'IconAt',
    },
    {
      universalIdentifier: LOG_RECIPIENT_NAME_FIELD_IDENTIFIER,
      name: 'recipientName',
      type: FieldType.TEXT,
      label: 'Recipient Name',
      icon: 'IconUser',
    },
    {
      universalIdentifier: LOG_STATUS_FIELD_IDENTIFIER,
      name: 'status',
      type: FieldType.SELECT,
      label: 'Status',
      icon: 'IconCircleCheck',
      options: [
        { label: 'Sent', value: 'SENT', color: 'green', position: 0 },
        { label: 'Failed', value: 'FAILED', color: 'red', position: 1 },
        { label: 'Bounced', value: 'BOUNCED', color: 'orange', position: 2 },
      ],
    },
    {
      universalIdentifier: LOG_SENT_AT_FIELD_IDENTIFIER,
      name: 'sentAt',
      type: FieldType.DATE_TIME,
      label: 'Sent At',
      icon: 'IconClock',
    },
    {
      universalIdentifier: LOG_ERROR_FIELD_IDENTIFIER,
      name: 'error',
      type: FieldType.TEXT,
      label: 'Error',
      icon: 'IconAlertTriangle',
    },
    {
      universalIdentifier: LOG_SENDER_EMAIL_FIELD_IDENTIFIER,
      name: 'senderEmail',
      type: FieldType.TEXT,
      label: 'Sender Email',
      icon: 'IconSend',
    },
    {
      universalIdentifier: LOG_SUBJECT_FIELD_IDENTIFIER,
      name: 'subject',
      type: FieldType.TEXT,
      label: 'Subject',
      icon: 'IconMail',
    },
    {
      universalIdentifier: LOG_CAMPAIGN_NAME_FIELD_IDENTIFIER,
      name: 'campaignName',
      type: FieldType.TEXT,
      label: 'Campaign Name',
      icon: 'IconTag',
    },
  ],
});
