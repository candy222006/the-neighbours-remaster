import type { LocationId } from '../story/types';
import { isKnownTownLocation } from './places';

export const WORLD_DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'] as const;
export const WORLD_PERIODS = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'] as const;
export type WorldDay = typeof WORLD_DAYS[number];
export type WorldPeriod = typeof WORLD_PERIODS[number];

export type WorldState = {
  dayIndex: number;
  week: number;
  periodIndex: number;
  locationId: LocationId;
  started: boolean;
};

export type DailyActivity = {
  id: string;
  label: string;
  description: string;
  locationId: LocationId;
  periods: WorldPeriod[];
  requiresFlag?: string;
  blockedByFlag?: string;
  availableOnDayIndex?: number;
  days?: WorldDay[];
};

export type ScheduledPerson = {
  id: string;
  name: string;
  role: string;
  activity: string;
  locationId: LocationId;
  status: 'around' | 'busy';
  /** Exact room used when this resident's scheduled location is the grandparents' home. */
  homeRoomId?: string;
  requiresFlag?: string;
  blockedByFlag?: string;
  availableOnDayIndex?: number;
  blockedOnDayIndex?: number;
  days: WorldDay[];
  periods: WorldPeriod[];
};

export type VisiblePerson = Omit<ScheduledPerson, 'days' | 'periods' | 'requiresFlag' | 'blockedByFlag' | 'availableOnDayIndex' | 'blockedOnDayIndex'>;

export const DEFAULT_WORLD_STATE: WorldState = {
  dayIndex: 0,
  week: 1,
  periodIndex: 0,
  locationId: 'home',
  started: false
};

