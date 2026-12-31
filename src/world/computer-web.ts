export type ComputerWebsite = {
  id: string;
  name: string;
  address: string;
  category: string;
  description: string;
  pageIds: string[];
};

export type ComputerWebPage = {
  id: string;
  siteId: string;
  title: string;
  category: string;
  teaser: string;
  body: string;
  keywords: string[];
  relatedPageIds?: string[];
};

export const COMPUTER_WEBSITES: ComputerWebsite[] = [
  {
    id: 'harbour-town-notice',
    name: 'Harbour Town Noticeboard',
    address: 'notice.harbourtown.local',
    category: 'COMMUNITY',
    description: 'Community notices, public-service updates and useful local information.',
    pageIds: ['notice-community', 'notice-water', 'notice-library']
  },
  {
    id: 'green-coast-journal',
    name: 'The Green Coast Journal',
    address: 'journal.greencoast.local',
    category: 'NATURE & PLACES',
    description: 'Slow reads about coastal Karnataka, local ecology and the changing seasons.',
    pageIds: ['journal-monsoon', 'journal-wetlands']
  },
  {
    id: 'learnwell',
    name: 'Learnwell Open Lessons',
    address: 'learn.learnwell.local',
    category: 'LEARNING',
    description: 'Short, practical lessons you can read at your own pace.',
    pageIds: ['learn-digital-safety', 'learn-budgeting']
  },
  {
    id: 'townline-social',
    name: 'Townline',
    address: 'townline.local',
    category: 'SOCIAL',
    description: 'A small neighbourhood network for updates, conversations and the people you know.',
    pageIds: ['townline-feed']
  },
  {
    id: 'frame-by-frame',
    name: 'Frame by Frame',
    address: 'framebyframe.local',
    category: 'HOBBIES',
    description: 'Photography notes, creative exercises and beginner-friendly guides.',
    pageIds: ['frame-composition', 'frame-light']
  }
];

