export type ContactPlatform = 'instagram' | 'telegram' | 'email';

export interface ContactChannel {
  id: string;
  platform: ContactPlatform;
  labelKey: string;
  subtitleKey: string;
  handle: string;
  url: string;
  external: boolean;
  supportsCopy?: boolean;
  visible: boolean;
}

/**
 * Centralized Contact & Social Media Configuration.
 * Edit visibility or handles here without rewriting components.
 */
export const CONTACT_CONFIG: {
  channels: ContactChannel[];
  githubUrl: string | null;
} = {
  channels: [
    {
      id: 'instagram',
      platform: 'instagram',
      labelKey: 'contact.channel.instagram',
      subtitleKey: 'contact.channel.instagramSub',
      handle: '@ _abdu1boriy_12',
      url: 'https://www.instagram.com/_abdu1boriy_12/',
      external: true,
      visible: true,
    },
    {
      id: 'telegram-main',
      platform: 'telegram',
      labelKey: 'contact.channel.telegramMain',
      subtitleKey: 'contact.channel.telegramMainSub',
      handle: '@A_B_D_U_L_B_O_R',
      url: 'https://t.me/A_B_D_U_L_B_O_R',
      external: true,
      visible: true,
    },
    {
      id: 'telegram-second',
      platform: 'telegram',
      labelKey: 'contact.channel.telegramSecond',
      subtitleKey: 'contact.channel.telegramSecondSub',
      handle: '@night_silent_w',
      url: 'https://t.me/night_silent_w',
      external: true,
      visible: true,
    },
    {
      id: 'email',
      platform: 'email',
      labelKey: 'contact.channel.email',
      subtitleKey: 'contact.channel.emailSub',
      handle: 'dgehrg33@gmail.com',
      url: 'mailto:dgehrg33@gmail.com',
      external: false,
      supportsCopy: true,
      visible: true,
    },
  ],
  githubUrl: null,
};