export const WORLD_ACTIVITIES: DailyActivity[] = [
  { id: 'veranda-morning', label: 'Spend a little time on the veranda', description: 'The house wakes up slowly. A ceiling fan turns overhead while the lane gathers its usual morning sounds.', locationId: 'home', periods: ['MORNING'] },
  { id: 'help-house', label: 'Lend a hand around the house', description: 'You help with a small household task. Ajji has already organised most of it, naturally, but she finds something useful for you to do.', locationId: 'home', periods: ['MORNING', 'AFTERNOON'] },
  { id: 'quiet-home', label: 'Take a quiet break at home', description: 'You settle into a comfortable corner of the house and let the day pass without needing to fill every minute.', locationId: 'home', periods: ['AFTERNOON', 'EVENING', 'NIGHT'] },
  { id: 'computer-time', label: 'Spend time at the computer', description: 'Work on a personal project, read something interesting or organise your files.', locationId: 'home', periods: ['AFTERNOON', 'EVENING', 'NIGHT'] },
  { id: 'gaming-time', label: 'Play a game for a while', description: 'Settle in for a few matches or try something different.', locationId: 'home', periods: ['EVENING', 'NIGHT'] },
  { id: 'cook-something', label: 'Make something simple to eat', description: 'Use what is already in the kitchen and make a meal for yourself.', locationId: 'home', periods: ['AFTERNOON', 'EVENING'] },
  { id: 'family-call', label: 'Call someone at home', description: 'Catch up with Amma, Appa, Nandini or Arjun.', locationId: 'home', periods: ['EVENING', 'NIGHT'] },
  { id: 'evening-veranda', label: 'Sit outside after the heat eases', description: 'The veranda catches the first hint of evening breeze. Somewhere nearby, a gate closes and a pressure cooker whistles.', locationId: 'home', periods: ['EVENING'] },
  { id: 'walk-lane', label: 'Walk along the neighbourhood lane', description: 'You take the familiar lane at an unhurried pace. Scooters pass, gates stand open and somebody is watering the plants.', locationId: 'lane', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'browse-market', label: 'Browse the morning market', description: 'Vegetable sellers call out their prices beneath canvas awnings. You take your time looking through the seasonal produce.', locationId: 'market', periods: ['MORNING'] },
  { id: 'visit-store', label: 'Stop at Ravi Stores', description: 'The ceiling fan hums above the biscuit jars. Ravi uncle recognises you and asks how the grandparents are doing.', locationId: 'provision', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'visit-bakery', label: 'Find Kavya’s Bakery for the first time', description: 'You have heard about the neighbourhood bakery. Set aside a little time to find it and see what has come out of the oven.', locationId: 'home', periods: ['MORNING', 'AFTERNOON', 'EVENING'], blockedByFlag: 'visited-bakery' },
  { id: 'browse-bakery-counter', label: 'Look through the fresh bakery trays', description: 'You take a moment to see what has come out of the oven and what might make a good snack for later.', locationId: 'bakery', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'visit-pharmacy', label: 'Find Sahana Pharmacy for the first time', description: 'You make a note to find the neighbourhood pharmacy and see where everyday essentials are kept.', locationId: 'home', periods: ['MORNING', 'AFTERNOON', 'EVENING'], blockedByFlag: 'visited-pharmacy' },
  { id: 'browse-pharmacy-shelves', label: 'Look through the everyday essentials', description: 'You check the labelled shelves and take a moment to find where the usual household items are kept.', locationId: 'pharmacy', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'visit-clothing-store', label: 'Find Mitra Garments for the first time', description: 'You have heard about a practical clothing shop nearby. Set aside time to find it and have a look around.', locationId: 'home', periods: ['MORNING', 'AFTERNOON', 'EVENING'], blockedByFlag: 'visited-clothing-store' },
  { id: 'visit-boutique', label: 'Find The Premium Boutique', description: 'You have heard about a small curated clothing showroom and set aside time to find it.', locationId: 'home', periods: ['MORNING', 'AFTERNOON', 'EVENING'], blockedByFlag: 'visited-boutique' },
  { id: 'browse-boutique', label: 'Browse the premium boutique collection', description: 'Take an unhurried look through the considered fabrics, refined cuts and complete outfits on display.', locationId: 'boutique', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'visit-barber-shop', label: 'Find the neighbourhood barber', description: 'You have been meaning to find a nearby barber. Set aside a little time to locate the shop and look over its grooming services.', locationId: 'home', periods: ['MORNING', 'AFTERNOON', 'EVENING'], blockedByFlag: 'visited-barber-shop' },
  { id: 'browse-barber-menu', label: 'Look through the barber’s service menu', description: 'You take a moment to consider the straightforward grooming services on offer.', locationId: 'barber-shop', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'browse-clothing-racks', label: 'Browse the clothing racks', description: 'You look through the folded everyday pieces and consider whether anything would be useful for the week.', locationId: 'clothing-store', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'visit-market', label: 'Find the morning market for the first time', description: 'You have heard about the produce market and set aside time to find the stalls beneath the canvas awnings.', locationId: 'home', periods: ['MORNING', 'AFTERNOON'], blockedByFlag: 'visited-market' },
  { id: 'browse-market-stalls', label: 'Browse the market stalls', description: 'You take your time looking through the seasonal produce and checking what has arrived today.', locationId: 'market', periods: ['MORNING', 'AFTERNOON'] },
  { id: 'visit-cafe', label: 'Find The Corner Café for the first time', description: 'You have heard about a small café nearby and decide to find it for yourself.', locationId: 'home', periods: ['MORNING', 'AFTERNOON', 'EVENING'], blockedByFlag: 'visited-cafe' },
  { id: 'settle-at-cafe', label: 'Settle at a window table', description: 'You choose a quiet table by the window and take a breather while the neighbourhood carries on outside.', locationId: 'cafe', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'tea-break', label: 'Have tea at the old junction', description: 'A steel tumbler arrives warm. The regulars are halfway through a discussion that began before you got there.', locationId: 'tea', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'green-walk', label: 'Walk beneath the trees', description: 'The green path follows a narrow water channel. The shade changes as the breeze moves through the branches.', locationId: 'green-path', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'square-visit', label: 'Spend time at the town square', description: 'A few people occupy the benches. The noticeboard carries fresh paper among older, sun-faded announcements.', locationId: 'square', periods: ['MORNING', 'AFTERNOON', 'EVENING'] },
  { id: 'visit-mall', label: 'Find Greenway Mall', description: 'You have heard about a small indoor shopping centre in town and set aside time to find the entrance.', locationId: 'home', periods: ['MORNING', 'AFTERNOON', 'EVENING'], blockedByFlag: 'visited-mall' },
  { id: 'mall-matinee', label: 'Catch a matinee screening · ₹150', description: 'Settle into the small cinema for a screening and a comfortable break from the afternoon heat.', locationId: 'mall', periods: ['MORNING', 'AFTERNOON'], requiresFlag: 'visited-mall' },
  { id: 'mall-arcade-session', label: 'Spend time at the arcade · ₹80', description: 'Try a few rounds on the small arcade floor. The machines are cheerful, the games are quick and there is no pressure to stay.', locationId: 'mall', periods: ['AFTERNOON', 'EVENING'], requiresFlag: 'visited-mall' },
  { id: 'mall-atrium-browse', label: 'Browse the mall atrium', description: 'Take an unhurried look around the open atrium and its window displays before heading back out.', locationId: 'mall', periods: ['MORNING', 'AFTERNOON', 'EVENING'], requiresFlag: 'visited-mall' },
  { id: 'mall-bookshop-browse', label: 'Browse the little bookshop', description: 'Look through the shelves of paperbacks, travel writing and local-interest books. The quiet corner has a chair by the window.', locationId: 'mall', periods: ['MORNING', 'AFTERNOON'], requiresFlag: 'visited-mall' },
  { id: 'mall-rooftop-garden', label: 'Take a breather in the rooftop garden', description: 'Step into the open-air garden above the atrium. Potted plants soften the edges of town, and the breeze makes it a pleasant place to pause.', locationId: 'mall', periods: ['AFTERNOON', 'EVENING'], requiresFlag: 'visited-mall' },
  { id: 'mall-photo-booth', label: 'Take a photo-booth strip · ₹60', description: 'Pick a simple backdrop and keep a little printed strip from the afternoon.', locationId: 'mall', periods: ['MORNING', 'AFTERNOON', 'EVENING'], requiresFlag: 'visited-mall' },
  { id: 'mall-craft-workshop', label: 'Join a small craft workshop · ₹120', description: 'Try a beginner-friendly hands-on craft session and make a small keepsake to take home.', locationId: 'mall', periods: ['MORNING', 'AFTERNOON'], requiresFlag: 'visited-mall' },
  { id: 'mall-mini-bowling', label: 'Play a few frames of mini bowling · ₹100', description: 'A compact lane offers a few relaxed frames without turning the outing into a whole-day event.', locationId: 'mall', periods: ['AFTERNOON', 'EVENING'], requiresFlag: 'visited-mall' },
  { id: 'lake-walk', label: 'Walk beside the lake', description: 'The water shifts between green and grey beneath the trees. A few walkers follow the path around the bank.', locationId: 'lake', periods: ['MORNING', 'EVENING'] },
  { id: 'visit-boathouse', label: 'Find the lakeside boathouse', description: 'You have noticed a few rowboats near the reeds and set aside time to find the small landing.', locationId: 'home', periods: ['MORNING', 'AFTERNOON'], blockedByFlag: 'visited-boathouse' },
  { id: 'boat-shoreline-loop', label: 'Row a quiet shoreline loop · ₹80', description: 'Follow the sheltered edge of the lake at an easy pace, with reeds and tree reflections close by.', locationId: 'boathouse', periods: ['MORNING', 'AFTERNOON'], requiresFlag: 'visited-boathouse' },
  { id: 'boat-reed-bed-drift', label: 'Drift quietly near the reeds · ₹100', description: 'Let the boat move slowly along the reed beds and look out for birds at the water’s edge.', locationId: 'boathouse', periods: ['MORNING', 'AFTERNOON'], requiresFlag: 'visited-boathouse' },
  { id: 'boat-lake-circuit', label: 'Take the longer lake circuit · ₹140', description: 'Row a little farther across the sheltered water before returning to the landing.', locationId: 'boathouse', periods: ['MORNING', 'AFTERNOON'], requiresFlag: 'visited-boathouse' },
  { id: 'ananya-garden', label: 'Visit the garden next door', description: 'You stop by the garden gate. A visit is welcome when Ananya is around; otherwise, you leave the family to its day.', locationId: 'ananya', periods: ['MORNING', 'AFTERNOON', 'EVENING'], requiresFlag: 'met-ananya' },
  { id: 'ananya-lane-cleanup', label: 'Join the neighbours for the lane clean-up', description: 'A few neighbours have gathered with gloves, bags and drinking water. Ananya is there, helping organise the morning.', locationId: 'lane', periods: ['MORNING'], days: ['SATURDAY'], requiresFlag: 'objective:ananya-lane-cleanup:accepted', availableOnDayIndex: 12, blockedByFlag: 'ananya-lane-cleanup-complete' }
];