export const COMPUTER_WEB_PAGES: ComputerWebPage[] = [
  {
    id: 'notice-community', siteId: 'harbour-town-notice', title: 'This week around town',
    category: 'COMMUNITY UPDATE', teaser: 'A small collection of recurring community activities and public notices.',
    body: 'The reading room keeps its doors open for quiet study on weekday afternoons. The community garden welcomes visitors who want to learn about seasonal planting, and the riverside clean-up group meets when the weather allows. Check local noticeboards before setting out, since timings can change during the monsoon.\n\nIf you are new to the area, start with the public library and the weekly market. Both are easy places to learn what is happening without needing to know anybody beforehand.',
    keywords: ['town', 'community', 'events', 'library', 'garden', 'market'],
    relatedPageIds: ['notice-library', 'journal-wetlands']
  },
  {
    id: 'notice-water', siteId: 'harbour-town-notice', title: 'Understanding local water notices',
    category: 'PUBLIC INFORMATION', teaser: 'How to read a maintenance notice and where to check for revised updates.',
    body: 'Water-supply notices usually describe the affected area, the reason for maintenance and the expected service window. Treat a revised notice as the current one, and avoid relying on an old forwarded photograph when a newer sheet has been posted.\n\nFor household planning, keep a little drinking water aside when maintenance is announced. The schedule is an estimate rather than a promise, especially when heavy rain affects repair work.',
    keywords: ['water', 'maintenance', 'public', 'notice', 'household', 'supply'],
    relatedPageIds: ['notice-community']
  },
  {
    id: 'notice-library', siteId: 'harbour-town-notice', title: 'A guide to the public reading room',
    category: 'LOCAL DIRECTORY', teaser: 'Quiet study space, newspapers and a small lending shelf.',
    body: 'The reading room is intended for anyone who needs a quiet place to study, read a newspaper or work through a personal project. A small lending shelf is maintained by volunteers. Return borrowed books in good condition so the next reader can enjoy them too.\n\nVisitors are welcome to ask the desk volunteer about opening arrangements and community classes. The room is a shared space, so keep calls outside and leave the tables ready for the next person.',
    keywords: ['reading', 'library', 'study', 'books', 'learning'],
    relatedPageIds: ['learn-digital-safety', 'learn-budgeting']
  },
  {
    id: 'journal-monsoon', siteId: 'green-coast-journal', title: 'Living with the monsoon',
    category: 'FIELD NOTES', teaser: 'Small ways the rainy season changes everyday life along the coast.',
    body: 'The monsoon changes the pace of the coast. Paths become softer, familiar trees sound different in the rain, and plans often need a little flexibility. The season also replenishes ponds and streams that support a surprising amount of local life.\n\nA good monsoon walk is a patient one: choose a safe path, notice how the light changes, and leave wildlife undisturbed. Keep electronics protected and turn back when water rises across a route.',
    keywords: ['monsoon', 'rain', 'coast', 'weather', 'nature'],
    relatedPageIds: ['journal-wetlands', 'frame-light']
  },
  {
    id: 'journal-wetlands', siteId: 'green-coast-journal', title: 'Why small wetlands matter',
    category: 'NATURE', teaser: 'The quiet value of ponds, marshy edges and seasonal pools.',
    body: 'Small wetlands hold water after rain, provide feeding places for birds and insects, and help connect larger habitats. Even a modest pond can support a lively community of plants and animals.\n\nVisitors can help by keeping litter away from the water, observing birds from a distance and avoiding the removal of plants or animals. A few minutes of quiet observation often reveals more than a hurried walk.',
    keywords: ['wetland', 'pond', 'birds', 'nature', 'ecology', 'water'],
    relatedPageIds: ['journal-monsoon', 'notice-community']
  },
  {
    id: 'learn-digital-safety', siteId: 'learnwell', title: 'Everyday digital safety',
    category: 'DIGITAL LITERACY · 5 MIN', teaser: 'Simple habits for safer passwords, links and shared devices.',
    body: 'Use a different password for important accounts, and avoid sharing one-time codes with anyone. Before opening a link, check whether the address matches the service you expected. A message that creates panic or demands immediate action deserves a second look.\n\nOn a shared computer, sign out when you finish and avoid saving private credentials. Keep copies of important files in a place you can find again, and ask for help before installing unfamiliar software.',
    keywords: ['digital', 'safety', 'password', 'internet', 'privacy', 'technology'],
    relatedPageIds: ['learn-budgeting', 'notice-library']
  },
  {
    id: 'learn-budgeting', siteId: 'learnwell', title: 'A first monthly budget',
    category: 'LIFE SKILLS · 6 MIN', teaser: 'A straightforward way to plan essentials, flexible spending and savings.',
    body: 'Start by writing down the money you expect to receive during the month. List essential expenses first, such as food, transport and household needs. Then note flexible spending and any amount you want to set aside.\n\nA budget is a plan, not a punishment. Review it after a week and adjust the estimates when real costs differ. Small, consistent notes are more useful than a complicated spreadsheet you never open.',
    keywords: ['budget', 'money', 'finance', 'planning', 'saving'],
    relatedPageIds: ['learn-digital-safety']
  },
  {
    id: 'townline-feed', siteId: 'townline-social', title: 'Townline — neighbourhood updates',
    category: 'SOCIAL NETWORK', teaser: 'Updates and conversations from people around the neighbourhood.',
    body: 'Townline is a local social space for residents to share small updates, keep up with familiar faces and take part in conversations at their own pace. Posts appear when their story context becomes known; the site does not invent activity from people the player has not met.\n\nYour own updates are saved in this game slot and are visible across the phone and computer. They are not delivered to residents, and they do not trigger automatic replies or relationship changes. Likes, comments and read state are shared between both devices. Townline works offline as part of the neighbourhood computer.',
    keywords: ['social', 'townline', 'neighbourhood', 'posts', 'profiles', 'updates', 'people', 'comments'],
    relatedPageIds: ['notice-community', 'frame-composition']
  },
  {
    id: 'frame-composition', siteId: 'frame-by-frame', title: 'A simple guide to composition',
    category: 'PHOTOGRAPHY · 4 MIN', teaser: 'Use framing, visual weight and negative space to make a photograph clearer.',
    body: 'Composition is the arrangement of everything inside the frame. Before taking a photograph, decide what should attract attention first. Move distractions away from the edges, try leaving some breathing room around the subject and notice whether background lines lead the eye somewhere useful.\n\nThe rule of thirds can be a helpful starting point, but it is not a rule you must obey. Take a second frame from a different position and compare how the feeling changes.',
    keywords: ['photography', 'composition', 'camera', 'framing', 'creative'],
    relatedPageIds: ['frame-light', 'journal-monsoon']
  },
  {
    id: 'frame-light', siteId: 'frame-by-frame', title: 'Finding soft natural light',
    category: 'PHOTOGRAPHY · 5 MIN', teaser: 'Notice direction, contrast and reflected light before changing camera settings.',
    body: 'Soft light often appears when sunlight is filtered by clouds, shade or a bright surface reflecting light back onto a subject. It can make portraits and close-up details feel gentle because the transition between light and shadow is less abrupt.\n\nTry photographing the same subject in open sun and in nearby shade. Watch how the colours and shadows change. You do not need special equipment to learn to see light; a window and a little patience are enough.',
    keywords: ['light', 'photography', 'camera', 'natural', 'creative'],
    relatedPageIds: ['frame-composition', 'journal-monsoon']
  }
];

export function getComputerWebsite(siteId: string): ComputerWebsite | undefined {
  return COMPUTER_WEBSITES.find(site => site.id === siteId);
}

export function getComputerWebPage(pageId: string): ComputerWebPage | undefined {
  return COMPUTER_WEB_PAGES.find(page => page.id === pageId);
}

export function searchComputerWeb(query: string): ComputerWebPage[] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return [];
  const terms = normalized.split(/\s+/).filter(Boolean);
  return COMPUTER_WEB_PAGES.map(page => {
    const site = getComputerWebsite(page.siteId);
    const searchable = [page.title, page.category, page.teaser, page.body, ...page.keywords, site?.name ?? ''].join(' ').toLocaleLowerCase();
    const score = terms.reduce((total, term) => total + (searchable.includes(term) ? 1 : 0), 0);
    return { page, score };
  }).filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title))
    .map(result => result.page);
}

/** Keep only valid local-web read markers outside the general 500-flag retention window. */
export function retainComputerWebReadFlags(flags: readonly string[], retainedFlags: readonly string[]): string[] {
  const valid = new Set(COMPUTER_WEB_PAGES.map(page => 'computer-web-read:' + page.id));
  return [...new Set([...retainedFlags, ...flags.filter(flag => valid.has(flag))])];
}
