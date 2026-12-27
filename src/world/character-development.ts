export const ATTRIBUTE_DEFINITIONS = [
  { id: 'intelligence', label: 'Intelligence', description: 'Learning, reasoning and understanding.' },
  { id: 'physicality', label: 'Physicality', description: 'Strength, coordination and physical capability.' },
  { id: 'stamina', label: 'Stamina', description: 'Endurance and sustained effort.' },
  { id: 'charisma', label: 'Charisma', description: 'Expressiveness and social presence.' },
  { id: 'empathy', label: 'Empathy', description: 'Understanding other people and their feelings.' },
  { id: 'creativity', label: 'Creativity', description: 'Original thinking and imagination.' },
  { id: 'discipline', label: 'Discipline', description: 'Consistency, focus and self-management.' },
  { id: 'perception', label: 'Perception', description: 'Noticing details and reading situations.' },
  { id: 'confidence', label: 'Confidence', description: 'Self-assurance when facing new situations.' },
  { id: 'adaptability', label: 'Adaptability', description: 'Adjusting to unfamiliar situations.' },
  { id: 'emotional-intelligence', label: 'Emotional intelligence', description: 'Recognising and managing emotions.' }
] as const;

export const SKILL_DEFINITIONS = [
  { id: 'communication', label: 'Communication', attribute: 'charisma' },
  { id: 'listening', label: 'Active listening', attribute: 'emotional-intelligence' },
  { id: 'negotiation', label: 'Negotiation', attribute: 'charisma' },
  { id: 'cooking', label: 'Cooking', attribute: 'creativity' },
  { id: 'fitness', label: 'Fitness', attribute: 'physicality' },
  { id: 'academics', label: 'Academics', attribute: 'intelligence' },
  { id: 'technology', label: 'Technology', attribute: 'intelligence' },
  { id: 'photography', label: 'Photography', attribute: 'creativity' },
  { id: 'writing', label: 'Writing', attribute: 'intelligence' },
  { id: 'financial-literacy', label: 'Financial literacy', attribute: 'intelligence' },
  { id: 'first-aid', label: 'First aid', attribute: 'intelligence' },
  { id: 'gardening', label: 'Gardening', attribute: 'perception' },
  { id: 'household', label: 'Household skills', attribute: 'discipline' },
  { id: 'problem-solving', label: 'Problem solving', attribute: 'intelligence' },
  { id: 'observation', label: 'Observation', attribute: 'perception' },
  { id: 'time-management', label: 'Time management', attribute: 'discipline' },
  { id: 'organisation', label: 'Organisation', attribute: 'discipline' },
  { id: 'social-confidence', label: 'Social confidence', attribute: 'confidence' },
  { id: 'self-care', label: 'Self-care', attribute: 'discipline' },
  { id: 'crafting', label: 'Crafting', attribute: 'creativity' },
  { id: 'public-speaking', label: 'Public speaking', attribute: 'charisma' },
  { id: 'teamwork', label: 'Teamwork', attribute: 'empathy' },
  { id: 'leadership', label: 'Leadership', attribute: 'confidence' },
  { id: 'research', label: 'Research', attribute: 'intelligence' },
  { id: 'digital-literacy', label: 'Digital literacy', attribute: 'intelligence' },
  { id: 'baking', label: 'Baking', attribute: 'creativity' },
  { id: 'art-design', label: 'Art & design', attribute: 'creativity' },
  { id: 'language', label: 'Language', attribute: 'intelligence' },
  { id: 'cleaning', label: 'Cleaning', attribute: 'discipline' },
  { id: 'pet-care', label: 'Pet care', attribute: 'empathy' },
  { id: 'endurance', label: 'Endurance', attribute: 'stamina' },
  { id: 'adaptability', label: 'Adaptability', attribute: 'adaptability' }
] as const;

export const NEED_DEFINITIONS = [
  { id: 'hunger', label: 'Hunger', detail: 'How hungry Candy feels.', direction: 'low' },
  { id: 'thirst', label: 'Thirst', detail: 'How much water Candy needs.', direction: 'low' },
  { id: 'energy', label: 'Energy', detail: 'Available energy for the day.', direction: 'high' },
  { id: 'sleep', label: 'Rest', detail: 'How well-rested Candy feels.', direction: 'high' },
  { id: 'hygiene', label: 'Hygiene', detail: 'Personal cleanliness and freshness.', direction: 'high' },
  { id: 'social', label: 'Social', detail: 'Need for connection and company.', direction: 'high' },
  { id: 'fun', label: 'Leisure', detail: 'Need for enjoyable downtime.', direction: 'high' },
  { id: 'stress', label: 'Stress', detail: 'Accumulated pressure and tension.', direction: 'low' }
] as const;