const weekdays = WORLD_DAYS.slice(0, 5);
const allDays = [...WORLD_DAYS];

export const WEEKLY_SCHEDULE: ScheduledPerson[] = [
  { id: 'nikhil-cafe-owner', name: 'Nikhil', role: 'Café owner', activity: 'Preparing the coffee machine and setting out the morning menu', locationId: 'cafe', status: 'around', days: allDays, periods: ['MORNING'] },
  { id: 'nikhil-cafe-owner', name: 'Nikhil', role: 'Café owner', activity: 'Serving customers and checking the window tables', locationId: 'cafe', status: 'around', days: allDays, periods: ['AFTERNOON'] },
  { id: 'nikhil-cafe-owner', name: 'Nikhil', role: 'Café owner', activity: 'Wiping the tables and preparing to close', locationId: 'cafe', status: 'busy', days: allDays, periods: ['EVENING'] },
  { id: 'ramesh-market-vendor', name: 'Ramesh', role: 'Produce seller', activity: 'Arranging fruit and vegetables from the morning delivery', locationId: 'market', status: 'around', days: allDays, periods: ['MORNING'] },
  { id: 'leela-market-vendor', name: 'Leela', role: 'Greens and spice seller', activity: 'Sorting greens and preparing the spice baskets', locationId: 'market', status: 'around', days: allDays, periods: ['MORNING'] },
  { id: 'ramesh-market-vendor', name: 'Ramesh', role: 'Produce seller', activity: 'Serving customers and weighing produce', locationId: 'market', status: 'around', days: allDays, periods: ['AFTERNOON'] },
  { id: 'leela-market-vendor', name: 'Leela', role: 'Greens and spice seller', activity: 'Packing the last bundles and checking the stall', locationId: 'market', status: 'busy', days: allDays, periods: ['AFTERNOON'] },
  { id: 'sahana-pharmacist', name: 'Sahana', role: 'Pharmacist', activity: 'Arranging everyday essentials and checking the shelves', locationId: 'pharmacy', status: 'around', days: allDays, periods: ['MORNING'] },
  { id: 'sahana-pharmacist', name: 'Sahana', role: 'Pharmacist', activity: 'Helping customers find products and read packaging', locationId: 'pharmacy', status: 'around', days: allDays, periods: ['AFTERNOON'] },
  { id: 'sahana-pharmacist', name: 'Sahana', role: 'Pharmacist', activity: 'Checking stock and preparing to close the counter', locationId: 'pharmacy', status: 'busy', days: allDays, periods: ['EVENING'] },
  { id: 'kavya-baker', name: 'Kavya', role: 'Baker', activity: 'Arranging the fresh morning trays and checking the ovens', locationId: 'bakery', status: 'around', days: allDays, periods: ['MORNING'] },
  { id: 'kavya-baker', name: 'Kavya', role: 'Baker', activity: 'Serving customers and preparing the next small batch', locationId: 'bakery', status: 'around', days: allDays, periods: ['AFTERNOON'] },
  { id: 'kavya-baker', name: 'Kavya', role: 'Baker', activity: 'Wiping down the counter and packing the last orders', locationId: 'bakery', status: 'busy', days: allDays, periods: ['EVENING'] },
  { id: 'ajja', name: 'Srinivasa (Ajja)', role: 'Retired', activity: 'Reading the paper and keeping an eye on the lane', locationId: 'home', status: 'around', homeRoomId: 'living-room', days: allDays, periods: ['MORNING'] },
  { id: 'ajja', name: 'Srinivasa (Ajja)', role: 'Retired', activity: 'Taking his usual walk by the lake', locationId: 'lake', status: 'around', days: ['MONDAY', 'WEDNESDAY', 'FRIDAY', 'SUNDAY'], periods: ['AFTERNOON'] },
  { id: 'ajja', name: 'Srinivasa (Ajja)', role: 'Retired', activity: 'Attending the established Lake Lights Evening with Saraswathi', locationId: 'lake', status: 'around', days: ['SUNDAY'], periods: ['EVENING'], availableOnDayIndex: 13 },
  { id: 'ajji', name: 'Saraswathi (Ajji)', role: 'Homemaker', activity: 'Attending the established Lake Lights Evening with Srinivasa', locationId: 'lake', status: 'around', days: ['SUNDAY'], periods: ['EVENING'], availableOnDayIndex: 13 },
  { id: 'ajja', name: 'Srinivasa (Ajja)', role: 'Retired', activity: 'Listening to the radio on the veranda', locationId: 'home', status: 'around', homeRoomId: 'veranda', days: allDays, periods: ['EVENING'], blockedOnDayIndex: 13 }
  { id: 'ajja', name: 'Srinivasa (Ajja)', role: 'Retired', activity: 'Settling in for the night', locationId: 'home', status: 'busy', homeRoomId: 'bedroom', days: allDays, periods: ['NIGHT'] },
  { id: 'ajja', name: 'Srinivasa (Ajja)', role: 'Retired', activity: 'Reading or tending to a small repair at home', locationId: 'home', status: 'busy', homeRoomId: 'living-room', days: ['TUESDAY', 'THURSDAY', 'SATURDAY'], periods: ['AFTERNOON'] },
  { id: 'ajji', name: 'Saraswathi (Ajji)', role: 'Homemaker', activity: 'Preparing breakfast and sorting out the day', locationId: 'home', status: 'around', homeRoomId: 'kitchen', days: allDays, periods: ['MORNING'] },
  { id: 'ajji', name: 'Saraswathi (Ajji)', role: 'Homemaker', activity: 'Picking up groceries and household supplies', locationId: 'market', status: 'around', days: ['TUESDAY', 'THURSDAY', 'SATURDAY'], periods: ['AFTERNOON'] },
  { id: 'ajji', name: 'Saraswathi (Ajji)', role: 'Homemaker', activity: 'Watering the plants before dinner', locationId: 'home', status: 'around', homeRoomId: 'garden', days: allDays, periods: ['EVENING'], blockedOnDayIndex: 13 }
  { id: 'ajji', name: 'Saraswathi (Ajji)', role: 'Homemaker', activity: 'Finishing the last small chores before bed', locationId: 'home', status: 'busy', homeRoomId: 'kitchen', days: allDays, periods: ['NIGHT'] },
  { id: 'ajji', name: 'Saraswathi (Ajji)', role: 'Homemaker', activity: 'Sorting household things at home', locationId: 'home', status: 'busy', homeRoomId: 'dining-room', days: ['MONDAY', 'WEDNESDAY', 'FRIDAY', 'SUNDAY'], periods: ['AFTERNOON'] },
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'At home reviewing a client-room arrangement', locationId: 'ananya', status: 'around', days: ['TUESDAY'], periods: ['MORNING'], availableOnDayIndex: 15, blockedByFlag: 'met-ananya' },
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Taking a short break between client calls', locationId: 'ananya', status: 'around', homeRoomId: 'living-room', days: ['TUESDAY', 'FRIDAY'], periods: ['MORNING'], requiresFlag: 'met-ananya' }
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Picking up household groceries and a few samples for the square', locationId: 'market', status: 'around', days: ['THURSDAY'], periods: ['MORNING'] }
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Collecting samples and supplies for a client project', locationId: 'market', status: 'busy', days: weekdays, periods: ['AFTERNOON'], requiresFlag: 'met-ananya' },
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Back home with her family', locationId: 'ananya', status: 'busy', homeRoomId: 'living-room', days: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY'], periods: ['EVENING'], requiresFlag: 'met-ananya' },
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Stopping for a quick tea after school pickup before heading home', locationId: 'tea', status: 'around', days: ['FRIDAY'], periods: ['EVENING'], requiresFlag: 'met-ananya' },
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Helping coordinate the weekend community work', locationId: 'square', status: 'around', days: ['SATURDAY'], periods: ['MORNING'], requiresFlag: 'met-ananya', blockedOnDayIndex: 12, blockedByFlag: 'objective:ananya-lane-cleanup:accepted' },
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Helping coordinate the weekend community work', locationId: 'square', status: 'around', days: ['SATURDAY'], periods: ['AFTERNOON'], requiresFlag: 'met-ananya' },
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Organising the lane clean-up and keeping the supplies moving', locationId: 'lane', status: 'around', days: ['SATURDAY'], periods: ['MORNING'], requiresFlag: 'objective:ananya-lane-cleanup:accepted', availableOnDayIndex: 12, blockedByFlag: 'ananya-lane-cleanup-complete' },
  { id: 'ananya', name: 'Ananya Rao', role: 'Interior designer', activity: 'Keeping Sunday for home and family', locationId: 'ananya', status: 'busy', homeRoomId: 'family-room', days: ['SUNDAY'], periods: ['MORNING', 'AFTERNOON', 'EVENING'], requiresFlag: 'met-ananya' },
  { id: 'meera', name: 'Meera Iyer', role: 'Freelance photographer', activity: 'Looking for details and good natural light', locationId: 'green-path', status: 'around', days: ['MONDAY', 'WEDNESDAY', 'FRIDAY', 'SUNDAY'], periods: ['MORNING'] }
  { id: 'meera', name: 'Meera Iyer', role: 'Freelance photographer', activity: 'Photographing the footbridge while the afternoon light is soft', locationId: 'green-path', status: 'busy', days: weekdays, periods: ['AFTERNOON'], requiresFlag: 'met-meera' },
  { id: 'meera', name: 'Meera Iyer', role: 'Freelance photographer', activity: 'Stopping for tea after packing her camera', locationId: 'tea', status: 'around', days: ['TUESDAY', 'THURSDAY', 'SATURDAY'], periods: ['EVENING'], requiresFlag: 'met-meera' },
  { id: 'meera', name: 'Meera Iyer', role: 'Freelance photographer', activity: 'Documenting the community activity', locationId: 'square', status: 'around', days: ['SATURDAY'], periods: ['MORNING', 'AFTERNOON'], requiresFlag: 'met-meera' },
  { id: 'devika', name: 'Devika Menon', role: 'Legal consultant', activity: 'Handling a quick personal errand before her first client call', locationId: 'market', status: 'busy', days: ['TUESDAY', 'FRIDAY'], periods: ['MORNING'], requiresFlag: 'met-devika' },
  { id: 'devika', name: 'Devika Menon', role: 'Legal consultant', activity: 'Taking a short break between household errands', locationId: 'market', status: 'around', days: ['THURSDAY'], periods: ['MORNING'], requiresFlag: 'met-devika' },
  { id: 'devika', name: 'Devika Menon', role: 'Legal consultant', activity: 'Finishing a market errand and collecting a late lunch', locationId: 'market', status: 'busy', days: weekdays, periods: ['AFTERNOON'], requiresFlag: 'met-devika' },
  { id: 'devika', name: 'Devika Menon', role: 'Legal consultant', activity: 'Taking a short break at the tea stall', locationId: 'tea', status: 'around', days: ['WEDNESDAY', 'FRIDAY', 'SUNDAY'], periods: ['EVENING'] },
  { id: 'devika', name: 'Devika Menon', role: 'Legal consultant', activity: 'Checking the volunteer rota at the town square', locationId: 'square', status: 'around', days: ['SATURDAY'], periods: ['MORNING', 'AFTERNOON'], requiresFlag: 'met-devika' },

  // Neighbour-home residents are visible only in the periods authored for their household.
  // Their presence is a visit-availability signal, not an automatic friendship or introduction.
  { id: 'meera', name: 'Meera Iyer', role: 'Freelance photographer', activity: 'Sorting photographs and taking a break at home', locationId: 'meera-home', status: 'around', homeRoomId: 'living-room', days: ['MONDAY', 'WEDNESDAY', 'FRIDAY'], periods: ['EVENING'], requiresFlag: 'met-meera' },
  { id: 'devika', name: 'Devika Menon', role: 'Legal consultant', activity: 'At home between professional commitments', locationId: 'devika-home', status: 'around', homeRoomId: 'living-room', days: ['TUESDAY', 'THURSDAY'], periods: ['EVENING'], requiresFlag: 'met-devika' },
  { id: 'kiran-shetty', name: 'Kiran Shetty', role: 'Civil engineering consultant', activity: 'Reviewing plans at home after returning from a site visit', locationId: 'shetty-home', status: 'around', homeRoomId: 'living-room', days: ['MONDAY', 'WEDNESDAY', 'FRIDAY'], periods: ['EVENING'] },
  { id: 'deepa-shetty', name: 'Deepa Shetty', role: 'School administrator', activity: 'Tending the veranda plants and keeping an eye on the household', locationId: 'shetty-home', status: 'around', homeRoomId: 'front-veranda', days: allDays, periods: ['MORNING'] },
  { id: 'isha-shetty', name: 'Isha Shetty', role: 'Visual communication student', activity: 'Working on a college visual communication brief', locationId: 'shetty-home', status: 'around', homeRoomId: 'family-room', days: ['TUESDAY', 'THURSDAY'], periods: ['AFTERNOON'] },
  { id: 'isha-shetty', name: 'Isha Shetty', role: 'Visual communication student', activity: 'Checking a printed layout at the dining table', locationId: 'shetty-home', status: 'around', homeRoomId: 'kitchen', days: ['SATURDAY'], periods: ['MORNING'] },
  { id: 'kabir-shetty', name: 'Kabir Shetty', role: 'School student', activity: 'Building and testing his cardboard town', locationId: 'shetty-home', status: 'around', homeRoomId: 'family-room', days: ['SATURDAY'], periods: ['AFTERNOON'] },
  { id: 'kabir-shetty', name: 'Kabir Shetty', role: 'School student', activity: 'Showing someone the latest version of his model', locationId: 'shetty-home', status: 'around', homeRoomId: 'living-room', days: ['SUNDAY'], periods: ['MORNING'] },
  { id: 'kabir-shetty', name: 'Kabir Shetty', role: 'School student', activity: 'Playing with the model after finishing his homework', locationId: 'shetty-home', status: 'around', homeRoomId: 'family-room', days: ['WEDNESDAY'], periods: ['EVENING'] },
  { id: 'kabir-shetty', name: 'Kabir Shetty', role: 'School student', activity: 'Showing the finished cardboard town to the household', locationId: 'shetty-home', status: 'around', homeRoomId: 'living-room', days: ['SATURDAY'], periods: ['EVENING'] },
  { id: 'sandeep-nayak', name: 'Sandeep Nayak', role: 'Logistics manager', activity: 'Checking a few work messages after returning home', locationId: 'nayak-home', status: 'busy', homeRoomId: 'study', days: weekdays, periods: ['EVENING'] },
  { id: 'sandeep-nayak', name: 'Sandeep Nayak', role: 'Logistics manager', activity: 'Having a quiet breakfast at home before the day gets busy', locationId: 'nayak-home', status: 'around', homeRoomId: 'kitchen', days: ['SUNDAY'], periods: ['MORNING'] },
  { id: 'kavitha-nayak', name: 'Kavitha Nayak', role: 'Biology teacher', activity: 'Reading or preparing lessons at home', locationId: 'nayak-home', status: 'around', homeRoomId: 'study', days: allDays, periods: ['MORNING'] },
  { id: 'rohan-nayak', name: 'Rohan Nayak', role: 'College student', activity: 'Unwinding at home with music or a game', locationId: 'nayak-home', status: 'around', homeRoomId: 'living-room', days: ['MONDAY', 'TUESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'], periods: ['EVENING'] },
  { id: 'rohan-nayak', name: 'Rohan Nayak', role: 'College student', activity: 'Checking the game-night setup with friends', locationId: 'cafe', status: 'around', days: ['WEDNESDAY'], periods: ['EVENING'] },
  { id: 'tara-nayak', name: 'Tara Nayak', role: 'College student', activity: 'Meeting Isha and Rohan for a casual catch-up', locationId: 'cafe', status: 'around', days: ['WEDNESDAY'], periods: ['EVENING'], requiresFlag: 'chapter-two-complete' },
  { id: 'isha-shetty', name: 'Isha Shetty', role: 'Visual communication student', activity: 'Meeting Tara and Rohan at the café after finishing her work', locationId: 'cafe', status: 'around', days: ['WEDNESDAY'], periods: ['EVENING'], requiresFlag: 'chapter-two-complete' },
  { id: 'rohan-nayak', name: 'Rohan Nayak', role: 'College student', activity: 'Walking back from the bus stop after a college errand', locationId: 'green-path', status: 'around', days: ['FRIDAY'], periods: ['AFTERNOON'] },
  { id: 'tara-nayak', name: 'Tara Nayak', role: 'College student', activity: 'Back from campus and catching up on her own interests', locationId: 'nayak-home', status: 'around', homeRoomId: 'living-room', days: weekdays, periods: ['AFTERNOON'] },
  { id: 'tara-nayak', name: 'Tara Nayak', role: 'College student', activity: 'Taking a break after music-group rehearsal', locationId: 'square', status: 'around', days: ['SATURDAY'], periods: ['EVENING'] },
  { id: 'tara-nayak', name: 'Tara Nayak', role: 'College student', activity: 'Meeting a friend after rehearsal', locationId: 'cafe', status: 'around', days: ['TUESDAY'], periods: ['EVENING'] },
  { id: 'tara-nayak', name: 'Tara Nayak', role: 'College student', activity: 'Back home after the campus performance', locationId: 'nayak-home', status: 'around', homeRoomId: 'living-room', days: ['FRIDAY'], periods: ['EVENING'] },

  { id: 'shankar-tea-regular', name: 'Shankar', role: 'Retired bus conductor', activity: 'Reading the local paper over his morning tea; he still notices every small change to the bus routes', locationId: 'tea', status: 'around', days: ['MONDAY', 'WEDNESDAY', 'FRIDAY', 'SUNDAY'], periods: ['MORNING'] },
  { id: 'shankar-tea-regular', name: 'Shankar', role: 'Retired bus conductor', activity: 'Stopping by after his Saturday errands, usually with the paper folded under his arm', locationId: 'tea', status: 'around', days: ['SATURDAY'], periods: ['AFTERNOON'] },
  { id: 'shankar-tea-regular', name: 'Shankar', role: 'Retired bus conductor', activity: 'Reading the local paper over tea with Basavaraj for a one-time conversation', locationId: 'tea', status: 'around', days: ['TUESDAY'], periods: ['MORNING'], availableOnDayIndex: 15 }
  { id: 'shankar-tea-regular', name: 'Shankar', role: 'Retired bus conductor', activity: 'Reading the local paper over tea with Basavaraj for a one-time conversation', locationId: 'tea', status: 'around', days: ['TUESDAY'], periods: ['MORNING'], availableOnDayIndex: 15 },
  { id: 'basavaraj-tea-regular', name: 'Basavaraj', role: 'Auto-rickshaw driver', activity: 'Taking a quick tea between the morning school and market trips', locationId: 'tea', status: 'around', days: ['TUESDAY', 'THURSDAY', 'SATURDAY'], periods: ['MORNING'] },
  { id: 'basavaraj-tea-regular', name: 'Basavaraj', role: 'Auto-rickshaw driver', activity: 'Pausing after the evening rush before heading home', locationId: 'tea', status: 'around', days: ['MONDAY', 'TUESDAY', 'THURSDAY', 'FRIDAY', 'SUNDAY'], periods: ['EVENING'] },

];

