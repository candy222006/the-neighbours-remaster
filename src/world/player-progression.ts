export const PLAYER_SKILLS = [
  { id: 'cooking', label: 'Cooking', attribute: 'creativity' },
  { id: 'household', label: 'Household', attribute: 'discipline' },
  { id: 'technology', label: 'Technology', attribute: 'intelligence' },
  { id: 'gaming', label: 'Gaming', attribute: 'creativity' },
  { id: 'communication', label: 'Communication', attribute: 'confidence' },
  { id: 'empathy', label: 'Empathy', attribute: 'empathy' },
  { id: 'observation', label: 'Observation', attribute: 'perception' },
  { id: 'fitness', label: 'Fitness', attribute: 'physicality' },
  { id: 'gardening', label: 'Gardening', attribute: 'patience' },
  { id: 'self-care', label: 'Self-care', attribute: 'discipline' },
  { id: 'photography', label: 'Photography', attribute: 'creativity' },
  { id: 'financial-literacy', label: 'Financial literacy', attribute: 'intelligence' },
  { id: 'organisation', label: 'Organisation', attribute: 'discipline' },
  { id: 'pet-care', label: 'Pet care', attribute: 'empathy' },
  { id: 'endurance', label: 'Endurance', attribute: 'stamina' },
  { id: 'research', label: 'Research', attribute: 'intelligence' }
] as const;
export const PLAYER_ATTRIBUTES = [
  { id: 'creativity', label: 'Creativity' }, { id: 'discipline', label: 'Discipline' },
  { id: 'empathy', label: 'Empathy' }, { id: 'intelligence', label: 'Intelligence' },
  { id: 'perception', label: 'Perception' }, { id: 'physicality', label: 'Physicality' },
  { id: 'confidence', label: 'Confidence' }, { id: 'patience', label: 'Patience' },
  { id: 'stamina', label: 'Stamina' }
] as const;
export type PlayerSkillId = typeof PLAYER_SKILLS[number]['id'];
export type PlayerAttributeId = typeof PLAYER_ATTRIBUTES[number]['id'];
export type PlayerProgressionState = {
  level: number; experience: number; activitiesCompleted: number;
  skills: Record<PlayerSkillId, { level: number; experience: number }>;
  attributes: Record<PlayerAttributeId, number>;
  attributeExperience: Record<PlayerAttributeId, number>;
};
const activitySkills: Record<string, PlayerSkillId[]> = {
  'cook-something': ['cooking'], 'help-house': ['household', 'organisation'],
  'computer-time': ['technology', 'research'], 'gaming-time': ['gaming'],
  'family-call': ['communication', 'empathy'], 'daily-social': ['communication', 'empathy'],
  'walk-lane': ['fitness', 'observation'], 'green-walk': ['fitness', 'observation'],
  'lake-walk': ['fitness', 'observation'], 'square-visit': ['observation'],
  'browse-market-stalls': ['financial-literacy', 'observation'],
  'browse-market': ['financial-literacy', 'observation'],
  'evening-veranda': ['self-care', 'observation'], 'quiet-home': ['self-care'],
  'veranda-morning': ['self-care', 'observation'], 'tea-break': ['communication'],
  'settle-at-cafe': ['self-care'], 'freshen-up': ['self-care'],
  'pet-care': ['pet-care'], 'water-plants': ['gardening'],
  'green-path-water-channel': ['observation'], 'green-path-tree-canopy': ['observation'],
  'green-path-footbridge': ['observation'], 'square-noticeboard': ['observation'],
  'square-bench': ['self-care'], 'square-loop': ['fitness'],
  'lake-shoreline': ['observation'], 'lake-birdwatching': ['observation'],
  'lake-rest': ['self-care']
};
const clamp = (v: unknown, min: number, max: number, fallback: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.min(max, Math.floor(v))) : fallback;
export function createPlayerProgressionState(): PlayerProgressionState {
  const skills = {} as PlayerProgressionState['skills'];
  for (const item of PLAYER_SKILLS) skills[item.id] = { level: 1, experience: 0 };
  const attributes = {} as PlayerProgressionState['attributes'];
  const attributeExperience = {} as PlayerProgressionState['attributeExperience'];
  for (const item of PLAYER_ATTRIBUTES) { attributes[item.id] = 50; attributeExperience[item.id] = 0; }
  return { level: 1, experience: 0, activitiesCompleted: 0, skills, attributes, attributeExperience };
}
export function normalizePlayerProgressionState(value: unknown): PlayerProgressionState {
  const defaults = createPlayerProgressionState();
  if (!value || typeof value !== 'object') return defaults;
  const raw = value as Record<string, unknown>;
  const rawSkills = raw.skills && typeof raw.skills === 'object' ? raw.skills as Record<string, unknown> : {};
  const rawAttributes = raw.attributes && typeof raw.attributes === 'object' ? raw.attributes as Record<string, unknown> : {};
  const rawAttributeXp = raw.attributeExperience && typeof raw.attributeExperience === 'object' ? raw.attributeExperience as Record<string, unknown> : {};
  for (const item of PLAYER_SKILLS) {
    const entry = rawSkills[item.id];
    if (entry && typeof entry === 'object') {
      const progress = entry as Record<string, unknown>;
      defaults.skills[item.id] = { level: clamp(progress.level, 1, 100, 1), experience: clamp(progress.experience, 0, 999999, 0) };
    }
  }
  for (const item of PLAYER_ATTRIBUTES) {
    defaults.attributes[item.id] = clamp(rawAttributes[item.id], 1, 100, 50);
    defaults.attributeExperience[item.id] = clamp(rawAttributeXp[item.id], 0, 119, 0);
  }
  defaults.level = clamp(raw.level, 1, 100, 1);
  defaults.experience = clamp(raw.experience, 0, 99999999, 0);
  defaults.activitiesCompleted = clamp(raw.activitiesCompleted, 0, 999999, 0);
  return defaults;
}
export function awardPlayerActivityProgress(current: PlayerProgressionState, activityId: string): PlayerProgressionState {
  const ids = activitySkills[activityId];
  if (!ids) return current;
  const state = normalizePlayerProgressionState(current);
  const skills = { ...state.skills };
  const attributes = { ...state.attributes };
  const attributeExperience = { ...state.attributeExperience };
  for (const id of ids) {
    const skill = skills[id];
    const total = skill.experience + 12;
    const threshold = skill.level * 40 + 40;
    const gained = Math.min(100 - skill.level, Math.floor(total / threshold));
    skills[id] = { level: skill.level + gained, experience: total - gained * threshold };
    const attribute = PLAYER_SKILLS.find(item => item.id === id)!.attribute;
    const attributeTotal = attributeExperience[attribute] + 12;
    const attributeGains = Math.floor(attributeTotal / 120);
    attributeExperience[attribute] = attributeTotal % 120;
    attributes[attribute] = Math.min(100, attributes[attribute] + attributeGains);
  }
  const experience = state.experience + 12;
  return { ...state, level: Math.min(100, 1 + Math.floor(experience / 100)), experience,
    activitiesCompleted: Math.min(999999, state.activitiesCompleted + 1), skills, attributes, attributeExperience };
}