export type AttributeId = typeof ATTRIBUTE_DEFINITIONS[number]['id'];
export type SkillId = typeof SKILL_DEFINITIONS[number]['id'];
export type NeedId = typeof NEED_DEFINITIONS[number]['id'];
export type AttributeBook = Record<AttributeId, number>;
export type SkillProgress = { level: number; xp: number };
export type SkillBook = Record<SkillId, SkillProgress>;
export type NeedBook = Record<NeedId, number>;

export type CharacterDevelopmentState = {
  level: number;
  experience: number;
  attributes: AttributeBook;
  attributeExperience: AttributeBook;
  skills: SkillBook;
  needs: NeedBook;
  activitiesCompleted: number;
};

const clamp = (value: number, min = 0, max = 100): number =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : min;

const attributeDefaults: AttributeBook = {
  intelligence: 50, physicality: 50, stamina: 50, charisma: 50, empathy: 50,
  creativity: 50, discipline: 50, perception: 50, confidence: 50, adaptability: 50,
  'emotional-intelligence': 50
};

const needDefaults: NeedBook = {
  hunger: 18, thirst: 14, energy: 82, sleep: 86, hygiene: 88, social: 62, fun: 65, stress: 16
};

export function createCharacterDevelopmentState(): CharacterDevelopmentState {
  const skills = {} as SkillBook;
  for (const skill of SKILL_DEFINITIONS) skills[skill.id] = { level: 1, xp: 0 };
  return {
    level: 1,
    experience: 0,
    attributes: { ...attributeDefaults },
    attributeExperience: Object.fromEntries(ATTRIBUTE_DEFINITIONS.map(item => [item.id, 0])) as AttributeBook,
    skills,
    needs: { ...needDefaults },
    activitiesCompleted: 0
  };
}

export function normalizeCharacterDevelopmentState(value: unknown): CharacterDevelopmentState {
  const defaults = createCharacterDevelopmentState();
  if (!value || typeof value !== 'object') return defaults;
  const raw = value as Record<string, unknown>;
  const rawAttributes = raw.attributes && typeof raw.attributes === 'object' ? raw.attributes as Record<string, unknown> : {};
  const rawAttributeXp = raw.attributeExperience && typeof raw.attributeExperience === 'object' ? raw.attributeExperience as Record<string, unknown> : {};
  const rawSkills = raw.skills && typeof raw.skills === 'object' ? raw.skills as Record<string, unknown> : {};
  const rawNeeds = raw.needs && typeof raw.needs === 'object' ? raw.needs as Record<string, unknown> : {};
  const attributes = { ...defaults.attributes };
  const attributeExperience = { ...defaults.attributeExperience };
  const skills = { ...defaults.skills };
  const needs = { ...defaults.needs };
  for (const item of ATTRIBUTE_DEFINITIONS) {
    const value = rawAttributes[item.id];
    const storedXp = rawAttributeXp[item.id];
    let attribute = typeof value === 'number' && Number.isFinite(value) ? Math.round(clamp(value, 1, 100)) : attributes[item.id];
    let xp = typeof storedXp === 'number' && Number.isFinite(storedXp) ? Math.floor(clamp(storedXp, 0, 999999)) : 0;
    while (attribute < 100 && xp >= 200) { attribute += 1; xp -= 200; }
    attributes[item.id] = attribute;
    attributeExperience[item.id] = xp;
  }
  for (const item of SKILL_DEFINITIONS) {
    const candidate = rawSkills[item.id];
    if (candidate && typeof candidate === 'object') {
      const progress = candidate as Record<string, unknown>;
      let level = typeof progress.level === 'number' && Number.isFinite(progress.level) ? Math.round(clamp(progress.level, 1, 100)) : 1;
      let xp = typeof progress.xp === 'number' && Number.isFinite(progress.xp) ? Math.floor(clamp(progress.xp, 0, 999999)) : 0;
      while (level < 100) {
        const threshold = 50 + level * 20;
        if (xp < threshold) break;
        xp -= threshold;
        level += 1;
      }
      skills[item.id] = { level, xp };
    }
  }
  for (const item of NEED_DEFINITIONS) {
    const value = rawNeeds[item.id];
    needs[item.id] = typeof value === 'number' && Number.isFinite(value) ? clamp(value) : needs[item.id];
  }
  const experience = Math.floor(clamp(Number(raw.experience ?? 0), 0, Number.MAX_SAFE_INTEGER));
  return {
    level: levelForExperience(experience),
    experience,
    attributes,
    attributeExperience,
    skills,
    needs,
    activitiesCompleted: Math.floor(clamp(Number(raw.activitiesCompleted ?? 0), 0, Number.MAX_SAFE_INTEGER))
  };
}