export function normalizeWorldState(value: unknown): WorldState {
  if (!value || typeof value !== 'object') return { ...DEFAULT_WORLD_STATE };
  const candidate = value as Partial<WorldState>;
  const locationId = typeof candidate.locationId === 'string' && isKnownTownLocation(candidate.locationId) ? candidate.locationId : 'home';
  return {
    dayIndex: Number.isSafeInteger(candidate.dayIndex) && (candidate.dayIndex as number) >= 0 ? candidate.dayIndex as number : 0,
    week: Number.isSafeInteger(candidate.week) && (candidate.week as number) > 0 ? candidate.week as number : 1,
    periodIndex: Number.isSafeInteger(candidate.periodIndex) && (candidate.periodIndex as number) >= 0 && (candidate.periodIndex as number) < WORLD_PERIODS.length ? candidate.periodIndex as number : 0,
    locationId,
    started: candidate.started === true
  };
}

/** Reconcile legacy saved week/day data without discarding whichever date component is later. */
export function reconcileWorldCalendar(state: WorldState): WorldState {
  if (!state.started) return state;
  const dayIndex = Math.max(state.dayIndex, (state.week - 1) * WORLD_DAYS.length);
  return { ...state, dayIndex, week: Math.floor(dayIndex / WORLD_DAYS.length) + 1 };
}

