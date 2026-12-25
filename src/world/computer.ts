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
