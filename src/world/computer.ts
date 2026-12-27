export type ComputerTask = {
  id: string;
  title: string;
  description: string;
  completionFlag: string;
  requiresFlag?: string;
};

export type ComputerArticle = {
  id: string;
  title: string;
  category: string;
  teaser: string;
  body: string;
  requiresFlag?: string;
};

export type ComputerFile = {
  id: string;
  name: string;
  kind: string;
  description: string;
  content: string;
  requiresFlag?: string;
};

export const COMPUTER_TASKS: ComputerTask[] = [
  {
    id: 'sort-project-files',
    title: 'Tidy the project folder',
    description: 'Give the files and notes from your personal project a sensible structure.',
    completionFlag: 'computer-task-files-sorted'
  },
  {
    id: 'neighbourhood-map-notes',
    title: 'Make a small neighbourhood reference',
    description: 'Write down the places you have visited and a few details worth remembering.',
    completionFlag: 'computer-task-neighbourhood-notes'
  },
  {
    id: 'photography-reference',
    title: 'Collect a few photography references',
    description: 'Save notes about light, framing and the photographs Meera has been talking about.',
    completionFlag: 'computer-task-photography-notes',
    requiresFlag: 'met-meera'
  }
];

export const COMPUTER_ARTICLES: ComputerArticle[] = [
  {
    id: 'monsoon-earth',
    title: 'Why the first rain smells different',
    category: 'SCIENCE · 4 MIN READ',
    teaser: 'A short explanation of petrichor, soil chemistry and the scent carried by the first monsoon showers.',
    body: 'The familiar smell after a dry spell is often called petrichor. It comes from a mixture of plant oils, compounds released by soil-dwelling microbes and the way raindrops disperse tiny particles into the air. The scent can feel especially strong after a long warm period, when those compounds have had time to accumulate. It is one of those ordinary things that becomes more interesting the longer you look at it.'
  },
  {
    id: 'camera-exposure',
    title: 'A practical note on camera exposure',
    category: 'PHOTOGRAPHY · 6 MIN READ',
    teaser: 'How shutter speed, aperture and ISO work together to shape a photograph.',
    body: 'Exposure is the amount of light recorded by the camera sensor. Aperture controls how wide the lens opening is, shutter speed controls how long light reaches the sensor, and ISO controls the sensor’s sensitivity. Changing one setting affects the others if you want to keep the same overall brightness. The useful part is not memorising numbers; it is learning what each choice does to motion, depth and noise.'
  },
  {
    id: 'western-ghats-birds',
    title: 'Birdlife along the Western Ghats',
    category: 'NATURE · 5 MIN READ',
    teaser: 'A beginner-friendly overview of the habitats and bird calls found in the region.',
    body: 'The Western Ghats contain a wide range of habitats, from wet evergreen forest to plantations, scrub and village edges. The birds you notice depend as much on the habitat and season as on the time of day. A useful first habit is to observe quietly, note the shape and call, and avoid approaching nests or feeding wild birds. A notebook and patience are often more useful than expensive equipment.'
  }
];

export const COMPUTER_FILES: ComputerFile[] = [
  {
    id: 'week-one-notes',
    name: 'week-one-notes.txt',
    kind: 'TEXT DOCUMENT',
    description: 'A few notes from the first week in town.',
    content: 'The house is quieter in the afternoon than I expected.\nRavi Stores is the easiest place to stop without planning anything.\nThe green path is worth walking slowly.\nRemember to ask Ajja about the old lake road.'
  },
  {
    id: 'project-outline',
    name: 'personal-project-outline.md',
    kind: 'PROJECT FILE',
    description: 'A small outline for the project you have been meaning to return to.',
    content: 'Goal: make one small, finished thing rather than ten unfinished ones.\nNext steps: organise the reference folder, write down the core idea, then build one working section.'
  },
  {
    id: 'photo-walk',
    name: 'photo-walk-notes.txt',
    kind: 'FIELD NOTES',
    description: 'A short note about light and framing from a walk with Meera.',
    content: 'Look for the light before choosing the subject.\nTry a wider frame before moving closer.\nThe reflections near the water channel changed quickly when the clouds moved.',
    requiresFlag: 'met-meera'
  }
];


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
  const terms = normalized.split(/\\s+/).filter(Boolean);
  return COMPUTER_WEB_PAGES.map(page => {
    const site = getComputerWebsite(page.siteId);
    const searchable = [page.title, page.category, page.teaser, page.body, ...page.keywords, site?.name ?? ''].join(' ').toLocaleLowerCase();
    const score = terms.reduce((total, term) => total + (searchable.includes(term) ? 1 : 0), 0);
    return { page, score };
  }).filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title))
    .map(result => result.page);
}