export function currentWorldDay(state: WorldState): WorldDay {
  return WORLD_DAYS[state.dayIndex % WORLD_DAYS.length];
}

export function currentWorldPeriod(state: WorldState): WorldPeriod {
  return WORLD_PERIODS[state.periodIndex];
}

export function advanceWorldTime(state: WorldState): WorldState {
  const next = { ...state, periodIndex: state.periodIndex + 1 };
  if (next.periodIndex >= WORLD_PERIODS.length) {
    next.periodIndex = 0;
    next.dayIndex += 1;
    if (next.dayIndex % WORLD_DAYS.length === 0) next.week += 1;
  }
  return next;
}

const PUBLIC_PLACE_ACTIVITY_IDS: Partial<Record<LocationId, string>> = {
  provision: 'visit-store',
  tea: 'tea-break',
  bakery: 'visit-bakery',
  pharmacy: 'visit-pharmacy',
  'clothing-store': 'visit-clothing-store',
  boutique: 'visit-boutique',
  'barber-shop': 'visit-barber-shop',
  boathouse: 'visit-boathouse',
  mall: 'visit-mall',
  market: 'visit-market',
  cafe: 'visit-cafe'
};

/**
 * Public business hours reuse the authored daily-activity windows so map access
 * cannot drift away from the periods in which the business is actually visitable.
 * Returns null for homes and open-air locations that are not businesses.
 */