export function levelForExperience(experience: number): number {
  let level = 1;
  let remaining = Math.max(0, Math.floor(Number.isFinite(experience) ? experience : 0));
  while (level < 100) {
    const threshold = level * 100;
    if (remaining < threshold) break;
    remaining -= threshold;
    level += 1;
  }
  return level;
}

function awardExperience(state: CharacterDevelopmentState, amount: number): CharacterDevelopmentState {
  const experience = Math.min(Number.MAX_SAFE_INTEGER, state.experience + Math.max(0, Math.floor(amount)));
  return { ...state, experience, level: levelForExperience(experience) };
}

export function awardSkillExperience(
  state: CharacterDevelopmentState,
  skillId: SkillId,
  amount: number
): CharacterDevelopmentState {
  if (!SKILL_DEFINITIONS.some(skill => skill.id === skillId) || !Number.isSafeInteger(amount) || amount <= 0) return state;
  const skill = state.skills[skillId];
  let level = skill.level;
  let xp = skill.xp + amount;
  while (level < 100) {
    const threshold = 50 + level * 20;
    if (xp < threshold) break;
    xp -= threshold;
    level += 1;
  }
  const attributeId = SKILL_DEFINITIONS.find(item => item.id === skillId)!.attribute;
  const attributeExperience = { ...state.attributeExperience };
  let attribute = state.attributes[attributeId];
  attributeExperience[attributeId] += amount;
  while (attribute < 100 && attributeExperience[attributeId] >= 200) {
    attributeExperience[attributeId] -= 200;
    attribute += 1;
  }
  const next = awardExperience({
    ...state,
    attributes: { ...state.attributes, [attributeId]: attribute },
    attributeExperience,
    skills: { ...state.skills, [skillId]: { level, xp } }
  }, amount);
  return next;
}

export function adjustCharacterNeeds(
  state: CharacterDevelopmentState,
  changes: Partial<Record<NeedId, number>>
): CharacterDevelopmentState {
  const needs = { ...state.needs };
  for (const [key, delta] of Object.entries(changes) as [NeedId, number][]) {
    if (!NEED_DEFINITIONS.some(item => item.id === key) || !Number.isFinite(delta)) continue;
    needs[key] = clamp(needs[key] + delta);
  }
  return { ...state, needs };
}

export function advanceCharacterPeriod(state: CharacterDevelopmentState): CharacterDevelopmentState {
  return adjustCharacterNeeds(state, {
    hunger: 7,
    thirst: 9,
    energy: -8,
    sleep: -8,
    hygiene: -3,
    social: -2,
    fun: -2,
    stress: 3
  });
}

type ActivityReward = {
  skill: SkillId;
  xp: number;
  needs?: Partial<Record<NeedId, number>>;
};

