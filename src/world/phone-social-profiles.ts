export type PhoneSocialProfile = {
  id: string;
  name: string;
  role: string;
  bio: string;
};

export const PLAYER_SOCIAL_PROFILE_ID = 'player';

export const PHONE_SOCIAL_PROFILES: readonly PhoneSocialProfile[] = [
  {
    id: 'ananya',
    name: 'Ananya Rao',
    role: 'Neighbour · Interior designer',
    bio: 'I like a room that knows what it is for. The rest can stay simple.'
  },
  {
    id: 'devika',
    name: 'Devika Menon',
    role: 'Neighbour · Legal consultant',
    bio: 'Clear words. Clean margins. Fewer things left unsaid.'
  },
  {
    id: 'meera',
    name: 'Meera Iyer',
    role: 'Neighbour · Photographer',
    bio: 'Usually looking twice before deciding what is worth keeping.'
  },
  {
    id: 'kavitha-nayak',
    name: 'Kavitha Nayak',
    role: 'Neighbour · Biology teacher',
    bio: 'Still learning from the questions people ask.'
  },
  {
    id: 'sandeep-nayak',
    name: 'Sandeep Nayak',
    role: 'Neighbour · Logistics manager',
    bio: 'A good route is the one that gets everyone where they need to go.'
  },
  {
    id: 'tara-nayak',
    name: 'Tara Nayak',
    role: 'Neighbour · College student',
    bio: 'Keeping time, finding the pause, starting again.'
  },
  {
    id: 'rohan-nayak',
    name: 'Rohan Nayak',
    role: 'Neighbour · College student',
    bio: 'Games, plans, and the occasional attempt to explain the rules properly.'
  },
  {
    id: 'isha-shetty',
    name: 'Isha Shetty',
    role: 'Neighbour · Visual communication student',
    bio: 'Trying to make the useful choice look like the obvious one.'
  }
];

const PROFILE_IDS_BY_NAME: Readonly<Record<string, string>> = {
  'Ananya': 'ananya',
  'Ananya Rao': 'ananya',
  'Devika': 'devika',
  'Devika Menon': 'devika',
  'Meera': 'meera',
  'Meera Iyer': 'meera',
  'Kavitha': 'kavitha-nayak',
  'Kavitha Nayak': 'kavitha-nayak',
  'Sandeep': 'sandeep-nayak',
  'Sandeep Nayak': 'sandeep-nayak',
  'Tara': 'tara-nayak',
  'Tara Nayak': 'tara-nayak',
  'Rohan': 'rohan-nayak',
  'Rohan Nayak': 'rohan-nayak',
  'Isha': 'isha-shetty',
  'Isha Shetty': 'isha-shetty'
};

const PLAYER_PROFILE: PhoneSocialProfile = {
  id: PLAYER_SOCIAL_PROFILE_ID,
  name: 'You',
  role: 'Your profile',
  bio: 'Your updates, saved only in this save.'
};

export function getPhoneSocialProfile(profileId: string): PhoneSocialProfile | null {
  if (profileId === PLAYER_SOCIAL_PROFILE_ID) return PLAYER_PROFILE;
  return PHONE_SOCIAL_PROFILES.find(profile => profile.id === profileId) ?? null;
}

export function getPhoneSocialProfileIdByName(authorName: string): string | null {
  return PROFILE_IDS_BY_NAME[authorName] ?? null;
}