export function isPublicPlaceOpen(locationId: LocationId, period: WorldPeriod): boolean | null {
  const activityId = PUBLIC_PLACE_ACTIVITY_IDS[locationId];
  if (!activityId) return null;
  const activity = WORLD_ACTIVITIES.find(candidate => candidate.id === activityId);
  return activity ? activity.periods.includes(period) : null;
}

export function activitiesAt(locationId: LocationId, period: WorldPeriod, flags: string[], day?: WorldDay, dayIndex?: number): DailyActivity[] {
  return WORLD_ACTIVITIES.filter(activity =>
    activity.locationId === locationId &&
    activity.periods.includes(period) &&
    (!activity.days || (!!day && activity.days.includes(day))) &&
    (activity.availableOnDayIndex === undefined || activity.availableOnDayIndex === dayIndex) &&
    (!activity.requiresFlag || flags.includes(activity.requiresFlag)) &&
    (!activity.blockedByFlag || !flags.includes(activity.blockedByFlag))
  );
}

function isScheduledPersonAvailable(person: ScheduledPerson, flags: string[], dayIndex?: number): boolean {
  if (person.availableOnDayIndex !== undefined && person.availableOnDayIndex !== dayIndex) return false;
  if (person.blockedOnDayIndex !== undefined) {
    if (person.blockedOnDayIndex === dayIndex && (!person.blockedByFlag || flags.includes(person.blockedByFlag))) return false;
  } else if (person.blockedByFlag && flags.includes(person.blockedByFlag)) {
    return false;
  }
  if (person.requiresFlag && !flags.includes(person.requiresFlag)) return false;
  return true;
}