const ACTIVITY_REWARDS: Record<string, ActivityReward[]> = {
  'cook-something': [{ skill: 'cooking', xp: 12, needs: { hunger: -24, thirst: -5, fun: 3 } }],
  'help-house': [{ skill: 'household', xp: 10, needs: { stress: -2 } }, { skill: 'organisation', xp: 4 }, { skill: 'cleaning', xp: 4 }],
  'computer-time': [{ skill: 'technology', xp: 8 }, { skill: 'writing', xp: 3 }],
  'gaming-time': [{ skill: 'problem-solving', xp: 4, needs: { fun: 18, stress: -4 } }],
  'family-call': [{ skill: 'communication', xp: 7, needs: { social: 20, stress: -4 } }, { skill: 'listening', xp: 3 }],
  'walk-lane': [{ skill: 'fitness', xp: 7, needs: { energy: -4, stress: -8 } }, { skill: 'endurance', xp: 3 }, { skill: 'observation', xp: 3 }],
  'green-walk': [{ skill: 'fitness', xp: 5, needs: { energy: -3, stress: -12 } }, { skill: 'endurance', xp: 3 }, { skill: 'observation', xp: 5 }],
  'lake-walk': [{ skill: 'fitness', xp: 5, needs: { energy: -3, stress: -10 } }, { skill: 'endurance', xp: 3 }, { skill: 'observation', xp: 4 }],
  'quiet-home': [{ skill: 'self-care', xp: 5, needs: { energy: 20, sleep: 16, stress: -12, fun: 4 } }],
  'veranda-morning': [{ skill: 'self-care', xp: 2, needs: { stress: -7, energy: 4 } }],
  'evening-veranda': [{ skill: 'self-care', xp: 2, needs: { stress: -8, energy: 3 } }],
  'tea-break': [{ skill: 'communication', xp: 3, needs: { thirst: -8, social: 8 } }],
  'browse-market': [{ skill: 'financial-literacy', xp: 3 }, { skill: 'observation', xp: 3 }],
  'visit-market': [{ skill: 'financial-literacy', xp: 2 }, { skill: 'observation', xp: 2 }],
  'visit-store': [{ skill: 'financial-literacy', xp: 2 }, { skill: 'communication', xp: 2 }],
  'visit-bakery': [{ skill: 'communication', xp: 2 }],
  'visit-cafe': [{ skill: 'communication', xp: 2 }],
  'visit-pharmacy': [{ skill: 'first-aid', xp: 1 }],
  'visit-clothing-store': [{ skill: 'financial-literacy', xp: 1 }],
  'ananya-garden': [{ skill: 'gardening', xp: 5 }, { skill: 'teamwork', xp: 2 }],
  'ananya-lane-cleanup': [{ skill: 'household', xp: 5 }, { skill: 'fitness', xp: 4 }, { skill: 'listening', xp: 2 }, { skill: 'teamwork', xp: 4 }, { skill: 'leadership', xp: 2 }],
  'freshen-up': [{ skill: 'self-care', xp: 5, needs: { hygiene: 35, stress: -2 } }],
  'sort-project-files': [{ skill: 'organisation', xp: 8 }, { skill: 'time-management', xp: 4 }, { skill: 'digital-literacy', xp: 4 }],
  'neighbourhood-map-notes': [{ skill: 'writing', xp: 8 }, { skill: 'observation', xp: 4 }, { skill: 'organisation', xp: 2 }],
  'photography-reference': [{ skill: 'photography', xp: 10 }, { skill: 'art-design', xp: 3 }, { skill: 'observation', xp: 4 }],
  'computer-article-monsoon-earth': [{ skill: 'research', xp: 6 }, { skill: 'academics', xp: 4 }],
  'computer-article-camera-exposure': [{ skill: 'research', xp: 4 }, { skill: 'photography', xp: 6 }],
  'computer-article-western-ghats-birds': [{ skill: 'research', xp: 5 }, { skill: 'observation', xp: 4 }],
  'home-rest': [{ skill: 'self-care', xp: 6, needs: { energy: 22, sleep: 18, stress: -12 } }],
  'home-listen': [{ skill: 'self-care', xp: 2, needs: { fun: 12, stress: -6 } }],
  'home-sit': [{ skill: 'self-care', xp: 2, needs: { stress: -8, energy: 3 } }]
};

export function completeCharacterActivity(
  state: CharacterDevelopmentState,
  activityId: string
): CharacterDevelopmentState {
  const rewards = ACTIVITY_REWARDS[activityId];
  if (!rewards) return state;
  let next: CharacterDevelopmentState = { ...state, activitiesCompleted: state.activitiesCompleted + 1 };
  for (const reward of rewards) {
    next = awardSkillExperience(next, reward.skill, reward.xp);
    if (reward.needs) next = adjustCharacterNeeds(next, reward.needs);
  }
  return next;
}


export function grantCharacterExperience(
  state: CharacterDevelopmentState,
  amount: number
): CharacterDevelopmentState {
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1_000_000) return state;
  return awardExperience(state, amount);
}

export function setCharacterAttribute(
  state: CharacterDevelopmentState,
  attributeId: AttributeId,
  value: number
): CharacterDevelopmentState {
  if (!ATTRIBUTE_DEFINITIONS.some(item => item.id === attributeId) || !Number.isSafeInteger(value) || value < 1 || value > 100) return state;
  return { ...state, attributes: { ...state.attributes, [attributeId]: value } };
}

export function setCharacterSkillLevel(
  state: CharacterDevelopmentState,
  skillId: SkillId,
  level: number
): CharacterDevelopmentState {
  if (!SKILL_DEFINITIONS.some(item => item.id === skillId) || !Number.isSafeInteger(level) || level < 1 || level > 100) return state;
  return { ...state, skills: { ...state.skills, [skillId]: { level, xp: 0 } } };
}

export function setCharacterNeed(
  state: CharacterDevelopmentState,
  needId: NeedId,
  value: number
): CharacterDevelopmentState {
  if (!NEED_DEFINITIONS.some(item => item.id === needId) || !Number.isSafeInteger(value) || value < 0 || value > 100) return state;
  return { ...state, needs: { ...state.needs, [needId]: value } };
}

export function activityRewardIds(): string[] {
  return Object.keys(ACTIVITY_REWARDS);
}
