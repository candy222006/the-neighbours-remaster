export type AuthoredPhoneResponse = {
  id: string;
  label: string;
  followUp: string;
};

export type AuthoredPhoneConversation = {
  id: string;
  recipientId: string;
  recipientName: string;
  requiredFlags: readonly string[];
  requiredExactlyOneFlags?: readonly string[];
  message: string;
  responses: readonly AuthoredPhoneResponse[];
};

export const MEERA_C247_CONVERSATION: AuthoredPhoneConversation = {
  id: 'meera-c2-47',
  recipientId: 'meera',
  recipientName: 'Meera Iyer',
  requiredFlags: ['met-meera', 'c2-47-complete', 'c2-47-consent-respected'],
  requiredExactlyOneFlags: ['c2-47-private-folder', 'c2-47-crop-review', 'c2-47-ask-if-natural', 'c2-47-hold-unpublished'],
  message: 'I thought about that folder again. The uncertain print is still out of the public selection. I am glad I gave myself time instead of deciding just because someone was waiting for one.',
  responses: [
    {
      id: 'reassure',
      label: 'You didn\'t owe anyone an answer on the spot.',
      followUp: 'I think I needed to hear someone say it plainly. The uncertain print can stay out of the public selection until I am sure.'
    },
    {
      id: 'support-time',
      label: 'I\'m glad you took the time you needed.',
      followUp: 'Thank you. I am glad I let the decision wait until it felt like mine. That is enough for today.'
    }
  ]
};

export const AUTHORED_PHONE_CONVERSATIONS: readonly AuthoredPhoneConversation[] = [
  MEERA_C247_CONVERSATION
];