export function peopleAt(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[], dayIndex?: number): VisiblePerson[] {
  return WEEKLY_SCHEDULE
    .filter(person => person.locationId === locationId && person.days.includes(day) && person.periods.includes(period))
    .filter(person => isScheduledPersonAvailable(person, flags, dayIndex))
    .map(({ days: _days, periods: _periods, requiresFlag: _requiresFlag, blockedByFlag: _blockedByFlag, availableOnDayIndex: _availableOnDayIndex, blockedOnDayIndex: _blockedOnDayIndex, ...person }) => person);
}

export function allScheduledPeople(day: WorldDay, period: WorldPeriod, flags: string[], dayIndex?: number): VisiblePerson[] {
  return WEEKLY_SCHEDULE
    .filter(person => person.days.includes(day) && person.periods.includes(period))
    .filter(person => isScheduledPersonAvailable(person, flags, dayIndex))
    .map(({ days: _days, periods: _periods, requiresFlag: _requiresFlag, blockedByFlag: _blockedByFlag, availableOnDayIndex: _availableOnDayIndex, blockedOnDayIndex: _blockedOnDayIndex, ...person }) => person);
}

export function performDailyActivity(state: WorldState, activityId: string, flags: string[]): { state: WorldState; activity: DailyActivity } | null {
  const activity = activitiesAt(state.locationId, currentWorldPeriod(state), flags, currentWorldDay(state), state.dayIndex).find(item => item.id === activityId);
  if (!activity) return null;
  return { state: advanceWorldTime(state), activity };
}

export function travelToPlace(state: WorldState, locationId: LocationId): WorldState {
  return { ...state, locationId };
}


/** Keep flags that control daily activity and resident-schedule availability beyond the generic save cap. */
export function retainDailyActivityFlags(flags: string[], retainedFlags: string[]): string[] {
  const availabilityFlags = new Set([
    ...WORLD_ACTIVITIES.flatMap(activity => [activity.requiresFlag, activity.blockedByFlag]),
    ...WEEKLY_SCHEDULE.flatMap(person => [person.requiresFlag, person.blockedByFlag])
  ].filter((flag): flag is string => typeof flag === 'string' && flag.length > 0));
  return [...new Set([
    ...retainedFlags,
    ...flags.filter(flag => availabilityFlags.has(flag))
  ])];
}
