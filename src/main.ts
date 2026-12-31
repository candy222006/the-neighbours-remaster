import './style.css';
import { installDevDrawer } from './dev/dev-drawer';
import { animateSceneEntrance } from './animation/scene-motion';
import { animateRoomTransition } from './animation/room-transition';
import { EMPTY_CUTSCENE_STATE } from './animation/cutscene';
import { playCutscene } from './animation/cutscene-player';
import { ARRIVAL_CUTSCENE, ANANYA_FIRST_MEETING_CUTSCENE } from './animation/cutscenes';
import type { CutscenePlayback } from './animation/cutscene-player';


import { chapterOneStory } from './story/chapter-1';
import { characterPresentations } from './story/presentation';
import { sceneInteractions } from './story/interactions';
import { applyPortraitMotion, startNaturalBlink } from './animation/portrait-motion';
import type { Beat, CharacterKey, RelationshipStats, SceneInteraction } from './story/types';
import { applyChoiceEffects, getAvailableChoices } from './story/progression';
import { getCharacterArcEvent } from './story/arcs';
import { getChapterTwoAppaCallEvent, getChapterTwoIshaVersionEvent, getChapterTwoLaneWithoutLightsEvent, getChapterTwoNandiniSampleLessonEvent, getChapterTwoShankarConversationEvent, getChapterTwoAjjiKitchenMomentEvent, getChapterTwoSahanaLabelEvent, getChapterTwoAnanyaBridgeFollowThroughEvent, getChapterTwoSandeepDeliveryConversationEvent, getChapterTwoCafeTableMomentEvent, getChapterTwoVerandaFamilyPauseEvent } from './story/chapter-two-late-mainline';
import { getChapterTwoFamilyEveningEvent, getChapterTwoFirstFollowThroughEvent, getChapterTwoTrialConclusionEvent } from './story/chapter-two-shared-space-followthrough';
import { getChapterTwoFamilyMidpointEvent } from './story/chapter-two-family-midpoint';
import { getChapterTwoFinalSceneEvent } from './story/chapter-two-final-scene';
import { getC228MainlineEvent, getC241OptionalEvent } from './story/arcs/shared-space';
import { getChapterTwoCloseEvent } from './story/chapter-two-close';
import { getFamilyCallArcEvent } from './story/arcs/family';
import { getFamilyCheckIns, type FamilyCheckIn, type FamilyCheckInCharacter } from './story/family-checkins';
import { answerPhoneCall, endPhoneCall, getFamilyCallJournalTitle, getPhoneCallHistory, getPhoneCallSession, retainPhoneCallFlags, selectPhoneCallResponse, startIncomingPhoneCall, startPhoneCall, type PhoneCallMode } from './world/phone-calls';
import { createPlayerPhoneMessage, getPlayerPhoneMessages, retainPlayerPhoneMessageFlags, PLAYER_PHONE_MESSAGE_MAX_LENGTH } from './world/phone-outbox';
import { createPlayerSocialFeedPost, getNextSocialFeedPostToPublish, getPlayerSocialFeedPosts, getPublishedSocialFeedPosts, getSocialFeedPublicationStamp, getVisibleSocialFeedComments, recordSocialFeedPublication, removePlayerSocialFeedPost, retainSocialFeedFlags } from './world/phone-social-feed';
import { getPhoneSocialProfile, getPhoneSocialProfileIdByName, PHONE_SOCIAL_PROFILES, PLAYER_SOCIAL_PROFILE_ID } from './world/phone-social-profiles';
import { AUTHORED_PHONE_CONVERSATIONS } from './world/phone-authored-content';
import { chooseAuthoredPhoneConversationResponse, getAuthoredPhoneConversationResponse, isAuthoredPhoneConversationAvailable, isAuthoredPhoneConversationUnread, markAuthoredPhoneConversationRead, retainAuthoredPhoneConversationFlags } from './world/phone-conversations';
import { MEERA_PLAYER_ORIGINATED_CONVERSATION, chooseMeeraSecondResponse, deliverDueMeeraPlayerReply, getMeeraPendingReplyDue, getMeeraPlayerConversationState, getUnreadMeeraPlayerMessages, isMeeraPlayerConversationAvailable, markMeeraPlayerMessagesRead, retainMeeraPlayerConversationFlags, startMeeraPlayerConversation } from './world/phone-player-originated';
import { getVideoCallInvitation } from './world/video-calls';
import { createPhoneReminder, deletePhoneReminder, getDuePhoneReminders, getPhoneReminders, setPhoneReminderCompleted, updatePhoneReminder, type PhoneReminder, type PhoneReminderPeriod } from './world/phone-reminders';
import { getDailySocialExchange } from './world/social-dialogue';
import { canJoinAmbientConversation, resolveAmbientSocialConversation, resolveAmbientSocialConversationsForWindow } from './world/ambient-social';
import { emptySocialMemoryState, normalizeSocialMemoryState, rememberSocialConversation, type SocialMemoryState } from './world/social-memory';
import { emptyResidentActivityState, getLatestPublicResidentActivity, normalizeResidentActivityState, recordResidentActivityWindow, type ResidentActivityState } from './world/resident-activity-ledger';
import { copyForwardSaveSlots, writeSaveSlot } from './world/save-slots';
import { getPublicPlaceVisitCount, hasPublicPlaceReturnCallback, markPublicPlaceReturnCallback, recordPublicPlaceVisit, retainPublicPlaceVisitFlags, type PublicPlaceId } from './world/public-place-visits';
import { getPublicPlaceCrowdSummary } from './world/public-place-crowds';
import { migrateAnanyaChapterFlags } from './story/arcs/ananya';
import type { CharacterArcEvent } from './story/arcs/types';
import { createEconomyState, normalizeEconomyState, purchaseMarketBasket, purchaseStoreItem, recordExpense, recordIncome, raviStoreItems } from './story/economy';
import { getRaviStoreStockRemaining, recordRaviStorePurchase, retainRaviStoreStockFlags } from './world/ravi-store-stock';
import { getTeaStallStockRemaining, recordTeaStallPurchase, retainTeaStallStockFlags } from './world/tea-stall-stock';
import { MITRA_GARMENTS_CATALOGUE, PREMIUM_BOUTIQUE_CATALOGUE, purchaseClothingOutfit, purchaseBoutiqueOutfit } from './world/clothing-store';
import { BARBER_SERVICES, purchaseBarberService } from './world/barber-shop';
import { BOAT_TRIPS, purchaseBoatTrip } from './world/boating';
import { MALL_EXPERIENCES, purchaseMallExperience } from './world/mall';
import { getScheduledResidentAvailability } from './world/resident-autonomy';
import { getTownPresence } from './story/routines';
import { DEFAULT_WORLD_STATE, activitiesAt, advanceWorldTime, allScheduledPeople, currentWorldDay, currentWorldPeriod, isPublicPlaceOpen as isRegularPublicPlaceOpen, normalizeWorldState, peopleAt, performDailyActivity, reconcileWorldCalendar, retainDailyActivityFlags, travelToPlace, WORLD_DAYS, WORLD_PERIODS } from './world/daily-loop';
import { applyPersonalActivityCompletionFlags, getPersonalActivityEvent, retainPersonalActivityFlags } from './world/personal-activities';
import { getAvailableCookingChoiceFlags, prepareCookingChoice } from './world/kitchen-cooking';
import { getPrivateTimeSummary, recordPrivateTimeSession, retainPrivateTimeState } from './world/private-time';
import { getObjectiveStatus, getScheduledObjectivesForDay, retainObjectiveFlags, transitionObjective } from './world/objectives';
import { OBJECTIVES } from './world/objective-content';
import { getTownLocationDescription, townLocations } from './world/places';
import { getNeighbourHome, getNeighbourRoom, type NeighbourHouseId, type NeighbourHomeAction } from './world/neighbour-homes';
import { beginNeighbourHomeVisit, neighbourHomeActionConsumesTime, neighbourHomeActionRequiresResident, getMissingNeighbourHomeActionResidents, synchronizeNeighbourHomeVisitDay, endNeighbourHomeVisit, moveWithinNeighbourHome, performNeighbourHomeAction as applyNeighbourHomeVisitAction, getNeighbourHomeVisitSnapshot, restoreNeighbourHomeVisitSnapshot, getNextNeighbourHomeVisitNumber, normalizeNeighbourHomeVisitNumbers, retainNeighbourHomeCriticalFlags, type NeighbourHomeVisit, type NeighbourHomeVisitNumbers } from './world/neighbour-home-visits';
import { describeHomeActionOutcome, getHomePlantWaterFlag, getHomeRoom, getHomeRoomDescription, isHomePlantWateredToday, retainHomeInspectionFlags, retainHomePlantCareFlags } from './world/home-rooms';
import { getHomeKeepsake, getLatestPhonePhoto, isSameHomeKeepsakePhoto, replaceHomeKeepsake, retainHomeKeepsakeFlags } from './world/home-keepsakes';
import { getHomeHotspotTimeDetail } from './world/home-room-context';
import { getOutdoorPlaceBackground, getOutdoorWeatherDetail, getOutdoorWeatherEffect } from './world/outdoor-weather';
import { getOutdoorActivityEvent } from './world/outdoor-activity-loop';
import { getTownSquareActivityEvent } from './world/town-square-activity-loop';
import { getLakesideActivityEvent } from './world/lakeside-activity-loop';
import { getLaneActivityEvent } from './world/lane-activity-loop';
import { getOutdoorObservation, getOutdoorObservationFlag, hasOutdoorObservation, recordOutdoorObservation, retainOutdoorObservationFlags } from './world/outdoor-interactions';
import { getPeriodsUntilMorning } from './world/sleep';
import { getRoomNavigationOptions, resolveRoomNavigation } from './world/room-navigation';
import { createWardrobeState, equipOwnedOutfit, getWardrobeOutfit, normalizeWardrobeState, WARDROBE_OUTFITS, type WardrobeState } from './world/wardrobe';
import { resolvePetsInRoom, resolvePetInteraction } from './world/pets/behavior';
import type { PetId } from './world/pets/types';
import { createHarbourState, normaliseHarbourState, restockHarbour, buyHarbourUpgrade, setHarbourPrice, openHarbourDay, getHarbourForecast, HARBOUR_UPGRADES } from './world/harbour-days';
import { createBattleState, stepBattle, reloadBattleWeapon, battleAliveCount, getBattleRadar, type BattleState, type BattleInput } from './world/last-stand';
import { createTideboundState, getTideboundProgress, recordTideboundClear, setTideboundLastLevel, stepTideboundState, TIDEBOUND_LEVELS, TIDEBOUND_TILE_SIZE, type TideboundState } from './world/computer-adventure';
import { COMPUTER_ARTICLES, COMPUTER_FILES, COMPUTER_TASKS, getComputerNotes, hasLegacyComputerNote, replaceComputerNotes, MAX_COMPUTER_NOTES, MAX_COMPUTER_NOTE_BODY_LENGTH, MAX_COMPUTER_NOTE_TITLE_LENGTH, type ComputerNote, getComputerUserFiles, replaceComputerUserFiles, MAX_COMPUTER_USER_FILES, MAX_COMPUTER_USER_FILE_NAME_LENGTH, MAX_COMPUTER_USER_FILE_CONTENT_LENGTH, type ComputerUserFile, retainComputerTaskFlags } from './world/computer';
import { COMPUTER_WEBSITES, getComputerWebsite, getComputerWebPage, searchComputerWeb, retainComputerWebReadFlags } from './world/computer-web';
import { LEARNING_COURSES, evaluateLearningQuiz, getLearningCourse, getLearningCourseProgress, getLearningLesson, retainLearningProgressFlags } from './world/learning';
import { getFreelanceCompletionFlag, getFreelanceStepFlag, getFreelanceTask, getFreelanceTaskProgress, retainFreelanceCompletionFlags } from './world/freelance-work';
import { WORKSPACE_APPS, getWorkspacePinnedAppIds, getWorkspaceTaskSearchItems, searchWorkspaceItems, toggleWorkspacePin, type WorkspaceSearchItem } from './world/computer-workspace';
import { addComputerHandoff, getComputerHandoffs, removeComputerHandoff } from './world/computer-handoffs';
import { getComputerNotebooks, saveComputerNotebooks, deleteComputerNotebook, MAX_COMPUTER_NOTEBOOKS, MAX_NOTEBOOK_TITLE_LENGTH, MAX_NOTEBOOK_BODY_LENGTH } from './world/computer-notebooks';
import { getSpreadsheets, saveSpreadsheets, createSpreadsheetId, getCellDisplay, columnLabel, MAX_SPREADSHEETS, MAX_SHEET_TITLE, MAX_CELL_INPUT, SHEET_COLUMNS, SHEET_ROWS, type Spreadsheet } from './world/computer-spreadsheets';
import { createComputerEmailId, deleteComputerEmail, getComputerEmails, MAX_EMAIL_ADDRESS, MAX_EMAIL_BODY, MAX_EMAIL_SUBJECT, moveComputerEmail, saveComputerEmails, updateComputerEmail, type ComputerEmail, type MailFolder } from './world/computer-email';
import { BAKERY_PRODUCTS, getBakeryCustomerPresence, getBakeryProduct, getBakeryStockRemaining, recordBakeryPurchase, type BakeryProduct } from './world/bakery';
import { PHARMACY_PRODUCTS, getPharmacyStockRemaining, recordPharmacyPurchase } from './world/pharmacy';
import { MARKET_PRODUCTS, MARKET_STALLS, getMarketDailyPrice, getMarketStall, getMarketStockRemaining } from './world/market';
import { CAFE_PRODUCTS, CAFE_SEATS, getCafeCustomerPresence, getCafeProduct, getCafeStockRemaining, recordCafePurchase } from './world/cafe';
import type { HomeHotspot, HomeRoom } from './world/home-rooms';
import type { PersonalActivityEvent } from './world/personal-activities';
import type { WorldState, VisiblePerson } from './world/daily-loop';
import { formatWorldDate, formatWorldMonth, getFestivalActivityEvent, getFestivalsForDate, getUpcomingFestivals, getWeatherForDate, getWorldDate, hasFestivalOpeningOverride, retainFestivalActivityFlags, WORLD_START_DATE } from './world/calendar';
import type { EconomyState } from './story/types';

const PUBLIC_PLACE_ARRIVAL_DETAILS = {
  provision: {
    first: 'The shelves are packed close together, but everything seems to have its place. Choose something to inspect, or say hello to Ravi uncle.',
    returning: 'Browse the shelves or ask Ravi uncle for help.'
  },
  tea: {
    first: 'A steel tumbler lands on the counter with a soft ring. The owner gives you time to decide.',
    returning: 'Choose a drink, check the regulars or take a seat.'
  }
} as const;

const story: Record<string, Beat> = chapterOneStory;

type RelationshipBook = Record<CharacterKey, RelationshipStats>;
type MemoryBook = Record<CharacterKey, string[]>;
type JournalCategory = 'story' | 'people' | 'personal' | 'activity' | 'festival';
type JournalEntry = {
  id: string;
  date: string;
  period: string;
  category: JournalCategory;
  title: string;
  body: string;
};
type SaveData = {
  version: 12;
  mode: 'story' | 'free-roam';
  readBeats: string[];
  savedAt: number;
  journal: JournalEntry[];
  world: WorldState;
  economy: EconomyState;
  wardrobe: WardrobeState;
  readMessages: string[];
  beatId: string;
  history: string[];
  relationships: RelationshipBook;
  memories: MemoryBook;
  socialMemories: SocialMemoryState;
  residentActivities: ResidentActivityState;
  flags: string[];
  activeNeighbourVisit?: string | null;
  neighbourHomeVisitNumbers: NeighbourHomeVisitNumbers;
};

const SLOT_COUNT = 5;
const ACTIVE_SLOT_KEY = 'neighbours-remaster-active-slot';
const SLOT_KEY_PREFIX = 'neighbours-remaster-slot-v12-';
const PREVIOUS_SLOT_KEY_PREFIXES = ['neighbours-remaster-slot-v11-', 'neighbours-remaster-slot-v10-', 'neighbours-remaster-slot-v9-', 'neighbours-remaster-slot-v8-'];
const LEGACY_SAVE_KEYS = [
  'neighbours-remaster-save-v7',
  'neighbours-remaster-save-v6',
  'neighbours-remaster-save-v5',
  'neighbours-remaster-save-v4',
  'neighbours-remaster-save-v3',
  'neighbours-remaster-save-v2'
];
const SETTINGS_KEY = 'neighbours-remaster-settings-v1';
type PortraitCharacterKey = 'ananya' | 'meera' | 'devika';
const characters: { key: PortraitCharacterKey; name: string; role: string }[] = [
  { key: 'ananya', name: 'Ananya Rao', role: 'Neighbour · Interior designer' },
  { key: 'meera', name: 'Meera Iyer', role: 'Neighbour · Photographer' },
  { key: 'devika', name: 'Devika Menon', role: 'Neighbour · Legal consultant' }
];
const peopleDirectory: { key: CharacterKey; name: string; role: string }[] = [
  ...characters,
  { key: 'isha-shetty', name: 'Isha Shetty', role: 'Neighbour · Visual communication student' },
  { key: 'kabir-shetty', name: 'Kabir Shetty', role: 'Neighbour · School student' },
  { key: 'rohan-nayak', name: 'Rohan Nayak', role: 'Neighbour · College student' },
  { key: 'tara-nayak', name: 'Tara Nayak', role: 'Neighbour · College student' },
  { key: 'kiran-shetty', name: 'Kiran Shetty', role: 'Neighbour · Civil engineering consultant' },
  { key: 'deepa-shetty', name: 'Deepa Shetty', role: 'Neighbour · School administrator' },
  { key: 'sandeep-nayak', name: 'Sandeep Nayak', role: 'Neighbour · Logistics manager' },
  { key: 'kavitha-nayak', name: 'Kavitha Nayak', role: 'Neighbour · Biology teacher' },
  { key: 'lakshmi', name: 'Lakshmi Rao (Amma)', role: 'Mother · Homemaker' },
  { key: 'raghav', name: 'Raghav Rao (Appa)', role: 'Father · Businessman' },
  { key: 'nandini', name: 'Nandini Rao', role: 'Older sister · Family' },
  { key: 'arjun', name: 'Arjun Rao', role: 'Older brother · Family business' },
  { key: 'ajja', name: 'Srinivasa Rao (Ajja)', role: 'Grandfather · Retired' },
  { key: 'ajji', name: 'Saraswathi Rao (Ajji)', role: 'Grandmother · Homemaker' }
];
const portraitAssets: Record<PortraitCharacterKey, string> = {
  ananya: new URL('../art-bible/characters/ananya.png', import.meta.url).href,
  meera: new URL('../art-bible/characters/meera.png', import.meta.url).href,
  devika: new URL('../art-bible/characters/devika.png', import.meta.url).href
};
const publicAssetUrl = (assetPath: string): string => new URL(assetPath, document.baseURI).href;
const emptyStats = (): RelationshipStats => ({ familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 });
const emptyRelationships = (): RelationshipBook => ({ ananya: emptyStats(), meera: emptyStats(), devika: emptyStats(), 'isha-shetty': emptyStats(), 'kabir-shetty': emptyStats(), 'kiran-shetty': emptyStats(), 'deepa-shetty': emptyStats(), 'rohan-nayak': emptyStats(), 'tara-nayak': emptyStats(), 'sandeep-nayak': emptyStats(), 'kavitha-nayak': emptyStats(), lakshmi: emptyStats(), raghav: emptyStats(), nandini: emptyStats(), arjun: emptyStats(), ajja: emptyStats(), ajji: emptyStats() });
const emptyMemories = (): MemoryBook => ({ ananya: [], meera: [], devika: [], 'isha-shetty': [], 'kabir-shetty': [], 'kiran-shetty': [], 'deepa-shetty': [], 'rohan-nayak': [], 'tara-nayak': [], 'sandeep-nayak': [], 'kavitha-nayak': [], lakshmi: [], raghav: [], nandini: [], arjun: [], ajja: [], ajji: [] });
const freshState = (): SaveData => ({
  version: 12, mode: 'story', world: { ...DEFAULT_WORLD_STATE }, beatId: 'prologue', history: [], economy: createEconomyState(), wardrobe: createWardrobeState(), readMessages: [], readBeats: [], savedAt: Date.now(), journal: [],
  relationships: emptyRelationships(), memories: emptyMemories(), socialMemories: emptySocialMemoryState(), residentActivities: emptyResidentActivityState(), flags: [], neighbourHomeVisitNumbers: normalizeNeighbourHomeVisitNumbers(null)
});

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root was not found.');

app.innerHTML = `
<div class="boot-screen" id="boot-screen" role="status" aria-live="polite">
  <img class="boot-coastal-art" src="${publicAssetUrl('./assets/animated/coastal-loading.svg')}" alt="" aria-hidden="true">
  <div class="menu-character-stage boot-character-stage" data-menu-character-stage="boot" aria-hidden="true">
    <figure class="menu-character-card" data-menu-character="ananya"><div class="title-character-frame"><img alt=""><div class="portrait-motion"><span class="portrait-eyelid portrait-eyelid-left"></span><span class="portrait-eyelid portrait-eyelid-right"></span></div></div><figcaption>Ananya</figcaption></figure>
    <figure class="menu-character-card" data-menu-character="meera"><div class="title-character-frame"><img alt=""><div class="portrait-motion"><span class="portrait-eyelid portrait-eyelid-left"></span><span class="portrait-eyelid portrait-eyelid-right"></span></div></div><figcaption>Meera</figcaption></figure>
    <figure class="menu-character-card" data-menu-character="devika"><div class="title-character-frame"><img alt=""><div class="portrait-motion"><span class="portrait-eyelid portrait-eyelid-left"></span><span class="portrait-eyelid portrait-eyelid-right"></span></div></div><figcaption>Devika</figcaption></figure>
  </div>
  <img class="boot-game-logo" src="${publicAssetUrl('./assets/branding/the-neighbours-animated-logo.svg')}" alt="The Neighbours" fetchpriority="high">
  <p>SETTING THE SCENE</p>
  <span class="boot-caption">A LITTLE WORLD IS WAKING UP</span>
  <div class="boot-progress-track" role="progressbar" aria-label="Loading essential artwork" aria-valuemin="0" aria-valuemax="5" aria-valuenow="0"><span class="boot-progress-fill" id="boot-progress-fill"></span></div>
  <span class="boot-progress-status" id="boot-progress-status" aria-live="polite">Preparing artwork · 0/5</span>
</div>
<main class="vn-shell">
  <header class="topbar"><div class="wordmark">THE <span>NEIGHBOURS</span></div><nav><span id="active-slot-indicator" class="slot-indicator">SLOT 1</span><button id="map-button">MAP</button><button id="town-life-button">LIFE</button><button id="calendar-button">CALENDAR</button><button id="journal-button">JOURNAL</button><button id="explore-button" hidden>EXPLORE</button><button id="phone-button">PHONE <span id="phone-unread" hidden></span></button><button id="inventory-button">BAG</button><button id="history-button">LOG</button><button id="people-button">PEOPLE</button><button id="menu-button">MENU</button></nav></header>
  <section class="stage">
    <div class="scene-art scene-arrival" id="scene-art"><div class="sky"></div><div class="hills"></div><div class="house"></div><div class="mango-tree"></div><div class="ground"></div><div class="atmosphere" aria-hidden="true"></div><div class="foreground" aria-hidden="true"></div><div class="scene-hotspots" id="scene-hotspots" hidden aria-label="Things to inspect in this scene"></div></div>
    <div class="chapter-tag" id="chapter-tag">CHAPTER 01 · A PLACE TO STAY</div>
    <div class="title-screen" id="title-screen">
      <img class="title-world-art" src="${publicAssetUrl('./assets/animated/title-neighbourhood.svg')}" alt="" aria-hidden="true" fetchpriority="high">
      <div class="title-backdrop-grain" aria-hidden="true"></div>
      <div class="menu-character-stage title-character-stage" data-menu-character-stage="title" aria-hidden="true">
        <figure class="menu-character-card" data-menu-character="ananya"><div class="title-character-frame"><img alt=""><div class="portrait-motion"><span class="portrait-eyelid portrait-eyelid-left"></span><span class="portrait-eyelid portrait-eyelid-right"></span></div></div><figcaption>Ananya</figcaption></figure>
      </div>
      <section class="title-menu-panel" aria-label="Main menu">
        <div class="title-brand-kicker"><span class="brand-rule"></span> A NEIGHBOURHOOD STORY <span class="brand-rule"></span></div>
        <div class="title-brand"><span class="title-brand-small">THE</span><h1>NEIGHBOURS</h1><span class="title-brand-edition">REMASTERED · COASTAL KARNATAKA</span></div>
        <p class="title-tagline">A familiar place. A thousand little stories.</p>
        <div class="title-actions">
          <button class="primary-button" id="start-button"><span class="menu-button-label">NEW GAME</span><span class="menu-button-arrow">↗</span></button>
          <button class="continue-button" id="continue-button" hidden>CONTINUE SAVED STORY <span>→</span></button>
          <button class="title-link" id="save-slots-button"><span class="title-link-index">02</span> LOAD GAME <span class="title-link-arrow">→</span></button>
          <button class="title-link" id="title-settings-button"><span class="title-link-index">03</span> SETTINGS <span class="title-link-arrow">→</span></button>
          <button class="title-link" id="credits-button"><span class="title-link-index">04</span> CREDITS <span class="title-link-arrow">→</span></button>
        </div>
        <div class="title-menu-footer"><span>FIRST-PERSON · STORY & DAILY LIFE</span><span>V 0.3 · OFFLINE READY</span></div>
      </section>
      <aside class="title-world-note" aria-label="About the setting">
        <span class="world-note-line"></span>
        <span class="world-note-kicker">SOMEWHERE BY THE COAST</span>
        <strong>Make yourself<br>at home.</strong>
        <span class="world-note-caption">The kettle is on. The front door is open. Your story begins here.</span>
      </aside>
      <div class="title-bottom-note"><span>THE NEIGHBOURS</span><span>PEOPLE · PLACES · EVERYDAY LIFE</span></div>
    </div>
    <div class="character" id="character" hidden><div class="portrait-placeholder"><img id="character-portrait" alt="" hidden><span id="portrait-initial">S</span><div class="portrait-motion" aria-hidden="true"><span class="portrait-eyelid portrait-eyelid-left"></span><span class="portrait-eyelid portrait-eyelid-right"></span><span class="portrait-mouth"></span></div></div><div id="character-name"></div></div>
    <div class="dialogue-wrap" id="dialogue-wrap" hidden><div class="dialogue-panel"><div class="speaker-row"><strong id="speaker"></strong><span id="scene-period">LATE AFTERNOON</span></div><p id="dialogue"></p><div id="choices"></div><button id="next-button">CONTINUE　⌄</button><div class="chapter-complete" id="chapter-complete" hidden><strong>CHAPTER ONE COMPLETE</strong><span>A PLACE TO STAY · THE FIRST WEEK</span><button id="start-free-roam" type="button">CONTINUE INTO DAILY LIFE →</button></div></div></div>
    <section class="daily-life-screen" id="daily-life-screen" hidden aria-label="Daily life in the neighbourhood"><div class="daily-life-shell"><header class="daily-life-header"><div><span class="map-eyebrow">THE NEIGHBOURHOOD · DAILY LIFE</span><h2 id="daily-date">WEEK 2 · MONDAY</h2><p id="daily-time">MORNING</p></div><div class="daily-clock-track" id="daily-clock-track"><span class="is-current">MORNING</span><span>AFTERNOON</span><span>EVENING</span><span>NIGHT</span></div></header><div class="daily-weather-card" id="daily-weather-card"><span id="daily-weather-icon">🌦️</span><div><strong id="daily-weather-label">LOCAL WEATHER</strong><small id="daily-weather-detail"></small></div></div><section class="daily-festival-banner" id="daily-festival-banner" hidden><div><span class="map-eyebrow">HAPPENING TODAY</span><strong id="daily-festival-title"></strong><p id="daily-festival-description"></p></div><button id="daily-festival-action" type="button">GO TO EVENT</button></section><div class="daily-life-grid"><section class="daily-places-panel"><span class="map-eyebrow">PLACES</span><div id="daily-places" class="daily-place-list"></div></section><section class="daily-current-panel"><div id="daily-current-place" class="daily-current-place"></div><div class="daily-section-heading"><span class="map-eyebrow">WHAT TO DO</span><small>Activities take time</small></div><div id="daily-activities" class="daily-activity-list"></div><div class="daily-section-heading daily-people-heading"><span class="map-eyebrow">AT THIS PLACE</span><small>People have their own plans</small></div><div id="daily-people" class="daily-people-list"></div></section><aside class="daily-schedule-panel"><span class="map-eyebrow">AROUND TOWN RIGHT NOW</span><div id="daily-schedule" class="daily-schedule-list"></div></aside></div><footer class="daily-life-footer"><span>TIME MOVES WHEN YOU SPEND IT · THE TOWN DOESN’T WAIT</span><div><button id="daily-wait-button" type="button">WAIT FOR NEXT PERIOD</button><button id="daily-return-story" type="button">BACK TO CHAPTER ONE ENDING</button></div></footer></div></section>
    <div class="modal home-exploration-modal" id="home-exploration-modal" hidden><section class="home-exploration-card" role="dialog" aria-modal="true" aria-labelledby="home-room-title"><header><div><span class="map-eyebrow" id="home-house-label">GRANDPARENTS’ HOME · ROOM EXPLORATION</span><h2 id="home-room-title">The living room</h2><p id="home-room-subtitle">THE HEART OF THE HOUSE</p></div><button type="button" data-close="home-exploration-modal" aria-label="Leave the house exploration">×</button></header><nav class="home-room-nav" id="home-room-nav" aria-label="Rooms in the house"></nav><div class="home-room-layout" id="home-room-layout"><div class="home-room-art room-living-room" id="home-room-art" role="group" aria-label="Interactive room illustration"><div class="home-room-hotspots" id="home-room-hotspots"></div><div class="home-room-pets" id="home-room-pets" aria-label="Household pets in this room"></div></div><aside class="home-room-info"><span class="map-eyebrow">THIS ROOM</span><p id="home-room-description"></p><div id="neighbour-home-hotspots" class="neighbour-home-hotspot-list" hidden></div><div id="neighbour-home-presence" class="neighbour-home-presence" aria-live="polite"></div><div id="neighbour-home-story" class="neighbour-home-story" hidden></div><div class="home-object-detail"><span class="map-eyebrow">OBJECT / AREA</span><h3 id="home-hotspot-name">Choose something to look at</h3><p id="home-hotspot-detail" aria-live="polite">Select an object in the room to see what catches your attention.</p><div id="home-hotspot-actions" class="home-hotspot-actions"></div></div></aside></div><footer><span>TAKE YOUR TIME · THE HOUSE REMEMBERS</span><button type="button" data-close="home-exploration-modal">BACK TO THE DAY</button></footer></section></div>
    <div class="modal wardrobe-modal" id="wardrobe-modal" hidden><section class="modal-card wardrobe-card" role="dialog" aria-modal="true" aria-labelledby="wardrobe-title"><header><div><span class="map-eyebrow">CANDY’S BEDROOM · PERSONAL WARDROBE</span><h2 id="wardrobe-title">Your wardrobe</h2></div><button type="button" data-close="wardrobe-modal" aria-label="Close wardrobe">×</button></header><p id="wardrobe-current" class="wardrobe-current" aria-live="polite"></p><p class="small-note wardrobe-intro">Choose a complete outfit. Changing clothes is free and does not use part of the day. Previews describe the garments without showing a third-person avatar.</p><div id="wardrobe-outfits" class="wardrobe-outfits"></div><footer><span>YOUR CLOTHES · YOUR CHOICE</span><button type="button" data-close="wardrobe-modal">BACK TO THE ROOM</button></footer></section></div>
    <div class="modal computer-modal" id="computer-modal" hidden><section class="computer-shell" role="dialog" aria-modal="true" aria-labelledby="computer-title"><header><div><span class="map-eyebrow">CANDY’S DESKTOP · OFFLINE WORKSPACE</span><h2 id="computer-title">Personal computer</h2></div><button type="button" data-close="computer-modal" aria-label="Close computer">×</button></header><div class="computer-toolbar"><span id="computer-status">DESKTOP · READY</span><button type="button" id="computer-back-button" hidden>← DESKTOP</button></div><div class="computer-desktop" id="computer-desktop"></div><section class="computer-app-view" id="computer-app-view" hidden><div id="computer-app-content"></div></section><footer><span>LOCAL FILES · NO INTERNET CONNECTION REQUIRED</span><button type="button" data-close="computer-modal">CLOSE COMPUTER</button></footer></section></div>
    <div class="modal personal-activity-modal" id="personal-activity-modal" hidden><section class="modal-card personal-activity-card" role="dialog" aria-modal="true" aria-labelledby="personal-activity-title"><header><div><span class="map-eyebrow" id="personal-activity-context">CANDY · PERSONAL TIME</span><h2 id="personal-activity-title"></h2></div><button type="button" data-close="personal-activity-modal" aria-label="Close personal activity">×</button></header><section id="family-call-presentation" class="family-call-presentation" hidden aria-live="polite" aria-label="Family call details"><div class="family-call-avatar" id="family-call-avatar" aria-hidden="true"></div><div class="family-call-meta"><span id="family-call-mode"></span><strong id="family-call-contact"></strong><small id="family-call-status"></small></div><p id="family-call-note"></p></section><p id="personal-activity-text"></p><div id="personal-activity-choices" class="personal-activity-choices"></div><footer>YOUR TIME · YOUR CHOICE</footer></section></div>
    <div class="modal character-arc-modal" id="character-arc-modal" hidden><section class="modal-card character-arc-card" role="dialog" aria-modal="true" aria-labelledby="character-arc-title"><header><div><span class="map-eyebrow" id="character-arc-speaker">A NEIGHBOURHOOD STORY</span><h2 id="character-arc-title"></h2></div><button type="button" data-close="character-arc-modal" aria-label="Close story moment">×</button></header><p id="character-arc-text"></p><div id="character-arc-choices" class="character-arc-choices"></div><footer>YOUR CHOICE WILL BE REMEMBERED</footer></section></div>
    <div class="modal inspection-modal" id="interaction-modal" hidden><article class="inspection-card" role="dialog" aria-modal="true" aria-labelledby="inspection-title"><div class="inspection-kicker">A CLOSER LOOK</div><header><h2 id="inspection-title"></h2><button type="button" data-close="interaction-modal" aria-label="Close inspection">×</button></header><p id="inspection-detail"></p><div class="inspection-footer"><span>THE NEIGHBOURS · FIELD NOTES</span><button type="button" class="inspection-done" data-close="interaction-modal">BACK TO SCENE</button></div></article></div>
    <div class="modal town-map-modal" id="town-map-modal" hidden><div class="modal-card town-map-card" role="dialog" aria-modal="true" aria-labelledby="town-map-title"><header><div><span class="map-eyebrow">COASTAL KARNATAKA · FIELD GUIDE</span><h2 id="town-map-title">Around the neighbourhood</h2></div><button data-close="town-map-modal" aria-label="Close map">×</button></header><p class="small-note map-intro">A growing map of familiar corners, neighbourhood homes and places discovered during the story.</p><div class="town-map-layout"><div class="town-map-art" id="town-map-art" aria-label="Illustrated neighbourhood map"><div class="map-water"></div><div class="map-greenbelt"></div><div class="map-road map-road-main"></div><div class="map-road map-road-side"></div><div class="map-road map-road-lane"></div><span class="map-label map-label-north">NORTH</span><span class="map-label map-label-water">LAKE & GREENBELT</span><div id="town-map-pins"></div></div><aside class="map-location-panel"><span class="map-eyebrow">PLACE DETAILS</span><h3 id="map-location-name">Grandparents’ home</h3><span id="map-location-type" class="map-location-type">HOME</span><p id="map-location-description"></p><div class="map-current-note" id="map-current-note">YOU ARE HERE</div><button class="visit-location-button" id="visit-location-button" type="button" hidden>ENTER PLACE <span>→</span></button></aside></div><div class="map-directory-heading"><strong>PLACES IN THE FIRST WEEK</strong><span>Select a pin to learn more</span></div><div class="map-directory" id="map-directory"></div><p class="map-footnote">Choose a place to see its details. Neighbour homes can be visited when a resident is home and free; private rooms still require an invitation.</p></div></div>
    <div class="modal store-modal" id="store-modal" hidden><section class="store-interior" role="dialog" aria-modal="true" aria-labelledby="store-title"><header class="store-header"><div><span class="map-eyebrow">RAVI STORES · EST. 1998</span><h2 id="store-title">A little bit of everything</h2><p>Ceiling fan hums overhead. Somewhere behind the counter, a radio plays an old Kannada song.</p></div><button type="button" data-close="store-modal" aria-label="Leave Ravi Stores">×</button></header><div class="store-room"><div class="store-shelf"><span class="store-sign">BISCUITS · SNACKS</span><div class="store-goods"><button data-store-action="parle-g" type="button"><span class="goods-packet packet-yellow">PARLE-G</span><strong>Parle-G</strong><small>₹10 · biscuit</small></button><button data-store-action="good-day" type="button"><span class="goods-packet packet-brown">GOOD DAY</span><strong>Good Day</strong><small>₹20 · cookies</small></button><button data-store-action="mixture" type="button"><span class="goods-packet packet-red">MIXTURE</span><strong>Spicy mixture</strong><small>₹15 · savoury</small></button></div></div><div class="store-shelf grocery-shelf"><span class="store-sign">PANTRY STAPLES</span><div class="store-goods"><button data-store-action="eggs" type="button"><span class="goods-packet packet-cream">EGGS</span><strong>Half-dozen eggs</strong><small>₹45 · fresh</small></button><button data-store-action="bread" type="button"><span class="goods-packet packet-brown">BREAD</span><strong>Fresh bread loaf</strong><small>₹35 · bakery</small></button><button data-store-action="rava" type="button"><span class="goods-packet packet-yellow">RAVA</span><strong>Semolina</strong><small>₹40 · 500 g</small></button></div></div><div class="store-counter"><div class="counter-note">A small bell rests beside the weighing scale.</div><div class="counter-owner"><div class="owner-avatar">R</div><div><strong>Ravi uncle</strong><span>Shopkeeper · always in the middle of three things</span></div></div><button class="store-talk" data-store-action="talk-ravi" type="button">SAY HELLO <span>→</span></button></div><div class="store-shelf household-shelf"><span class="store-sign">HOUSEHOLD ESSENTIALS</span><div class="household-goods"><button data-store-action="soap" type="button">Soap <small>₹28</small></button><button data-store-action="tea-powder" type="button">Tea powder <small>₹65</small></button><button data-store-action="notebook" type="button">Ruled notebook <small>₹35</small></button></div></div></div><div class="store-finances"><div><span>YOUR WALLET</span><strong id="store-wallet">₹500</strong></div><div><span>YOUR BAG</span><strong id="store-inventory">Empty</strong></div></div><div class="store-detail" aria-live="polite"><span class="map-eyebrow">A CLOSER LOOK</span><p id="store-detail-text">The shelves are packed close together, but everything seems to have its place. Choose something to inspect, or say hello to Ravi uncle.</p><button id="store-buy-button" class="store-buy-button" type="button" hidden>BUY ITEM</button></div><footer class="store-footer"><span>OPEN MOST DAYS · MORNING TO EVENING</span><button type="button" data-close="store-modal">BACK TO TOWN MAP</button></footer></section></div>
    <div class="modal tea-stall-modal" id="tea-stall-modal" hidden><section class="tea-stall-interior" role="dialog" aria-modal="true" aria-labelledby="tea-stall-title"><header class="tea-stall-header"><div><span class="map-eyebrow">THE OLD JUNCTION · EST. 1987</span><h2 id="tea-stall-title">A cup before the road</h2><p>The kettle hisses behind the counter. Rain taps the blue tarpaulin roof while two regulars argue over the morning paper.</p></div><button type="button" data-close="tea-stall-modal" aria-label="Leave the tea stall">×</button></header><div class="tea-stall-scene"><div class="tea-stall-counter"><span class="tea-stall-sign">HOT TEA · COFFEE · TIFFIN</span><div class="tea-kettle" aria-hidden="true">♨</div><div><strong>The tea-stall owner</strong><p>“ಬನ್ನಿ, ಕೂತ್ಕೊಳ್ಳಿ. Tea ಬೇಕಾ? Fresh batch just now.”</p></div></div><div class="tea-stall-regulars"><span class="tea-stall-sign">THE REGULAR TABLE · PEOPLE COME AND GO</span><div id="tea-stall-regulars-live" aria-live="polite"><p>The familiar faces change with the hour. Someone usually has a newspaper open beside the tea glasses.</p></div></div><div class="tea-stall-menu"><span class="tea-stall-sign">TODAY’S CHALK MENU</span><button type="button" data-tea-order="tea" data-price="15"><strong>Ginger tea</strong><span>₹15</span></button><button type="button" data-tea-order="coffee" data-price="20"><strong>Filter coffee</strong><span>₹20</span></button><button type="button" data-tea-order="bajji" data-price="25"><strong>Onion bajji</strong><span>₹25</span></button></div><div class="tea-stall-seat"><span class="tea-stall-sign">A MOMENT TO YOURSELF</span><p id="tea-stall-detail" aria-live="polite">A steel tumbler lands on the counter with a soft ring. The owner gives you time to decide.</p><button type="button" data-tea-talk="owner">ASK WHAT’S FRESH</button><button type="button" data-tea-talk="seat">TAKE THE WINDOW SEAT</button></div></div><div class="tea-stall-wallet"><span>YOUR WALLET</span><strong id="tea-stall-wallet">₹500</strong><span id="tea-stall-wallet-note">Orders are recorded as purchases, not added to your bag.</span></div><footer class="store-footer"><span>A SMALL PLACE WITH A LONG MEMORY</span><button type="button" data-close="tea-stall-modal">BACK TO TOWN MAP</button></footer></section></div>
    <div class="modal bakery-modal" id="bakery-modal" hidden><section class="bakery-interior" role="dialog" aria-modal="true" aria-labelledby="bakery-title"><header class="bakery-header"><div><span class="map-eyebrow">KAVYA’S BAKERY · FRESH EVERY MORNING</span><h2 id="bakery-title">Something warm from the oven</h2><p>The glass counter catches the light. A tray is cooling near the back, and the room smells faintly of butter and toasted coconut.</p></div><button type="button" data-close="bakery-modal" aria-label="Leave the bakery">×</button></header><div class="bakery-scene"><div class="bakery-display"><span class="bakery-sign">TODAY’S COUNTER</span><div id="bakery-menu" class="bakery-menu"></div></div><aside class="bakery-counter"><div class="bakery-owner"><div class="bakery-owner-avatar">K</div><div><strong>Kavya</strong><span>Baker · remembers what regulars usually order</span></div></div><small class="business-staff-status" id="bakery-staff-status"></small><div class="bakery-customer-panel"><span class="map-eyebrow">AROUND THE WINDOW TABLE</span><p id="bakery-customer-presence">A few neighbours are stopping by for something warm.</p><small id="bakery-seating-note">A table is available for eating in.</small></div><button type="button" id="bakery-talk-button">ASK KAVYA WHAT’S FRESH</button><div class="bakery-detail" aria-live="polite"><span class="map-eyebrow">YOUR ORDER</span><p id="bakery-detail-text">Have a look through the counter. Kavya has just brought out a fresh tray.</p><button type="button" id="bakery-collect-button" hidden>COLLECT YOUR ORDER</button></div></aside></div><div class="bakery-wallet"><span>YOUR WALLET</span><strong id="bakery-wallet">₹500</strong></div><footer class="store-footer"><span>SMALL BATCHES · MADE FRESH · TAKE YOUR TIME</span><button type="button" data-close="bakery-modal">BACK TO TOWN MAP</button></footer></section></div>
    <div class="modal clothing-store-modal" id="clothing-store-modal" hidden><section class="clothing-store-interior" role="dialog" aria-modal="true" aria-labelledby="clothing-store-title"><header class="clothing-store-header"><div><span class="map-eyebrow">MITRA GARMENTS · EVERYDAY CLOTHING</span><h2 id="clothing-store-title">Something comfortable for the week</h2><p>Folded cotton shirts sit beside neatly arranged trousers. The shop is modest, bright and practical, with complete outfit combinations marked at straightforward prices.</p></div><button type="button" data-close="clothing-store-modal" aria-label="Leave Mitra Garments">×</button></header><div class="clothing-store-welcome"><div class="clothing-store-owner" aria-hidden="true">M</div><div><strong>The shopkeeper looks up from the counter.</strong><p>“Take your time. These are complete sets, so you can see exactly what comes with each one.”</p></div></div><div class="clothing-store-rack"><span class="map-eyebrow">READY-TO-WEAR SETS</span><div id="clothing-store-menu" class="clothing-store-menu"></div></div><div class="clothing-store-wallet"><span>YOUR WALLET</span><strong id="clothing-store-wallet">₹500</strong><span>Purchased outfits are saved directly to your wardrobe at home.</span></div><footer class="store-footer"><span>EVERYDAY FABRICS · CLEAR PRICES · NO PRESSURE</span><button type="button" data-close="clothing-store-modal">BACK TO TOWN</button></footer></section></div>
    <div class="modal boutique-modal" id="boutique-modal" hidden><section class="boutique-interior" role="dialog" aria-modal="true" aria-labelledby="boutique-title"><header class="boutique-header"><div><span class="map-eyebrow">THE PREMIUM BOUTIQUE · CURATED CLOTHING</span><h2 id="boutique-title">A quieter kind of quality</h2><p>A small, carefully edited collection. Considered fabrics, clean tailoring and thoughtful finishing — without loud labels or unnecessary fuss.</p></div><button type="button" data-close="boutique-modal" aria-label="Leave the boutique">×</button></header><div class="boutique-welcome"><span class="boutique-mark" aria-hidden="true">✦</span><p>Take your time. Each set is complete, and the fabric and fit notes are listed before you decide.</p></div><div class="boutique-rack"><span class="map-eyebrow">THE CURRENT EDIT · THREE COMPLETE SETS</span><div id="boutique-menu" class="boutique-menu"></div></div><div class="boutique-wallet"><span>YOUR WALLET</span><strong id="boutique-wallet">₹500</strong><small>Outfits are saved to your wardrobe. Purchases never change stats or relationships.</small></div><footer class="boutique-footer"><span>CURATED · UNHURRIED · OPEN MORNING TO EVENING</span><button type="button" data-close="boutique-modal">BACK TO TOWN</button></footer></section></div>
    <div class="modal barber-shop-modal" id="barber-shop-modal" hidden><section class="barber-shop-interior" role="dialog" aria-modal="true" aria-labelledby="barber-shop-title"><header class="barber-shop-header"><div><span class="map-eyebrow">THE CORNER BARBER · GROOMING SERVICES</span><h2 id="barber-shop-title">A little time for yourself</h2><p>A clean mirror catches the daylight. The barber sets a comb beside the chair and invites you to look through the simple service menu.</p></div><button type="button" data-close="barber-shop-modal" aria-label="Leave the barber shop">×</button></header><div class="barber-shop-welcome"><div class="barber-shop-mark" aria-hidden="true">✂</div><div><strong>“No rush. Tell me what you’d like today.”</strong><p>Choose a service below. Each service is charged at the displayed price and recorded in your spending history.</p></div></div><div class="barber-shop-services"><span class="map-eyebrow">GROOMING MENU</span><div id="barber-shop-menu" class="barber-shop-menu"></div></div><p id="barber-shop-feedback" class="barber-shop-feedback" aria-live="polite">The barber is ready when you are.</p><div class="barber-shop-wallet"><span>YOUR WALLET</span><strong id="barber-shop-wallet">₹500</strong></div><footer class="barber-shop-footer"><span>FIRST-PERSON BUILD · NO HAIRSTYLE PREVIEW YET</span><button type="button" data-close="barber-shop-modal">BACK TO TOWN</button></footer></section></div>
    <div class="modal boathouse-modal" id="boathouse-modal" hidden><section class="boathouse-interior" role="dialog" aria-modal="true" aria-labelledby="boathouse-title"><header class="boathouse-header"><div><span class="map-eyebrow">LAKESIDE BOATHOUSE · ROWBOAT LANDING</span><h2 id="boathouse-title">A slower way across the water</h2><p>A few wooden rowboats rest against the landing. Beyond them, reeds move in the breeze and the low green ridge sits quietly across the lake.</p></div><button type="button" data-close="boathouse-modal" aria-label="Leave the boathouse">×</button></header><div class="boathouse-scene"><div class="boathouse-water" aria-hidden="true"><span></span><span></span><span></span></div><div class="boathouse-note"><strong>Choose a rowboat outing from your daily activities.</strong><p>Each trip uses one in-game period and charges the fare shown. The landing operates in the morning and afternoon.</p></div></div><div class="boathouse-fares"><span>QUIET OUTINGS · NO RUSH</span><div><strong>Shoreline loop</strong><span>₹80</span></div><div><strong>Reed-bed birdwatching drift</strong><span>₹100</span></div><div><strong>Longer lake circuit</strong><span>₹140</span></div></div><footer class="boathouse-footer"><span>KEEP TO THE SHELTERED WATER · LEAVE THE BIRDS UNDISTURBED</span><button type="button" data-close="boathouse-modal">BACK TO THE DAY</button></footer></section></div>
    <div class="modal mall-modal" id="mall-modal" hidden><section class="mall-interior" role="dialog" aria-modal="true" aria-labelledby="mall-title"><header class="mall-header"><div><span class="map-eyebrow">GREENWAY MALL · TOWN CENTRE</span><h2 id="mall-title">A small change of scenery</h2><p>A compact two-level centre, open from morning through evening, with a bright atrium, a modest cinema and a small arcade. Individual activities keep their own schedules, so the matinee and workshops do not run late.</p></div><button type="button" data-close="mall-modal" aria-label="Leave Greenway Mall">×</button></header><div class="mall-attractions"><article><span class="mall-attraction-label">LEVEL 1 · CINEMA</span><h3>Greenway Screens</h3><p>A small, comfortable cinema with a simple matinee schedule.</p><strong>₹150 · MORNING / AFTERNOON</strong></article><article><span class="mall-attraction-label">LEVEL 2 · ARCADE</span><h3>Game Corner</h3><p>A handful of arcade machines for a quick, light-hearted break.</p><strong>₹80 · AFTERNOON / EVENING</strong></article><article><span class="mall-attraction-label">LEVEL 1 · BOOKS & PAPER</span><h3>Paper Lantern Bookshop</h3><p>Paperback fiction, travel writing, notebooks and a quiet chair by the window.</p><strong>FREE · MORNING TO EVENING</strong></article><article><span class="mall-attraction-label">LEVEL 2 · PHOTO BOOTH</span><h3>Little Moments</h3><p>Choose a backdrop and take home a small printed photo strip.</p><strong>₹60 · MORNING TO EVENING</strong></article><article><span class="mall-attraction-label">LEVEL 2 · ACTIVITY STUDIO</span><h3>Make &amp; Mend</h3><p>Beginner-friendly craft sessions with simple materials and a keepsake to take home.</p><strong>₹120 · MORNING / AFTERNOON</strong></article><article><span class="mall-attraction-label">LEVEL 2 · MINI BOWLING</span><h3>Pinwheel Lanes</h3><p>A short, relaxed bowling game in a compact two-lane corner.</p><strong>₹100 · AFTERNOON / EVENING</strong></article><article><span class="mall-attraction-label">ROOFTOP · OPEN AIR</span><h3>Sky Garden</h3><p>A small planted terrace with shaded seats and a view over the low rooftops.</p><strong>FREE · AFTERNOON / EVENING</strong></article></div><div class="mall-atrium-note"><strong>The atrium is open to everyone.</strong><p>Browse the window displays for free, or choose a cinema or arcade activity from the daily activities panel. Each activity uses one in-game period.</p></div><footer class="mall-footer"><span>COMPACT TOWN CENTRE · MORNING TO EVENING</span><button type="button" data-close="mall-modal">BACK TO THE DAY</button></footer></section></div>
    <div class="modal pharmacy-modal" id="pharmacy-modal" hidden><section class="pharmacy-interior" role="dialog" aria-modal="true" aria-labelledby="pharmacy-title"><header class="pharmacy-header"><div><span class="map-eyebrow">SAHANA PHARMACY · EVERYDAY ESSENTIALS</span><h2 id="pharmacy-title">A tidy little neighbourhood pharmacy</h2><p>Labels face forward on the shelves. Sahana is sorting a delivery behind the counter and looks up as you come in.</p></div><button type="button" data-close="pharmacy-modal" aria-label="Leave the pharmacy">×</button></header><div class="pharmacy-layout"><div class="pharmacy-shelves"><span class="pharmacy-shelf-label">PRODUCTS & EVERYDAY SUPPLIES</span><div id="pharmacy-menu" class="pharmacy-menu"></div></div><aside class="pharmacy-counter"><div class="pharmacist-profile"><div class="pharmacist-avatar">S</div><div><strong>Sahana</strong><span>Pharmacist · helpful with product information</span></div></div><small class="business-staff-status" id="pharmacy-staff-status"></small><p id="pharmacy-detail-text">You can browse the shelves or ask Sahana a general question about the products here.</p><div id="pharmacy-questions" class="pharmacy-questions"><button type="button" data-pharmacy-question="first-aid">Where are the first-aid supplies?</button><button type="button" data-pharmacy-question="sunscreen">How should I compare sunscreen labels?</button><button type="button" data-pharmacy-question="thermometer">Do you have a household thermometer?</button></div></aside></div><div class="pharmacy-wallet"><span>YOUR WALLET</span><strong id="pharmacy-wallet">₹500</strong><span id="pharmacy-bag-note">Purchased essentials are added to your bag.</span></div><footer class="store-footer"><span>GENERAL PRODUCT INFORMATION · FOLLOW LABEL DIRECTIONS</span><button type="button" data-close="pharmacy-modal">BACK TO TOWN MAP</button></footer></section></div>
    <div class="modal market-modal" id="market-modal" hidden><section class="market-interior" role="dialog" aria-modal="true" aria-labelledby="market-title"><header class="market-header"><div><span class="map-eyebrow">MORNING MARKET · OPEN-AIR STALLS</span><h2 id="market-title">The market is already awake</h2><p>Canvas awnings move in the breeze. Crates are stacked beside the stalls, and the air smells of wet leaves and fresh produce.</p></div><button type="button" data-close="market-modal" aria-label="Leave the market">×</button></header><section class="market-ambient-social" id="market-ambient-social" hidden aria-label="A conversation nearby" aria-live="polite"><span class="map-eyebrow">A CONVERSATION NEARBY</span><p id="market-ambient-social-text"></p><button type="button" id="market-ambient-social-join" hidden>JOIN THE CONVERSATION</button></section><nav class="market-stall-tabs" id="market-stall-tabs" aria-label="Market stalls"></nav><div class="market-layout"><aside class="market-vendor-card"><div class="market-vendor-avatar" id="market-vendor-avatar">R</div><strong id="market-vendor-name">Ramesh</strong><span id="market-vendor-role">Produce seller</span><small class="business-staff-status" id="market-vendor-status"></small><p id="market-vendor-greeting"></p><button type="button" id="market-ask-vendor">ASK WHAT’S FRESH TODAY</button><p class="market-vendor-answer" id="market-vendor-answer"></p></aside><section class="market-products-area"><span class="map-eyebrow">ON THE STALL TODAY</span><div id="market-products" class="market-products"></div></section></div><section class="market-basket" aria-label="Shopping basket"><div><span class="map-eyebrow">YOUR MARKET BASKET</span><strong id="market-basket-summary">0 items · ₹0</strong><small id="market-basket-note">The displayed daily price is the price charged at checkout.</small></div><div class="market-basket-actions"><button type="button" id="market-basket-clear">CLEAR</button><button type="button" id="market-basket-checkout" disabled>CHECK OUT</button></div></section><div class="market-wallet"><span>YOUR WALLET</span><strong id="market-wallet">₹500</strong><span>Checkout adds every item to your bag.</span></div><footer class="store-footer"><span>LOCAL PRODUCE · MORNING DELIVERIES</span><button type="button" data-close="market-modal">BACK TO TOWN MAP</button></footer></section></div>
    <div class="modal cafe-modal" id="cafe-modal" hidden><section class="cafe-interior" role="dialog" aria-modal="true" aria-labelledby="cafe-title"><header class="cafe-header"><div><span class="map-eyebrow">THE CORNER CAFÉ · COFFEE & LIGHT FOOD</span><h2 id="cafe-title">A quiet table by the window</h2><p id="cafe-header-description">The front windows are open. Cups clink softly near the counter, and the afternoon light settles across the tables.</p></div><button type="button" data-close="cafe-modal" aria-label="Leave the cafe">×</button></header><div class="cafe-layout"><section class="cafe-menu-area"><span class="map-eyebrow">SHORT MENU · MADE TO ORDER</span><section id="cafe-customer-panel" class="cafe-customer-panel" aria-live="polite"><strong id="cafe-customer-label">A QUIET MORNING</strong><p id="cafe-customer-description"></p></section><div id="cafe-menu" class="cafe-menu"></div></section><aside class="cafe-counter"><div class="cafe-owner"><div class="cafe-owner-avatar">N</div><div><strong>Nikhil</strong><span>Café owner · knows the quieter corners</span></div></div><small class="business-staff-status" id="cafe-staff-status"></small><button type="button" id="cafe-talk-button">ASK NIKHIL ABOUT THE CAFÉ</button><div class="cafe-detail"><span class="map-eyebrow">YOUR ORDER & TABLE</span><p id="cafe-detail-text">Choose something from the menu, then settle into one of the tables.</p><button type="button" id="cafe-collect-button" hidden>COLLECT YOUR ORDER</button></div><div class="cafe-seating"><span class="map-eyebrow">CHOOSE A SEAT</span><div id="cafe-seat-options"></div></div></aside></div><div class="cafe-wallet"><span>YOUR WALLET</span><strong id="cafe-wallet">₹500</strong><span>Orders are served here.</span></div><footer class="store-footer"><span>A QUIET PLACE TO PAUSE</span><button type="button" data-close="cafe-modal">BACK TO TOWN MAP</button></footer></section></div>
    <div class="modal inventory-modal" id="inventory-modal" hidden><div class="modal-card inventory-card" role="dialog" aria-modal="true" aria-labelledby="inventory-title"><header><div><span class="map-eyebrow">PERSONAL BELONGINGS</span><h2 id="inventory-title">My bag</h2></div><button data-close="inventory-modal" aria-label="Close inventory">×</button></header><section class="inventory-balance"><span>WALLET BALANCE</span><strong id="inventory-wallet">₹500</strong></section><section class="inventory-section"><h3>WHAT I'M CARRYING</h3><div id="inventory-items" class="inventory-items"><p class="inventory-empty">Your bag is empty. Nothing wrong with travelling light.</p></div></section><section class="inventory-section"><h3>RECENT TRANSACTIONS</h3><div id="inventory-transactions" class="inventory-transactions"><p class="inventory-empty">No purchases or income recorded yet.</p></div></section><footer class="inventory-footer"><span>YOUR BELONGINGS ARE SAVED WITH YOUR STORY</span><button type="button" data-close="inventory-modal">CLOSE BAG</button></footer></div></div>
    <div class="modal phone-modal" id="phone-modal" hidden><div class="modal-card phone-card" role="dialog" aria-modal="true" aria-labelledby="phone-title"><header><div><span class="map-eyebrow">PERSONAL DEVICE · LANE NETWORK</span><h2 id="phone-title">Phone</h2></div><button data-close="phone-modal" aria-label="Close phone">×</button></header><nav class="phone-app-tabs" id="phone-app-tabs" aria-label="Phone apps"></nav><div class="phone-app-content"><section class="phone-app-view" id="phone-home-view" hidden><div id="phone-home-content" class="phone-home-content"></div></section><section class="phone-app-view" id="phone-messages-view"><div class="phone-thread"><div class="phone-thread-heading"><div class="group-avatar">L</div><div><strong>Lane Residents</strong><span>Neighbourhood group</span></div><span class="group-status">GROUP</span></div><div class="phone-messages" id="phone-messages" aria-live="polite"><p class="phone-empty">No messages yet. The neighbourhood is quiet for now.</p></div><form id="phone-message-composer" class="phone-message-composer"><label for="phone-message-draft">Write to Lane Residents</label><textarea id="phone-message-draft" rows="3" maxlength="300" placeholder="Write a message to the group…" aria-describedby="phone-message-composer-note"></textarea><div class="phone-message-composer-actions"><small id="phone-message-count">0 / 300</small><button id="phone-message-send" type="submit" disabled>SEND MESSAGE</button></div><p id="phone-message-composer-note" class="phone-message-composer-note">Your message is saved with this game slot. Neighbours reply only when a story message arrives; sending a note does not create an automatic reply.</p></form></div></section><section class="phone-app-view" id="phone-private-view" hidden><div id="phone-private-threads" class="phone-private-threads"></div></section><section class="phone-app-view" id="phone-calls-view" hidden><div id="phone-calls-content" class="phone-calls-content"></div></section><section class="phone-app-view" id="phone-feed-view" hidden><div id="phone-feed-posts" class="phone-feed-posts"></div></section><section class="phone-app-view" id="phone-contacts-view" hidden><div id="phone-contact-list" class="phone-contact-directory"></div><p class="phone-privacy-note">Your family is always here. Neighbours appear after you have exchanged a few words; private numbers are shared only when the story establishes an exchange.</p></section><section class="phone-app-view" id="phone-calendar-view" hidden><div id="phone-calendar-content" class="phone-calendar-content"></div></section><section class="phone-app-view" id="phone-notifications-view" hidden><div id="phone-notifications-content" class="phone-notifications-content"></div></section><section class="phone-app-view" id="phone-plans-view" hidden><div id="phone-plans-content" class="phone-plans-content"></div></section><section class="phone-app-view" id="phone-camera-view" hidden><div id="phone-camera-content" class="phone-camera-content"></div></section><section class="phone-app-view" id="phone-gallery-view" hidden><div id="phone-gallery-content" class="phone-gallery-content"></div></section><section class="phone-app-view" id="phone-shared-view" hidden><div id="phone-shared-content" class="phone-shared-content"></div></section><section class="phone-app-view" id="phone-games-view" hidden><div id="phone-games-content" class="phone-games-content"></div></section></div><footer class="phone-footer"><span id="phone-footer-note">GROUP MESSAGES APPEAR AS YOUR STORY UNFOLDS</span><button type="button" data-close="phone-modal">CLOSE PHONE</button></footer></div></div>
    <div class="modal town-life-modal" id="town-life-modal" hidden><div class="modal-card town-life-card" role="dialog" aria-modal="true" aria-labelledby="town-life-title"><header><div><span class="map-eyebrow">CHAPTER ONE · AUTHORED ROUTINES</span><h2 id="town-life-title">Who’s around</h2></div><button data-close="town-life-modal" aria-label="Close town life">×</button></header><p class="small-note">A small view of the neighbours’ established plans for this story moment. It shows authored availability, not live tracking.</p><div id="town-life-presence" class="town-life-presence"></div><footer class="phone-footer"><span>THE TOWN KEEPS ITS OWN RHYTHM</span><button type="button" data-close="town-life-modal">BACK TO STORY</button></footer></div></div>
    <div class="modal" id="history-modal" hidden><div class="modal-card"><header><h2>Dialogue history</h2><button data-close="history-modal">×</button></header><div id="history-content"></div></div></div>
    <div class="modal" id="people-modal" hidden><div class="modal-card"><header><h2>People I've met</h2><button data-close="people-modal">×</button></header><p class="small-note">A few faces are becoming familiar. The rest takes time.</p><div id="people-content"></div></div></div>
    <div class="modal" id="settings-modal" hidden><div class="modal-card settings-card"><header><h2>Settings</h2><button data-close="settings-modal">×</button></header><label>Dialogue text size <select id="text-size"><option value="1">Normal</option><option value="1.12">Large</option><option value="1.24">Extra large</option></select></label><label>Text speed <select id="text-speed"><option value="slow">Slow</option><option value="normal" selected>Normal</option><option value="fast">Fast</option><option value="instant">Instant</option></select></label><label class="settings-checkbox"><input type="checkbox" id="skip-read-text" checked> Skip text I've already read</label><div class="settings-slot-note" id="settings-slot-note">ACTIVE SAVE · SLOT 1</div><p class="small-note">Autosave records story choices, activities and completed dialogue. Settings apply to every save slot.</p><p class="small-note">When enabled, previously read passages without choices advance automatically. Choice scenes and endings still wait for you.</p></div></div>
    <div class="modal world-calendar-modal" id="calendar-modal" hidden><section class="modal-card world-calendar-card" role="dialog" aria-modal="true" aria-labelledby="calendar-month-title"><header><div><span class="map-eyebrow">THE TOWN · CALENDAR & WEATHER</span><h2 id="calendar-month-title"></h2></div><button data-close="calendar-modal" aria-label="Close calendar">×</button></header><div class="calendar-toolbar"><button id="calendar-prev" type="button" aria-label="Previous month">←</button><span id="calendar-current-date"></span><button id="calendar-next" type="button" aria-label="Next month">→</button></div><div class="calendar-weekdays"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div><div id="calendar-grid" class="calendar-grid"></div><div id="calendar-day-detail" class="calendar-day-detail"></div><div id="calendar-upcoming" class="calendar-upcoming"></div></section></div>
    <div class="modal journal-modal" id="journal-modal" hidden><section class="modal-card journal-card" role="dialog" aria-modal="true" aria-labelledby="journal-title"><header><div><span class="map-eyebrow">CANDY · PRIVATE NOTES</span><h2 id="journal-title">Journal</h2></div><button data-close="journal-modal" aria-label="Close journal">×</button></header><div class="journal-toolbar"><span id="journal-count">0 ENTRIES</span><select id="journal-filter" aria-label="Filter journal entries"><option value="all">All entries</option><option value="story">Story</option><option value="people">People</option><option value="personal">Personal</option><option value="activity">Activities</option><option value="festival">Festivals</option></select></div><div id="journal-entry-list" class="journal-entry-list"></div></section></div>
    <div class="modal save-slots-modal" id="save-slots-modal" hidden><div class="modal-card save-slots-card" role="dialog" aria-modal="true" aria-labelledby="save-slots-title"><header><div><span class="map-eyebrow">LOCAL SAVES · FIVE SLOTS</span><h2 id="save-slots-title">Save slots</h2></div><button data-close="save-slots-modal" aria-label="Close save slots">×</button></header><p id="save-slots-note" class="small-note">Choose a saved story to continue.</p><div id="save-slot-list" class="save-slot-list"></div><footer class="save-slots-footer"><span id="save-slots-active">ACTIVE SLOT · SLOT 1</span><button type="button" data-close="save-slots-modal">CLOSE</button></footer></div></div>
    <div class="modal menu-modal" id="menu-modal" hidden><div class="modal-card menu-card" role="dialog" aria-modal="true" aria-labelledby="menu-title"><header><h2 id="menu-title">The Neighbours</h2><button data-close="menu-modal" aria-label="Close menu">×</button></header><p class="small-note">Take a moment. Your story is saved on this device.</p><div class="menu-actions"><button id="resume-button" class="menu-action primary-menu-action">RESUME STORY <span>→</span></button><button id="menu-save-button" class="menu-action">SAVE CURRENT SLOT</button><button id="menu-save-slots-button" class="menu-action">SAVE SLOTS</button><button id="menu-calendar-button" class="menu-action">CALENDAR</button><button id="menu-journal-button" class="menu-action">JOURNAL</button><button id="menu-settings-button" class="menu-action">SETTINGS</button><button id="return-title-button" class="menu-action">RETURN TO TITLE</button></div></div></div>
    <div class="modal" id="credits-modal" hidden><div class="modal-card credits-card"><header><h2>Credits</h2><button data-close="credits-modal" aria-label="Close credits">×</button></header><p><strong>THE NEIGHBOURS</strong><br>A quiet, character-driven story about familiar places and the people who make them feel like home.</p><p class="small-note">An independent original project. Story, interface and implementation are being developed for this game.</p></div></div>
    <div class="toast" id="toast" role="status"></div>
  </section>
  <footer class="bottom-bar"><span>CHAPTER 01</span><span>A PLACE TO STAY</span><span id="progress">NEW STORY</span></footer>
</main>`;

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
let state: SaveData = freshState();
let devSandboxActive = false;
let devOriginalState: SaveData | null = null;
let devOriginalNeighbourVisit: NeighbourHomeVisit | null = null;
type SaveSlotMode = 'load' | 'save' | 'new';
type TextSpeed = 'slow' | 'normal' | 'fast' | 'instant';
let activeSlotId = 'slot-1';
let saveSlotMode: SaveSlotMode = 'load';
let pendingOverwriteSlot: string | null = null;
let textScale = 1;
let textSpeed: TextSpeed = 'normal';
let skipReadText = true;
let isTyping = false;
let typingTimer: number | null = null;
let autoSkipTimer: number | null = null;
let dialogueFullText = '';
let calendarMonthOffset = 0;
let selectedCalendarDate: Date | null = null;
let toastTimer = 0;
let lastInspectionTrigger: HTMLButtonElement | null = null;
let selectedMapLocation = 'home';
let selectedStoreItem: string | null = null;
let selectedHomeRoom: HomeRoom['id'] = 'living-room';
let selectedHomeHotspot: string | null = null;
let selectedPetId: PetId | null = null;
let selectedPetFeedback: string | null = null;
let wardrobeReturnFocus: HTMLButtonElement | null = null;
let activeNeighbourVisit: NeighbourHomeVisit | null = null;
let neighbourHomeActionFeedback: { homeId: string; roomId: string; hotspotId: string; text: string } | null = null;
const NEIGHBOUR_HOME_LOCATIONS: { homeId: NeighbourHouseId; locationId: WorldState['locationId']; residentIds: string[]; requiresFlag?: string }[] = [
  { homeId: 'ananya-home', locationId: 'ananya', residentIds: ['ananya'], requiresFlag: 'met-ananya' },
  { homeId: 'meera-home', locationId: 'meera-home', residentIds: ['meera'], requiresFlag: 'met-meera' },
  { homeId: 'devika-home', locationId: 'devika-home', residentIds: ['devika'], requiresFlag: 'returned-devika-folder' },
  { homeId: 'shetty-home', locationId: 'shetty-home', residentIds: ['kiran-shetty', 'deepa-shetty', 'isha-shetty', 'kabir-shetty'] },
  { homeId: 'nayak-home', locationId: 'nayak-home', residentIds: ['sandeep-nayak', 'kavitha-nayak', 'rohan-nayak', 'tara-nayak'] }
];
let activePhoneTab: 'home' | 'messages' | 'private' | 'calls' | 'feed' | 'contacts' | 'calendar' | 'notifications' | 'plans' | 'camera' | 'gallery' | 'shared' | 'games' = 'home';
let activeComputerFolder = 'All files';
let selectedPhoneCalendarDay = '';
let selectedPhoneTarget: { tab: 'messages' | 'private' | 'feed' | 'calendar'; id: string } | null = null;
let activeComputerApp: 'desktop' | 'workspace' | 'projects' | 'freelance' | 'browser' | 'files' | 'notes' | 'notebooks' | 'spreadsheets' | 'email' | 'harbour' | 'arcade' | 'learning' = 'desktop';
let battleState: BattleState = createBattleState();
let battleStop: (() => void) | null = null;
let activeBattleSurface: 'computer' | 'phone' | null = null;
let tideboundStop: (() => void) | null = null;
let activeTideboundSurface: 'computer' | 'phone' | null = null;
let battleCompletionRecorded = false;
let activeComputerTaskId: string | null = null;
let activeComputerLearningTargetId = '';
let activeComputerNoteId: string | null = null;
let activeComputerFileId: string | null = null;
let activeComputerNotebookId = '';
let activeSpreadsheetId = '';
let selectedSpreadsheetCell = 'A1';
let activeComputerMailFolder: 'inbox' | 'starred' | 'sent' | 'drafts' | 'archive' | 'trash' = 'inbox';
let selectedComputerMailId = '';
let editingComputerMailId = '';
let newComputerMailSeed: { to: string; subject: string; body: string } | null = null;
let activeCutscene: CutscenePlayback | null = null;
let activeMarketStall = 'produce';
let marketBasket: Record<string, number> = {};
let marketVendorAnswer = '';
let selectedCafeSeat = 'window';
let stopPortraitBlink: (() => void) | null = null;
let activeBlinkCharacter: CharacterKey | null = null;



function toast(message: string): void {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('visible'), 1800);
}
type PhoneMessage = { id: string; sender: string; body: string; day: string; requiresFlag: string };
type PhoneReplyChoice = { id: string; label: string; response: string; objectiveAction?: 'accept' | 'decline' };
type PhoneThread = { id: string; name: string; day: string; requiresFlag: string; prompt: string; replies: PhoneReplyChoice[] };
type NeighbourhoodPost = { id: string; author: string; role: string; day: string; requiresFlag: string; body: string };
const phoneMessages: PhoneMessage[] = [
  { id: 'lane-welcome', sender: 'Ananya Rao', day: 'TUESDAY', requiresFlag: 'joined-lane-group', body: 'Welcome to the group, Candy! Don’t worry if the notifications get noisy. Most of us mute it anyway 😄' },
  { id: 'meera-photo-update', sender: 'Meera Iyer', day: 'WEDNESDAY', requiresFlag: 'asked-meera-about-photography', body: 'Tiny update: got the rain-on-leaves shot in the end. ಬೆಳಕು finally cooperated.' },
  { id: 'devika-noticeboard', sender: 'Devika Menon', day: 'THURSDAY', requiresFlag: 'returned-devika-folder', body: 'For anyone heading to the square: the noticeboard has the revised water-supply schedule. Please use the latest sheet, not the old photo circulating here.' }
];
const phoneContacts: { id: string; name: string; role: string; flag: string; family?: boolean; callCharacter?: 'lakshmi' | 'raghav' | 'nandini' | 'arjun'; privateChat?: boolean }[] = [
  { id: 'lakshmi', name: 'Lakshmi · Amma', role: 'Immediate family · Mother', flag: '', family: true, callCharacter: 'lakshmi', privateChat: true },
  { id: 'raghav', name: 'Raghav · Appa', role: 'Immediate family · Father', flag: '', family: true, callCharacter: 'raghav', privateChat: false },
  { id: 'nandini', name: 'Nandini · Akka', role: 'Immediate family · Older sister', flag: '', family: true, callCharacter: 'nandini', privateChat: true },
  { id: 'arjun', name: 'Arjun Rao', role: 'Immediate family · Older brother', flag: '', family: true, callCharacter: 'arjun', privateChat: false },
  { id: 'ananya', name: 'Ananya Rao', role: 'Neighbour · Interior designer', flag: 'met-ananya', privateChat: true },
  { id: 'meera', name: 'Meera Iyer', role: 'Neighbour · Photographer', flag: 'met-meera', privateChat: true },
  { id: 'devika', name: 'Devika Menon', role: 'Neighbour · Legal consultant', flag: 'returned-devika-folder', privateChat: true }
];
const phoneThreads: PhoneThread[] = [
  {
    id: 'ananya', name: 'Ananya Rao', day: 'TUESDAY', requiresFlag: 'met-ananya',
    prompt: 'We’re thinking of getting the lane cleaned up Saturday next week. Are you free to help for a little while?',
    replies: [
      { id: 'available', label: 'I can come by for a bit.', response: 'That would be lovely. No pressure about the whole morning; even a little help matters.', objectiveAction: 'accept' },
      { id: 'unsure', label: 'I’m not sure yet. I’ll let you know.', response: 'Of course. We’ll work it out when the weekend gets closer.' },
      { id: 'cant-make-it', label: 'I can’t make it this Saturday.', response: 'No worries at all. We’ll manage, and there will be other chances to help.', objectiveAction: 'decline' }
    ]
  },
  {
    id: 'meera', name: 'Meera Iyer', day: 'WEDNESDAY', requiresFlag: 'met-meera',
    prompt: 'I got a few photographs from the walk. The light was doing something rather nice near the water channel.',
    replies: [
      { id: 'see-photos', label: 'I’d like to see them.', response: 'I’ll show you next time. One of them came out better than I expected.' },
      { id: 'walk-again', label: 'Maybe we can take another walk sometime.', response: 'I’d like that. I know a couple of quieter paths beyond the square.' }
    ]
  },
  {
    id: 'devika', name: 'Devika Menon', day: 'THURSDAY', requiresFlag: 'returned-devika-folder',
    prompt: 'I found the book I mentioned. I can leave it with Ajji if that is easier.',
    replies: [
      { id: 'thank-you', label: 'That would be very kind. Thank you.', response: 'No trouble. I’ll make sure it reaches her.' },
      { id: 'collect', label: 'I can collect it when I’m nearby.', response: 'That works. Send a message before you come; I may be out.' }
    ]
  }
];
const neighbourhoodPosts: NeighbourhoodPost[] = [
  { id: 'ananya-plants', author: 'Ananya Rao', role: 'A little corner of home', day: 'TUESDAY', requiresFlag: 'met-ananya', body: 'Moved the jasmine pots closer to the wall before the rain. The children insist the smallest one is their responsibility now. We will see how that goes. 🌿' },
  { id: 'meera-light', author: 'Meera Iyer', role: 'From today’s walk', day: 'WEDNESDAY', requiresFlag: 'met-meera', body: 'The green path was almost empty this morning. A little mist over the channel and the kind of light that makes you stop walking for a minute.' },
  { id: 'devika-notice', author: 'Devika Menon', role: 'Community notice', day: 'THURSDAY', requiresFlag: 'returned-devika-folder', body: 'A reminder: the revised water-supply schedule is on the square noticeboard. Please check the latest sheet before sharing older photographs.' }
];

function unlockedPhoneMessages(): PhoneMessage[] {
  return phoneMessages.filter(message => state.flags.includes(message.requiresFlag));
}
function currentPhoneReminderPeriod(): Exclude<PhoneReminderPeriod, 'ANYTIME'> {
  if (state.mode === 'story') {
    const period = story[state.beatId]?.period?.toUpperCase();
    if (period === 'MORNING' || period === 'AFTERNOON' || period === 'EVENING' || period === 'NIGHT') return period;
  }
  return currentWorldPeriod(state.world);
}

function getPhoneAppIndicatorCounts(): { messages: number; private: number; feed: number; calendar: number; notifications: number } {
  const todayIndex = getObjectiveDayIndex();
  const dayContext = { flags: state.flags, dayIndex: todayIndex };
  const messages = unlockedPhoneMessages().filter(message => !state.readMessages.includes(message.id)).length;
  const privateThreads = phoneThreads.filter(thread => state.flags.includes(thread.requiresFlag) && !state.flags.includes('phone-thread-read:' + thread.id)).length;
  const authoredPrivateMessages = AUTHORED_PHONE_CONVERSATIONS.filter(conversation => isAuthoredPhoneConversationUnread(conversation, state.flags)).length;
  const playerOriginatedPrivateMessages = getUnreadMeeraPlayerMessages(state.flags).length;
  const legacyPosts = neighbourhoodPosts.filter(post => state.flags.includes(post.requiresFlag) && !state.flags.includes('phone-feed-seen:' + post.id)).length;
  const authoredPosts = getPublishedSocialFeedPosts(state.flags).filter(post => !state.flags.includes('phone-feed-seen:' + post.id)).length;
  const posts = legacyPosts + authoredPosts;
  const familyCheckIns = getFamilyCheckIns(getObjectiveDayIndex()).filter(message => !state.readMessages.includes(message.id)).length;
  const reminders = getDuePhoneReminders(state.flags, getObjectiveDayIndex(), currentPhoneReminderPeriod()).length;
  const plansToday = getScheduledObjectivesForDay(OBJECTIVES, todayIndex, dayContext)
    .filter(plan => getObjectiveStatus(plan, dayContext) === 'active').length;
  return {
    messages,
    private: privateThreads + familyCheckIns + authoredPrivateMessages + playerOriginatedPrivateMessages,
    feed: posts,
    calendar: reminders + plansToday,
    notifications: messages + privateThreads + familyCheckIns + authoredPrivateMessages + playerOriginatedPrivateMessages + posts + reminders + plansToday
  };
}

function updatePhoneBadge(): void {
  if (ensureSocialFeedPublicationStamp()) save(true);
  const unread = getPhoneAppIndicatorCounts().notifications;
  const badge = $('#phone-unread');
  badge.hidden = unread === 0;
  badge.textContent = unread > 9 ? '9+' : String(unread);
}
function renderPhoneTabs(): void {
  const tabs = $('#phone-app-tabs');
  tabs.innerHTML = '';
  const definitions = [
    { id: 'home', label: 'HOME' },
    { id: 'messages', label: 'MESSAGES' },
    { id: 'private', label: 'PRIVATE' },
    { id: 'calls', label: 'CALLS' },
    { id: 'feed', label: 'NEIGHBOURHOOD' },
    { id: 'contacts', label: 'CONTACTS' },
    { id: 'calendar', label: 'CALENDAR' },
    { id: 'notifications', label: 'ALERTS' },
    { id: 'plans', label: 'MY PLANS' },
    { id: 'camera', label: 'CAMERA' },
    { id: 'gallery', label: 'GALLERY' },
    { id: 'shared', label: 'SHARED' },
    { id: 'games', label: 'GAMES' }
  ] as const;
  for (const tab of definitions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = tab.label;
    button.className = activePhoneTab === tab.id ? 'is-current' : '';
    button.setAttribute('aria-pressed', String(activePhoneTab === tab.id));
    button.addEventListener('click', () => {
      activePhoneTab = tab.id;
      renderPhone();
    });
    tabs.append(button);
  }
}

function renderPhoneHome(): void {
  const container = $('#phone-home-content');
  container.innerHTML = '';
  const heading = document.createElement('header');
  heading.className = 'phone-home-heading';
  const title = document.createElement('div');
  const kicker = document.createElement('span');
  kicker.className = 'map-eyebrow';
  kicker.textContent = 'LANE NETWORK · PERSONAL DEVICE';
  const name = document.createElement('h3');
  name.textContent = 'Your phone';
  const detail = document.createElement('p');
  detail.textContent = 'Everything in one place. Choose an app and pick up where you left off.';
  title.append(kicker, name, detail);
  const clock = document.createElement('div');
  clock.className = 'phone-home-clock';
  const day = document.createElement('strong');
  day.textContent = currentWorldDay(state.world);
  const period = document.createElement('span');
  period.textContent = currentWorldPeriod(state.world);
  clock.append(day, period);
  heading.append(title, clock);
  container.append(heading);

  const indicators = getPhoneAppIndicatorCounts();
  const apps = [
    { id: 'messages', title: 'Messages', detail: 'Neighbourhood group chat', icon: '✉', count: indicators.messages },
    { id: 'private', title: 'Private', detail: 'Family and neighbour threads', icon: '▣', count: indicators.private },
    { id: 'calls', title: 'Calls', detail: 'Family voice and story calls', icon: '☎', count: 0 },
    { id: 'feed', title: 'Neighbourhood', detail: 'Local posts and reactions', icon: '⌂', count: indicators.feed },
    { id: 'contacts', title: 'Contacts', detail: 'People you have met', icon: '◉', count: 0 },
    { id: 'calendar', title: 'Calendar', detail: 'Town dates and reminders', icon: '▦', count: indicators.calendar },
    { id: 'notifications', title: 'Alerts', detail: 'Messages and story updates', icon: '!', count: indicators.notifications },
    { id: 'plans', title: 'My Plans', detail: 'Invitations and commitments', icon: '✓', count: 0 },
    { id: 'camera', title: 'Camera', detail: 'Save a moment from today', icon: '◎', count: 0 },
    { id: 'gallery', title: 'Gallery', detail: 'Your saved photo memories', icon: '▧', count: 0 },
    { id: 'shared', title: 'Shared', detail: 'Files between your devices', icon: '⇄', count: getComputerHandoffs(state.flags).filter(item => item.direction === 'to-phone').length },
    { id: 'games', title: 'Games', detail: 'Offline games for your phone', icon: '▷', count: 0 }
  ] as const;
  const grid = document.createElement('div');
  grid.className = 'phone-home-app-grid';
  for (const app of apps) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'phone-home-app';
    const badgeLabel = app.count > 0 ? ', ' + app.count + ' items' : '';
    button.setAttribute('aria-label', app.title + ': ' + app.detail + badgeLabel);
    const icon = document.createElement('span');
    icon.className = 'phone-home-app-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = app.icon;
    const appName = document.createElement('strong');
    appName.textContent = app.title;
    const appDetail = document.createElement('small');
    appDetail.textContent = app.detail;
    button.append(icon, appName, appDetail);
    if (app.count > 0) {
      const badge = document.createElement('span');
      badge.className = 'phone-home-app-badge';
      badge.textContent = app.count > 9 ? '9+' : String(app.count);
      badge.setAttribute('aria-hidden', 'true');
      button.append(badge);
    }
    button.addEventListener('click', () => {
      activePhoneTab = app.id;
      renderPhone();
    });
    grid.append(button);
  }
  container.append(grid);
}

function renderPhoneGames(container: HTMLElement): void {
  if (activeBattleSurface === 'phone') stopBattleArena();
  if (activeTideboundSurface === 'phone' && tideboundStop) { tideboundStop(); tideboundStop = null; }
  container.innerHTML = '';
  const progress = getTideboundProgress(state.flags);
  const shell = document.createElement('section');
  shell.className = 'phone-game-library';
  shell.innerHTML = '<header class="phone-game-library-heading"><small>OFFLINE · TOUCH-READY</small><h3>Games</h3><p>Pick up a quick game. Your progress stays in this save slot.</p></header><div class="phone-game-grid"><article class="phone-game-card"><span class="computer-arcade-tag">ACTION · SURVIVAL ARENA</span><h4>Last Stand</h4><p>Drop into the arena, gather supplies and outlast eleven opponents. Use the touch joystick, auto-targeted fire and reload controls.</p><small>REAL-TIME · OFFLINE</small><button type="button" data-phone-play-last-stand>PLAY LAST STAND</button></article><article class="phone-game-card"><span class="computer-arcade-tag">ADVENTURE · EXPLORATION</span><h4>Tidebound Trail</h4><p>Explore four coastal stages, collect signal markers, avoid tide hazards and reach the beacon.</p><small>STAGE ' + progress.unlockedLevel + ' / ' + TIDEBOUND_LEVELS.length + ' UNLOCKED · ' + progress.completedLevels.length + ' CLEARED</small><button type="button" data-phone-play-tidebound>PLAY TIDEBOUND TRAIL</button></article><article class="phone-game-card"><span class="computer-arcade-tag">MANAGEMENT · COASTAL CAFÉ</span><h4>Harbour Days</h4><p>Set your menu price, prepare supplies, improve your seaside café and review the daily results.</p><small>OFFLINE · SHARED SAVE WITH COMPUTER</small><button type="button" data-phone-play-harbour>PLAY HARBOUR DAYS</button></article></div>';
  container.append(shell);
  shell.querySelector<HTMLButtonElement>('[data-phone-play-last-stand]')!.addEventListener('click', () => renderBattleArena(container, false));
  shell.querySelector<HTMLButtonElement>('[data-phone-play-tidebound]')!.addEventListener('click', () => renderComputerAdventure(container, 'phone'));
  shell.querySelector<HTMLButtonElement>('[data-phone-play-harbour]')!.addEventListener('click', () => renderComputerHarbour(container, 'phone'));
}

function renderPhone(): void {
  if (ensureSocialFeedPublicationStamp()) save(true);
  if (activePhoneTab !== 'games') {
    if (activeBattleSurface === 'phone') stopBattleArena();
    if (activeTideboundSurface === 'phone' && tideboundStop) { tideboundStop(); tideboundStop = null; }
  }
  renderPhoneTabs();
  $('#phone-home-view').hidden = activePhoneTab !== 'home';
  $('#phone-messages-view').hidden = activePhoneTab !== 'messages';
  $('#phone-private-view').hidden = activePhoneTab !== 'private';
  $('#phone-calls-view').hidden = activePhoneTab !== 'calls';
  $('#phone-feed-view').hidden = activePhoneTab !== 'feed';
  $('#phone-contacts-view').hidden = activePhoneTab !== 'contacts';
  $('#phone-calendar-view').hidden = activePhoneTab !== 'calendar';
  $('#phone-notifications-view').hidden = activePhoneTab !== 'notifications';
  $('#phone-plans-view').hidden = activePhoneTab !== 'plans';
  $('#phone-camera-view').hidden = activePhoneTab !== 'camera';
  $('#phone-gallery-view').hidden = activePhoneTab !== 'gallery';
  $('#phone-shared-view').hidden = activePhoneTab !== 'shared';
  $('#phone-games-view').hidden = activePhoneTab !== 'games';
  const footer = $('#phone-footer-note');

  if (activePhoneTab === 'home') {
    footer.textContent = 'YOUR PHONE · CHOOSE AN APP';
    renderPhoneHome();
  } else if (activePhoneTab === 'games') {
    footer.textContent = 'OFFLINE GAMES · YOUR PROGRESS STAYS IN THIS SAVE SLOT';
    renderPhoneGames($('#phone-games-content'));
  } else if (activePhoneTab === 'messages') {
    footer.textContent = 'GROUP MESSAGES · YOUR SAVED NOTES STAY IN THIS THREAD';
    const messages = $('#phone-messages');
    messages.innerHTML = '';
    const available = unlockedPhoneMessages();
    const playerMessages = getPlayerPhoneMessages(state.flags, 'lane-residents');
    if (!available.length && !playerMessages.length) {
      const empty = document.createElement('p');
      empty.className = 'phone-empty';
      empty.textContent = 'No messages yet. The neighbourhood is quiet for now.';
      messages.append(empty);
    } else {
      for (const message of available) {
        const bubble = document.createElement('article');
        bubble.className = 'phone-message';
        bubble.dataset.phoneTarget = message.id;
        const meta = document.createElement('div');
        meta.className = 'phone-message-meta';
        const sender = document.createElement('strong');
        sender.textContent = message.sender;
        const day = document.createElement('span');
        day.textContent = message.day;
        meta.append(sender, day);
        const body = document.createElement('p');
        body.textContent = message.body;
        bubble.append(meta, body);
        messages.append(bubble);
      }
      if (playerMessages.length) {
        const sentHeading = document.createElement('p');
        sentHeading.className = 'phone-sent-heading';
        sentHeading.textContent = 'YOUR SAVED NOTES';
        messages.append(sentHeading);
      }
      for (const message of playerMessages) {
        const bubble = document.createElement('article');
        bubble.className = 'phone-message phone-message-outgoing';
        bubble.dataset.phoneTarget = message.id;
        const meta = document.createElement('div');
        meta.className = 'phone-message-meta';
        const sender = document.createElement('strong');
        sender.textContent = 'You';
        const day = document.createElement('span');
        day.textContent = WORLD_DAYS[message.dayIndex % WORLD_DAYS.length] + ' · ' + message.period + ' · LOCAL NOTE';
        meta.append(sender, day);
        const body = document.createElement('p');
        body.className = 'phone-message-body';
        body.textContent = message.body;
        bubble.append(meta, body);
        messages.append(bubble);
      }
    }
    const messagesToMarkRead = selectedPhoneTarget?.tab === 'messages'
      ? available.filter(message => message.id === selectedPhoneTarget?.id)
      : available;
    state.readMessages = [...new Set([...state.readMessages, ...messagesToMarkRead.map(message => message.id)])].slice(-100);
    if (messagesToMarkRead.length) save(true);

    const composer = $('#phone-message-composer') as HTMLFormElement;
    const draft = $('#phone-message-draft') as HTMLTextAreaElement;
    const count = $('#phone-message-count');
    const send = $('#phone-message-send') as HTMLButtonElement;
    const composerLabel = composer.querySelector('label');
    if (composerLabel) composerLabel.textContent = 'Save a local note to Lane Residents';
    draft.placeholder = 'Write a local note…';
    send.textContent = 'SAVE NOTE';
    const groupJoined = state.flags.includes('joined-lane-group');
    const note = $('#phone-message-composer-note');
    note.textContent = groupJoined
      ? 'Your text is saved as a local note in this game slot. It is not delivered to neighbours and does not create an automatic reply.'
      : 'Join the Lane Residents group through the story before sending a message here.';
    draft.disabled = !groupJoined;
    const updateDraftState = (): void => {
      count.textContent = draft.value.length + ' / ' + PLAYER_PHONE_MESSAGE_MAX_LENGTH;
      send.disabled = !groupJoined || !draft.value.trim() || draft.value.length > PLAYER_PHONE_MESSAGE_MAX_LENGTH;
    };
    draft.oninput = updateDraftState;
    updateDraftState();
    composer.onsubmit = event => {
      event.preventDefault();
      if (!groupJoined) { toast('Join the Lane Residents group before sending a message.'); return; }
      const result = createPlayerPhoneMessage(state.flags, 'lane-residents', 'Lane Residents', draft.value, getObjectiveDayIndex(), currentPhoneReminderPeriod());
      if (!result) {
        toast('Your message is empty or too long.');
        return;
      }
      state.flags = result.flags;
      state.history.push('Phone — saved a local note in the Lane Residents group.');
      recordJournalEntry('people', 'Note to Lane Residents', result.message.body);
      draft.value = '';
      updateDraftState();
      save(true);
      renderPhone();
      toast('Note saved in the Lane Residents group.');
    };
  } else if (activePhoneTab === 'private') {
    footer.textContent = 'PRIVATE CONVERSATIONS · YOUR REPLIES ARE REMEMBERED';
    renderPrivatePhoneThreads();
  } else if (activePhoneTab === 'calls') {
    footer.textContent = 'CALL HISTORY · COMPLETED FAMILY CALLS';
    renderPhoneCalls();
  } else if (activePhoneTab === 'feed') {
    footer.textContent = 'NEIGHBOURHOOD POSTS · PEOPLE YOU HAVE MET';
    renderNeighbourhoodFeed();
  } else if (activePhoneTab === 'contacts') {
    footer.textContent = 'CONTACTS UNLOCK AS YOU GET TO KNOW PEOPLE';
    renderPhoneContacts();
  } else if (activePhoneTab === 'calendar') {
    footer.textContent = 'TOWN RHYTHM · PEOPLE AND PLACES BY DAY';
    renderPhoneCalendar();
  } else if (activePhoneTab === 'notifications') {
    footer.textContent = 'NEW MESSAGES, POSTS AND STORY UPDATES';
    renderPhoneNotifications();
  } else if (activePhoneTab === 'plans') {
    footer.textContent = 'INVITATIONS · COMMITMENTS · THINGS TO COME';
    renderPhonePlans();
  } else if (activePhoneTab === 'camera') {
    footer.textContent = 'CAMERA · SAVE A MOMENT FROM THE CURRENT PLACE';
    renderPhoneCamera();
  } else if (activePhoneTab === 'gallery') {
    footer.textContent = 'GALLERY · MOMENTS YOU HAVE SAVED';
    renderPhoneGallery();
  } else {
    footer.textContent = 'SHARED FILES · COMPUTER ↔ PHONE';
    renderPhoneShared();
  }
  if (selectedPhoneTarget?.tab === activePhoneTab) {
    const target = [...document.querySelectorAll<HTMLElement>('[data-phone-target]')]
      .find(element => element.dataset.phoneTarget === selectedPhoneTarget?.id);
    if (target) {
      const collapsedArchive = target.closest('details:not([open])');
      if (collapsedArchive instanceof HTMLDetailsElement) collapsedArchive.open = true;
      target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }
  selectedPhoneTarget = null;
  updatePhoneBadge();
}

function openPhone(): void {
  clearAutoSkipTimer();
  materializeDueMeeraPlayerReply();
  activePhoneTab = 'home';
  renderPhone();
  $('#phone-modal').hidden = false;
}

type PhoneFamilyCallCharacter = FamilyCheckInCharacter | 'raghav' | 'arjun';

function openFamilyCall(character: PhoneFamilyCallCharacter, mode: PhoneCallMode = 'voice'): void {
  const activity = getPersonalActivityEvent('family-call');
  if (!activity) return;
  const existing = getPhoneCallSession(state.flags);
  if (existing && (existing.direction !== 'outgoing' || existing.character !== character || existing.mode !== mode)) {
    toast('A family call is already in progress. Resume it or hang up before starting another.');
    return;
  }
  if (!existing) {
    const startedFlags = startPhoneCall(state.flags, character, mode, getObjectiveDayIndex(), currentWorldPeriod(state.world));
    if (!startedFlags) {
      toast('A family call is already in progress. Resume it or hang up before starting another.');
      return;
    }
    state.flags = startedFlags;
    save(true);
  }
  const session = getPhoneCallSession(state.flags);
  if (!session) return;
  const callDetails: Record<PhoneFamilyCallCharacter, { title: string; flag: string; name: string }> = {
    lakshmi: { title: 'A call with Amma', flag: 'personal-call-lakshmi', name: 'Amma' },
    raghav: { title: 'A call with Appa', flag: 'personal-call-raghav', name: 'Appa' },
    nandini: { title: 'A call with Akka', flag: 'personal-call-nandini', name: 'Akka' },
    arjun: { title: 'A call with Arjun', flag: 'personal-call-arjun', name: 'Arjun' }
  };
  const details = callDetails[character];
  const baseChoice = activity.choices.find(choice => choice.flag === details.flag);
  if (!baseChoice) {
    state.flags = endPhoneCall(state.flags);
    save(true);
    return;
  }
  const checkIns = character === 'lakshmi' || character === 'nandini'
    ? getFamilyCheckIns(session.startedDayIndex).filter(message => message.character === character)
    : [];
  const latest = checkIns.at(-1);
  const invitation = mode === 'video' && (character === 'lakshmi' || character === 'nandini')
    ? getVideoCallInvitation(checkIns, character)
    : null;
  if (mode === 'video' && !invitation) {
    state.flags = endPhoneCall(state.flags);
    save(true);
    toast('The saved video-call invitation is no longer available, so the call was ended without a history entry.');
    if (activePhoneTab === 'calls') renderPhoneCalls();
    return;
  }
  const selected = mode === 'video' ? invitation : latest;
  const isVideo = mode === 'video';
  const event: PersonalActivityEvent = {
    ...activity,
    title: isVideo ? 'A video call with ' + details.name : details.title,
    category: 'personal',
    completeFlag: isVideo ? 'personal-video-call-' + character : activity.completeFlag,
    text: isVideo
      ? 'You open an illustrated video-call scene with ' + details.name + '. ' + (selected?.prompt ?? 'You make time to catch up.')
      : character === 'lakshmi'
        ? 'You call Amma. She answers after the second ring, and the familiar rhythm settles in almost immediately. She has been going about her day, but she makes time to hear your voice. ' + (latest?.prompt ?? 'She asks how you are settling in.')
        : character === 'nandini'
          ? 'You call Nandini. She answers with a half-finished thought, then laughs and starts again. There is no formal reason for the call; you are both simply making room for each other in the day. ' + (latest?.prompt ?? 'She asks what you have been doing.')
          : activity.text,
    choices: selected
      ? selected.replies.map(reply => ({ label: reply.label, response: reply.response, flag: details.flag }))
      : [baseChoice]
  };
  if (activePhoneTab === 'calls') renderPhoneCalls();
  openPersonalActivity(event);
}

function openIncomingAppaCall(event?: PersonalActivityEvent): void {
  const existing = getPhoneCallSession(state.flags);
  if (existing && (existing.direction !== 'incoming' || existing.sourceEventId !== 'c2-72-call-from-appa')) {
    toast('Another family call is already in progress. Resume it or end it before opening this call.');
    return;
  }
  if (!existing) {
    const startedFlags = startIncomingPhoneCall(state.flags, state.world.dayIndex, currentWorldPeriod(state.world));
    if (!startedFlags) {
      toast('Appa’s call is no longer available in this time window.');
      return;
    }
    state.flags = startedFlags;
    save(true);
  }
  const session = getPhoneCallSession(state.flags);
  if (!session) return;
  if (session.phase === 'ringing' && (
    state.world.locationId !== 'home' ||
    state.world.dayIndex > 17 ||
    (state.world.dayIndex === 17 && state.world.periodIndex > 2)
  )) {
    state.flags = [...endPhoneCall(state.flags), 'c2-72-missed'];
    save(true);
    toast('Appa’s call was missed before it could be answered.');
    if (activePhoneTab === 'calls') renderPhoneCalls();
    return;
  }
  const incomingEvent = event ?? getChapterTwoAppaCallEvent(session.startedDayIndex, 2, 'home', state.flags);
  if (!incomingEvent || incomingEvent.id !== 'c2-72-call-from-appa') {
    state.flags = endPhoneCall(state.flags);
    save(true);
    toast('Appa’s call is no longer available.');
    if (activePhoneTab === 'calls') renderPhoneCalls();
    return;
  }
  if (activePhoneTab === 'calls') renderPhoneCalls();
  openPersonalActivity(incomingEvent, false);
}

function renderPhoneCalls(): void {
  const container = $('#phone-calls-content');
  container.innerHTML = '';
  const activeCall = getPhoneCallSession(state.flags);
  const incomingEvent = activeCall
    ? null
    : getChapterTwoAppaCallEvent(state.world.dayIndex, state.world.periodIndex, state.world.locationId, state.flags);
  if (incomingEvent) {
    const incomingCard = document.createElement('article');
    incomingCard.className = 'phone-private-thread phone-incoming-call';
    const incomingHeading = document.createElement('strong');
    incomingHeading.textContent = 'INCOMING CALL · APPA';
    const incomingDetail = document.createElement('p');
    incomingDetail.textContent = 'Appa is calling from home. Answer or decline this one-time story call.';
    const openIncoming = document.createElement('button');
    openIncoming.type = 'button';
    openIncoming.className = 'phone-family-call phone-incoming-call-open';
    openIncoming.textContent = 'OPEN INCOMING CALL';
    openIncoming.addEventListener('click', () => openIncomingAppaCall(incomingEvent));
    incomingCard.append(incomingHeading, incomingDetail, openIncoming);
    container.append(incomingCard);
  }
  const contacts = [
    { character: 'lakshmi' as const, name: 'Amma · Lakshmi', detail: 'Your mother' },
    { character: 'raghav' as const, name: 'Appa · Raghav', detail: 'Your father' },
    { character: 'nandini' as const, name: 'Akka · Nandini', detail: 'Your older sister' },
    { character: 'arjun' as const, name: 'Arjun Rao', detail: 'Your older brother' }
  ];
  for (const contact of contacts) {
    const card = document.createElement('article');
    card.className = 'phone-private-thread phone-call-contact';
    const heading = document.createElement('strong');
    heading.textContent = contact.name;
    const detail = document.createElement('p');
    detail.textContent = contact.detail;
    const actions = document.createElement('div');
    actions.className = 'phone-call-actions';
    const call = document.createElement('button');
    call.type = 'button';
    call.className = 'phone-family-call';
    const resumesIncomingCall = activeCall?.direction === 'incoming' &&
      activeCall.sourceEventId === 'c2-72-call-from-appa' && contact.character === 'raghav';
    const resumesVoiceCall = activeCall?.direction === 'outgoing' &&
      activeCall.character === contact.character && activeCall.mode === 'voice';
    call.textContent = resumesIncomingCall ? 'RESUME INCOMING CALL' : resumesVoiceCall ? 'RESUME CALL' : activeCall ? 'CALL IN PROGRESS' : 'VOICE CALL';
    call.disabled = !!activeCall && !resumesIncomingCall && !resumesVoiceCall;
    call.title = resumesIncomingCall
      ? 'Resume Appa’s incoming call.'
      : resumesVoiceCall
        ? 'Resume the saved family call.'
        : activeCall
          ? 'Resume or end the active call first.'
          : 'Start an authored family call.';
    call.addEventListener('click', () => resumesIncomingCall ? openIncomingAppaCall() : openFamilyCall(contact.character, 'voice'));
    actions.append(call);
    if (contact.character === 'lakshmi' || contact.character === 'nandini') {
      const checkInDayIndex = activeCall?.direction === 'outgoing' && activeCall.character === contact.character
        ? activeCall.startedDayIndex
        : getObjectiveDayIndex();
      const checkIns = getFamilyCheckIns(checkInDayIndex);
      const invitation = getVideoCallInvitation(checkIns, contact.character);
      const resumesVideoCall = activeCall?.direction === 'outgoing' &&
        activeCall.character === contact.character && activeCall.mode === 'video';
      const video = document.createElement('button');
      video.type = 'button';
      video.className = 'phone-family-call phone-video-call';
      video.textContent = resumesVideoCall ? 'RESUME VIDEO CALL' : activeCall ? 'CALL IN PROGRESS' : invitation ? 'VIDEO CALL' : 'VIDEO CALL · INVITE NEEDED';
      video.disabled = activeCall ? !resumesVideoCall : !invitation;
      video.title = resumesVideoCall
        ? 'Resume the saved illustrated video-call scene.'
        : activeCall
          ? 'Resume or end the active call first.'
          : invitation
            ? 'The latest family check-in invited an illustrated video-call scene.'
            : 'Available only when the latest family check-in invites a video call.';
      video.addEventListener('click', () => openFamilyCall(contact.character, 'video'));
      actions.append(video);
    }
    card.append(heading, detail, actions);
    container.append(card);
  }
  const note = document.createElement('p');
  note.className = 'phone-privacy-note';
  note.textContent = 'Calls use existing family conversation choices. The one-time Appa call is answered or declined at its authored story window. Closing a call panel keeps it available to resume; HANG UP ends an incomplete call without a completed history record. Video-call scenes require an explicit invitation and are not live audio or video connections.';
  container.append(note);

  const heading = document.createElement('h3');
  heading.className = 'phone-calls-heading';
  heading.textContent = 'RECENT CALLS';
  container.append(heading);
  const history = getPhoneCallHistory(state.journal);
  if (!history.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'Completed family calls will appear here.';
    container.append(empty);
    return;
  }
  for (const entry of history) {
    const record = document.createElement('article');
    record.className = 'phone-call-record';
    const meta = document.createElement('small');
    meta.textContent = entry.date + ' · ' + entry.period;
    const title = document.createElement('strong');
    title.textContent = entry.title;
    const detail = document.createElement('p');
    detail.textContent = entry.body;
    record.append(meta, title, detail);
    container.append(record);
  }
}

function appendFamilyCheckIn(parent: HTMLElement, message: FamilyCheckIn): void {
  const entry = document.createElement('section');
  entry.className = 'phone-family-checkin';
  entry.dataset.phoneTarget = message.id;
  const meta = document.createElement('small');
  meta.className = 'phone-family-checkin-meta';
  meta.textContent = 'WEEK ' + message.week + ' · ' + message.weekday;
  const incoming = document.createElement('p');
  incoming.className = 'phone-bubble phone-bubble-incoming';
  incoming.textContent = message.prompt;
  entry.append(meta, incoming);
  const savedReply = message.replies.find(reply => state.flags.includes('phone-family-replied:' + message.id + ':' + reply.id));
  if (savedReply) {
    const outgoing = document.createElement('p');
    outgoing.className = 'phone-bubble phone-bubble-outgoing';
    outgoing.textContent = savedReply.label;
    const response = document.createElement('p');
    response.className = 'phone-thread-response';
    response.textContent = message.name + ': ' + savedReply.response;
    entry.append(outgoing, response);
  } else {
    const choices = document.createElement('div');
    choices.className = 'phone-reply-choices';
    for (const reply of message.replies) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = reply.label;
      button.addEventListener('click', () => {
        const flag = 'phone-family-replied:' + message.id + ':' + reply.id;
        if (!state.flags.includes(flag)) state.flags.push(flag);
        if (!state.readMessages.includes(message.id)) state.readMessages.push(message.id);
        state.history.push('Phone — replied to ' + message.name + ': ' + reply.label);
        state.history.push(message.name + ': ' + reply.response);
        recordJournalEntry('people', 'Message with ' + message.name, reply.response, flag);
        save(true);
        renderPhone();
      });
      choices.append(button);
    }
    entry.append(choices);
  }
  parent.append(entry);
}

function renderFamilyPhoneThreads(container: HTMLElement): void {
  const messages = getFamilyCheckIns(getObjectiveDayIndex());
  const selectedTarget = selectedPhoneTarget?.tab === 'private' ? selectedPhoneTarget.id : null;
  const visibleToRead = selectedTarget === null
    ? messages
    : messages.filter(message => message.id === selectedTarget || selectedTarget === 'family-' + message.character);
  const unread = visibleToRead.filter(message => !state.readMessages.includes(message.id));
  if (unread.length) {
    state.readMessages = [...new Set([...state.readMessages, ...unread.map(message => message.id)])].slice(-100);
    save(true);
  }
  for (const character of ['lakshmi', 'nandini'] as const) {
    const conversation = messages.filter(message => message.character === character);
    const card = document.createElement('article');
    card.className = 'phone-private-thread phone-family-thread';
    card.dataset.phoneTarget = 'family-' + character;
    const heading = document.createElement('header');
    const name = document.createElement('strong');
    name.textContent = character === 'lakshmi' ? 'Lakshmi · Amma' : 'Nandini · Akka';
    const day = document.createElement('span');
    day.textContent = conversation.length + (conversation.length === 1 ? ' DAY' : ' DAYS');
    heading.append(name, day);
    card.append(heading);
    const earlier = conversation.slice(0, -7);
    const recent = conversation.slice(-7);
    if (earlier.length) {
      const details = document.createElement('details');
      details.className = 'phone-family-archive';
      const summary = document.createElement('summary');
      summary.textContent = 'EARLIER MESSAGES · ' + earlier.length;
      const archive = document.createElement('div');
      for (const message of earlier) appendFamilyCheckIn(archive, message);
      details.append(summary, archive);
      card.append(details);
    }
    for (const message of recent) appendFamilyCheckIn(card, message);
    appendPlayerPhoneMessages(card, character);
    appendPlayerPhoneComposer(card, character, character === 'lakshmi' ? 'Amma · Lakshmi' : 'Akka · Nandini');
    const call = document.createElement('button');
    call.type = 'button';
    call.className = 'phone-family-call';
    call.textContent = character === 'lakshmi' ? 'CALL AMMA' : 'CALL AKKA';
    call.addEventListener('click', () => openFamilyCall(character));
    card.append(call);
    container.append(card);
  }
}

function appendPlayerPhoneMessages(parent: HTMLElement, recipientId: string, headingText = 'YOUR SAVED NOTES'): void {
  const messages = getPlayerPhoneMessages(state.flags, recipientId);
  if (!messages.length) return;
  const heading = document.createElement('p');
  heading.className = 'phone-sent-heading';
  heading.textContent = headingText;
  parent.append(heading);
  for (const message of messages) {
    const bubble = document.createElement('article');
    bubble.className = 'phone-player-message-bubble';
    const meta = document.createElement('small');
    meta.textContent = 'YOU · ' + WORLD_DAYS[message.dayIndex % WORLD_DAYS.length] + ' · ' + message.period + ' · LOCAL NOTE';
    const body = document.createElement('p');
    body.textContent = message.body;
    bubble.append(meta, body);
    parent.append(bubble);
  }
}

function appendPlayerPhoneComposer(parent: HTMLElement, recipientId: string, recipientName: string, mode: 'private' | 'comment' = 'private'): void {
  const form = document.createElement('form');
  form.className = 'phone-player-message-composer';
  const label = document.createElement('label');
  label.textContent = mode === 'comment' ? 'Add a comment' : 'Save a private note for ' + recipientName;
  const draft = document.createElement('textarea');
  draft.id = 'phone-private-message-' + recipientId;
  label.htmlFor = draft.id;
  draft.rows = 2;
  draft.maxLength = PLAYER_PHONE_MESSAGE_MAX_LENGTH;
  draft.placeholder = mode === 'comment' ? 'Write a comment…' : 'Write a private note…';
  const actions = document.createElement('div');
  actions.className = 'phone-message-composer-actions';
  const count = document.createElement('small');
  count.textContent = '0 / ' + PLAYER_PHONE_MESSAGE_MAX_LENGTH;
  const send = document.createElement('button');
  send.type = 'submit';
  send.textContent = mode === 'comment' ? 'POST COMMENT' : 'SAVE NOTE';
  send.disabled = true;
  actions.append(count, send);
  const note = document.createElement('p');
  note.id = 'phone-private-message-note-' + recipientId;
  note.className = 'phone-message-composer-note';
  note.textContent = mode === 'comment' ? 'Saved with this game slot. Comments do not create automatic replies or relationship changes.' : 'Saved only in this game slot. It is not delivered to the recipient and does not create a reply or story effect.';
  draft.setAttribute('aria-describedby', note.id);
  const update = (): void => {
    count.textContent = draft.value.length + ' / ' + PLAYER_PHONE_MESSAGE_MAX_LENGTH;
    send.disabled = !draft.value.trim() || draft.value.length > PLAYER_PHONE_MESSAGE_MAX_LENGTH;
  };
  draft.oninput = update;
  form.onsubmit = event => {
    event.preventDefault();
    const result = createPlayerPhoneMessage(state.flags, recipientId, recipientName, draft.value, getObjectiveDayIndex(), currentPhoneReminderPeriod());
    if (!result) {
      toast('Your message is empty or too long.');
      return;
    }
    state.flags = result.flags;
    state.history.push(mode === 'comment'
      ? 'Neighbourhood feed — commented on ' + recipientName + '’s post.'
      : 'Phone — saved a private note for ' + recipientName + '.');
    recordJournalEntry('people', mode === 'comment' ? 'Comment on ' + recipientName + '’s post' : 'Private note for ' + recipientName, result.message.body);
    save(true);
    renderPhone();
    toast(mode === 'comment' ? 'Comment saved on the post.' : 'Private note saved for ' + recipientName + '.');
  };
  form.append(label, draft, actions, note);
  parent.append(form);
}

function appendAuthoredPhoneConversation(parent: HTMLElement, conversation: typeof AUTHORED_PHONE_CONVERSATIONS[number]): void {
  if (!isAuthoredPhoneConversationAvailable(conversation, state.flags)) return;
  const section = document.createElement('section');
  section.className = 'phone-authored-conversation';
  section.dataset.phoneTarget = conversation.id;
  const heading = document.createElement('header');
  const label = document.createElement('strong');
  label.textContent = 'FOLLOW-UP MESSAGE';
  const recipient = document.createElement('span');
  recipient.textContent = conversation.recipientName;
  heading.append(label, recipient);
  const incoming = document.createElement('p');
  incoming.className = 'phone-bubble phone-bubble-incoming';
  incoming.textContent = conversation.message;
  section.append(heading, incoming);

  const selectedResponse = getAuthoredPhoneConversationResponse(conversation, state.flags);
  if (selectedResponse) {
    const outgoing = document.createElement('p');
    outgoing.className = 'phone-bubble phone-bubble-outgoing';
    outgoing.textContent = selectedResponse.label;
    const followUp = document.createElement('p');
    followUp.className = 'phone-thread-response';
    followUp.textContent = conversation.recipientName + ': ' + selectedResponse.followUp;
    section.append(outgoing, followUp);
  } else {
    const choices = document.createElement('div');
    choices.className = 'phone-reply-choices phone-authored-response-choices';
    for (const response of conversation.responses) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.phoneResponse = response.id;
      button.textContent = response.label;
      button.addEventListener('click', () => {
        const nextFlags = chooseAuthoredPhoneConversationResponse(state.flags, conversation, response.id);
        if (!nextFlags) {
          toast('This conversation has already been answered or is no longer available.');
          return;
        }
        state.flags = nextFlags;
        save(true);
        renderPhone();
      });
      choices.append(button);
    }
    section.append(choices);
  }
  parent.append(section);
}

function appendMeeraPlayerOriginatedConversation(parent: HTMLElement): void {
  const conversationState = getMeeraPlayerConversationState(state.flags);
  if (!conversationState && !isMeeraPlayerConversationAvailable(state.flags)) return;

  const section = document.createElement('section');
  section.className = 'phone-authored-conversation phone-player-originated-thread';
  section.dataset.phoneTarget = MEERA_PLAYER_ORIGINATED_CONVERSATION.id;
  const heading = document.createElement('header');
  const title = document.createElement('strong');
  title.textContent = 'A FOLLOW-UP CONVERSATION';
  const recipient = document.createElement('span');
  recipient.textContent = MEERA_PLAYER_ORIGINATED_CONVERSATION.recipientName;
  heading.append(title, recipient);
  section.append(heading);

  if (!conversationState) {
    const intro = document.createElement('p');
    intro.className = 'phone-thread-response';
    intro.textContent = 'You have already spoken about the uncertain print. Send Meera one of these follow-ups if you would like to continue the conversation.';
    section.append(intro);
    const choices = document.createElement('div');
    choices.className = 'phone-reply-choices phone-authored-response-choices';
    for (const opening of MEERA_PLAYER_ORIGINATED_CONVERSATION.openings) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.phonePlayerChoice = opening.id;
      button.textContent = opening.label;
      button.addEventListener('click', () => {
        const nextFlags = startMeeraPlayerConversation(
          state.flags, opening.id, state.world.dayIndex, state.world.periodIndex, isMeeraAroundAt
        );
        if (!nextFlags) {
          toast('That follow-up is no longer available.');
          return;
        }
        state.flags = nextFlags;
        save(true);
        renderPhone();
        toast('Message sent to Meera.');
      });
      choices.append(button);
    }
    section.append(choices);
    parent.append(section);
    return;
  }

  for (const message of conversationState.messages) {
    const bubble = document.createElement('article');
    bubble.className = 'phone-bubble ' + (message.sender === 'player' ? 'phone-bubble-outgoing' : 'phone-bubble-incoming');
    bubble.dataset.phoneTarget = message.id;
    const meta = document.createElement('small');
    meta.textContent = (message.sender === 'player' ? 'YOU' : 'MEERA') + ' · ' +
      WORLD_DAYS[message.dayIndex % WORLD_DAYS.length] + ' · ' + message.period + ' · ' +
      (message.delivery === 'sent' ? 'SENT' : message.read ? 'DELIVERED' : 'NEW');
    const body = document.createElement('p');
    body.textContent = message.body;
    bubble.append(meta, body);
    section.append(bubble);
  }

  if (conversationState.stage === 'waiting-first-reply' || conversationState.stage === 'waiting-final-reply') {
    const due = getMeeraPendingReplyDue(state.flags);
    if (due) {
      const pending = document.createElement('p');
      pending.className = 'phone-thread-response phone-message-pending';
      pending.textContent = 'SENT · Meera will reply in her next available window. Expected: ' +
        WORLD_DAYS[due.dayIndex % WORLD_DAYS.length] + ' · ' + WORLD_PERIODS[due.periodIndex] + '.';
      section.append(pending);
    }
  } else if (conversationState.stage === 'awaiting-second-choice') {
    const prompt = document.createElement('p');
    prompt.className = 'phone-thread-response';
    prompt.textContent = 'Choose how you would like to respond.';
    section.append(prompt);
    const opening = MEERA_PLAYER_ORIGINATED_CONVERSATION.openings.find(item => item.id === conversationState.openingChoiceId);
    const choices = document.createElement('div');
    choices.className = 'phone-reply-choices phone-authored-response-choices';
    for (const response of opening?.responses ?? []) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.phonePlayerChoice = response.id;
      button.textContent = response.label;
      button.addEventListener('click', () => {
        const nextFlags = chooseMeeraSecondResponse(
          state.flags, response.id, state.world.dayIndex, state.world.periodIndex, isMeeraAroundAt
        );
        if (!nextFlags) {
          toast('That response is no longer available.');
          return;
        }
        state.flags = nextFlags;
        save(true);
        renderPhone();
        toast('Reply sent to Meera.');
      });
      choices.append(button);
    }
    section.append(choices);
  }

  parent.append(section);
}

function renderPrivatePhoneThreads(): void {
  const container = $('#phone-private-threads');
  container.innerHTML = '';
  renderFamilyPhoneThreads(container);
  const available = phoneThreads.filter(thread => state.flags.includes(thread.requiresFlag));
  let markedRead = false;
  const threadsToMarkRead = selectedPhoneTarget?.tab === 'private'
    ? available.filter(thread => thread.id === selectedPhoneTarget?.id)
    : available;
  for (const thread of threadsToMarkRead) {
    const readFlag = 'phone-thread-read:' + thread.id;
    if (!state.flags.includes(readFlag)) { state.flags.push(readFlag); markedRead = true; }
  }
  const conversationsToMarkRead = selectedPhoneTarget?.tab === 'private'
    ? AUTHORED_PHONE_CONVERSATIONS.filter(conversation => selectedPhoneTarget?.id === conversation.id || selectedPhoneTarget?.id === conversation.recipientId)
    : AUTHORED_PHONE_CONVERSATIONS;
  for (const conversation of conversationsToMarkRead) {
    if (isAuthoredPhoneConversationUnread(conversation, state.flags)) {
      state.flags = markAuthoredPhoneConversationRead(state.flags, conversation);
      markedRead = true;
    }
  }
  const meeraTarget = selectedPhoneTarget?.tab === 'private' ? selectedPhoneTarget.id : null;
  const shouldMarkAllMeeraMessages = meeraTarget === null || meeraTarget === 'meera' ||
    meeraTarget === MEERA_PLAYER_ORIGINATED_CONVERSATION.id;
  const meeraMessageTarget = meeraTarget?.startsWith(MEERA_PLAYER_ORIGINATED_CONVERSATION.id + ':') ? meeraTarget : undefined;
  if (shouldMarkAllMeeraMessages || meeraMessageTarget) {
    const before = state.flags;
    const after = markMeeraPlayerMessagesRead(before, shouldMarkAllMeeraMessages ? undefined : meeraMessageTarget);
    if (after.join('\\n') !== before.join('\\n')) {
      state.flags = after;
      markedRead = true;
    }
  }
  if (markedRead) save(true);
  if (!available.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'Private conversations appear after you have exchanged a few words with someone.';
    container.append(empty);
    return;
  }
  for (const thread of available) {
    const card = document.createElement('article');
    card.className = 'phone-private-thread';
    card.dataset.phoneTarget = thread.id;
    const heading = document.createElement('header');
    const name = document.createElement('strong');
    name.textContent = thread.name;
    const day = document.createElement('span');
    day.textContent = thread.day;
    heading.append(name, day);
    const incoming = document.createElement('p');
    incoming.className = 'phone-bubble phone-bubble-incoming';
    incoming.textContent = thread.prompt;
    card.append(heading, incoming);
    const savedReply = thread.replies.find(reply => state.flags.includes('phone-replied:' + thread.id + ':' + reply.id));
    const linkedObjective = thread.id === 'ananya' ? OBJECTIVES.find(item => item.id === 'ananya-lane-cleanup') : undefined;
    const linkedStatus = linkedObjective ? getObjectiveStatus(linkedObjective, { flags: state.flags, dayIndex: getObjectiveDayIndex() }) : null;
    if (savedReply) {
      const outgoing = document.createElement('p');
      outgoing.className = 'phone-bubble phone-bubble-outgoing';
      outgoing.textContent = savedReply.label;
      const response = document.createElement('p');
      response.className = 'phone-thread-response';
      response.textContent = thread.name + ': ' + savedReply.response;
      if (linkedStatus === 'active' && savedReply.id !== 'available') {
        response.textContent += ' You later decided you could make time for it; the commitment is saved in My Plans.';
      } else if (linkedStatus === 'declined' && savedReply.id !== 'cant-make-it') {
        response.textContent += ' You later let Ananya know you could not make it this time.';
      } else if (linkedStatus === 'completed' && savedReply.id !== 'available') {
        response.textContent += ' You eventually joined the neighbours, and the morning is recorded in your journal.';
      }
      card.append(outgoing, response);
    } else if (linkedStatus === 'active' || linkedStatus === 'declined' || linkedStatus === 'completed' || linkedStatus === 'missed') {
      const outcome = document.createElement('p');
      outcome.className = 'phone-thread-response';
      outcome.textContent = linkedStatus === 'active'
        ? 'You have accepted the invitation. The details are saved in My Plans.'
        : linkedStatus === 'declined'
          ? 'You let Ananya know you cannot make it this time.'
          : linkedStatus === 'completed'
            ? 'You joined the neighbours and the morning is recorded in your journal.'
            : 'The invitation has passed. There will be other chances to help.';
      card.append(outcome);
    } else {
      const choices = document.createElement('div');
      choices.className = 'phone-reply-choices';
      for (const reply of thread.replies) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = reply.label;
        button.addEventListener('click', () => {
          state.flags.push('phone-replied:' + thread.id + ':' + reply.id);
          if (reply.objectiveAction && thread.id === 'ananya') {
            const objective = OBJECTIVES.find(item => item.id === 'ananya-lane-cleanup');
            if (objective) {
              const transition = transitionObjective(objective, { flags: state.flags, dayIndex: getObjectiveDayIndex() }, reply.objectiveAction);
              if (transition.ok) state.flags = transition.flags;
            }
          }
          state.history.push('Phone — replied to ' + thread.name + ': ' + reply.label);
          state.history.push(thread.name + ': ' + reply.response);
          recordJournalEntry('people', 'Message with ' + thread.name, reply.response);
          save(true);
          renderPhone();
        });
        choices.append(button);
      }
      card.append(choices);
    }
    for (const conversation of AUTHORED_PHONE_CONVERSATIONS.filter(item => item.recipientId === thread.id)) {
      appendAuthoredPhoneConversation(card, conversation);
    }
    if (thread.id === 'meera') appendMeeraPlayerOriginatedConversation(card);
    appendPlayerPhoneMessages(card, thread.id);
    appendPlayerPhoneComposer(card, thread.id, thread.name);
    container.append(card);
  }
}
function ensureSocialFeedPublicationStamp(): boolean {
  const dayIndex = getObjectiveDayIndex();
  const nextPost = getNextSocialFeedPostToPublish(state.flags, state.relationships, dayIndex);
  if (!nextPost) return false;
  state.flags = recordSocialFeedPublication(state.flags, nextPost.id, dayIndex, currentPhoneReminderPeriod());
  return true;
}

function createPhoneSocialProfileLink(profileId: string, label: string): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'phone-feed-profile-link';
  button.textContent = label;
  button.addEventListener('click', () => renderPhoneSocialProfile(profileId));
  return button;
}

function renderPhoneSocialProfileDirectory(profileIds: readonly string[]): void {
  const container = $('#phone-feed-posts');
  container.innerHTML = '';
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'phone-feed-back';
  back.textContent = 'BACK TO FEED';
  back.addEventListener('click', renderNeighbourhoodFeed);
  const heading = document.createElement('h3');
  heading.className = 'phone-feed-profile-heading';
  heading.textContent = 'PEOPLE YOU KNOW';
  const intro = document.createElement('p');
  intro.className = 'phone-feed-profile-intro';
  intro.textContent = 'Profiles appear as their posts and comments become part of your feed.';
  container.append(back, heading, intro);
  const directory = document.createElement('div');
  directory.className = 'phone-feed-profile-directory';
  for (const profile of PHONE_SOCIAL_PROFILES.filter(item => profileIds.includes(item.id))) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'phone-feed-profile-card';
    const name = document.createElement('strong');
    name.textContent = profile.name;
    const role = document.createElement('small');
    role.textContent = profile.role;
    card.append(name, role);
    card.addEventListener('click', () => renderPhoneSocialProfile(profile.id, true, profileIds));
    directory.append(card);
  }
  const player = document.createElement('button');
  player.type = 'button';
  player.className = 'phone-feed-profile-card';
  const playerName = document.createElement('strong');
  playerName.textContent = 'Your profile';
  const playerRole = document.createElement('small');
  playerRole.textContent = 'Your saved updates';
  player.append(playerName, playerRole);
  player.addEventListener('click', () => renderPhoneSocialProfile(PLAYER_SOCIAL_PROFILE_ID, true, profileIds));
  directory.append(player);
  container.append(directory);
}

function renderPhoneSocialProfile(profileId: string, backToDirectory = false, directoryIds: readonly string[] = []): void {
  const container = $('#phone-feed-posts');
  container.innerHTML = '';
  const profile = getPhoneSocialProfile(profileId);
  if (!profile) {
    toast('That neighbourhood profile is not available.');
    renderNeighbourhoodFeed();
    return;
  }
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'phone-feed-back';
  back.textContent = backToDirectory ? 'BACK TO PEOPLE' : 'BACK TO FEED';
  back.addEventListener('click', () => backToDirectory
    ? renderPhoneSocialProfileDirectory(directoryIds)
    : renderNeighbourhoodFeed());
  const heading = document.createElement('h3');
  heading.className = 'phone-feed-profile-heading';
  heading.textContent = profile.name;
  const role = document.createElement('small');
  role.className = 'phone-feed-profile-role';
  role.textContent = profile.role;
  const bio = document.createElement('p');
  bio.className = 'phone-feed-profile-bio';
  bio.textContent = profile.bio;
  container.append(back, heading, role, bio);
  if (profileId === PLAYER_SOCIAL_PROFILE_ID) {
    const note = document.createElement('p');
    note.className = 'phone-feed-profile-note';
    note.textContent = 'Your updates stay in this save. Neighbours do not receive them or reply automatically.';
    container.append(note);
  }
  const postsHeading = document.createElement('h4');
  postsHeading.className = 'phone-feed-profile-posts-heading';
  postsHeading.textContent = 'POSTS';
  container.append(postsHeading);
  const posts: Array<{ id: string; role: string; stamp: string; body: string; playerOwned?: boolean }> = [];
  if (profileId === PLAYER_SOCIAL_PROFILE_ID) {
    for (const post of getPlayerSocialFeedPosts(state.flags)) {
      posts.push({
        id: post.id,
        role: 'YOUR UPDATE · LOCAL TO THIS SAVE',
        stamp: formatWorldDate(getWorldDate({ ...state.world, dayIndex: post.dayIndex }), false).toUpperCase() + ' · ' + post.period,
        body: post.body,
        playerOwned: true
      });
    }
  } else {
    for (const post of neighbourhoodPosts) {
      if (getPhoneSocialProfileIdByName(post.author) === profileId && state.flags.includes(post.requiresFlag)) {
        posts.push({ id: post.id, role: post.role, stamp: post.day, body: post.body });
      }
    }
    for (const post of getPublishedSocialFeedPosts(state.flags)) {
      if (post.authorId !== profileId) continue;
      const stamp = getSocialFeedPublicationStamp(state.flags, post.id);
      posts.push({
        id: post.id,
        role: post.role,
        stamp: stamp
          ? formatWorldDate(getWorldDate({ ...state.world, dayIndex: stamp.dayIndex }), false).toUpperCase() + ' · ' + stamp.period
          : 'NEIGHBOURHOOD FEED',
        body: post.body
      });
    }
  }
  if (!posts.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = profileId === PLAYER_SOCIAL_PROFILE_ID
      ? 'You have not shared an update in this save yet.'
      : 'No posts from this neighbour are visible in your feed yet.';
    container.append(empty);
  }
  for (const post of posts) {
    const card = document.createElement('article');
    card.className = post.playerOwned ? 'phone-feed-profile-post is-player-post' : 'phone-feed-profile-post';
    const meta = document.createElement('small');
    meta.textContent = post.role + ' · ' + post.stamp;
    const body = document.createElement('p');
    body.textContent = post.body;
    card.append(meta, body);
    if (post.playerOwned) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'phone-feed-delete-post';
      remove.textContent = 'DELETE POST';
      remove.addEventListener('click', () => {
        state.flags = removePlayerSocialFeedPost(state.flags, post.id);
        save(true);
        renderPhoneSocialProfile(PLAYER_SOCIAL_PROFILE_ID, backToDirectory, directoryIds);
      });
      card.append(remove);
    }
    container.append(card);
  }
}

function renderNeighbourhoodFeed(): void {
  const container = $('#phone-feed-posts');
  container.innerHTML = '';
  const available = neighbourhoodPosts.filter(post => state.flags.includes(post.requiresFlag));
  const authoredAvailable = getPublishedSocialFeedPosts(state.flags);
  const visibleCommentsByPost = new Map<string, ReturnType<typeof getVisibleSocialFeedComments>>();
  const visibleProfileIds = new Set<string>();
  for (const post of available) {
    const profileId = getPhoneSocialProfileIdByName(post.author);
    if (profileId) visibleProfileIds.add(profileId);
  }
  for (const post of authoredAvailable) {
    visibleProfileIds.add(post.authorId);
    const comments = getVisibleSocialFeedComments(post, state.flags, state.relationships);
    visibleCommentsByPost.set(post.id, comments);
    for (const comment of comments) visibleProfileIds.add(comment.authorId);
  }
  const orderedProfileIds = PHONE_SOCIAL_PROFILES
    .filter(profile => visibleProfileIds.has(profile.id))
    .map(profile => profile.id);

  let markedSeen = false;
  const postsToMarkSeen = selectedPhoneTarget?.tab === 'feed'
    ? available.filter(post => post.id === selectedPhoneTarget?.id)
    : available;
  for (const post of postsToMarkSeen) {
    const seenFlag = 'phone-feed-seen:' + post.id;
    if (!state.flags.includes(seenFlag)) { state.flags.push(seenFlag); markedSeen = true; }
  }
  const authoredPostsToMarkSeen = selectedPhoneTarget?.tab === 'feed'
    ? authoredAvailable.filter(post => post.id === selectedPhoneTarget?.id)
    : authoredAvailable;
  for (const post of authoredPostsToMarkSeen) {
    const seenFlag = 'phone-feed-seen:' + post.id;
    if (!state.flags.includes(seenFlag)) { state.flags.push(seenFlag); markedSeen = true; }
  }
  if (markedSeen) save(true);

  const toolbar = document.createElement('div');
  toolbar.className = 'phone-feed-toolbar';
  const people = document.createElement('button');
  people.type = 'button';
  people.className = 'phone-feed-toolbar-button';
  people.textContent = 'PEOPLE';
  people.disabled = orderedProfileIds.length === 0;
  people.title = orderedProfileIds.length ? 'Open profiles for neighbours visible in your feed.' : 'Neighbour profiles appear as posts and comments become available.';
  people.addEventListener('click', () => renderPhoneSocialProfileDirectory(orderedProfileIds));
  const yourProfile = document.createElement('button');
  yourProfile.type = 'button';
  yourProfile.className = 'phone-feed-toolbar-button';
  yourProfile.textContent = 'YOUR PROFILE';
  yourProfile.addEventListener('click', () => renderPhoneSocialProfile(PLAYER_SOCIAL_PROFILE_ID));
  toolbar.append(people, yourProfile);
  container.append(toolbar);

  const composer = document.createElement('form');
  composer.className = 'phone-player-message-composer phone-player-feed-composer';
  composer.dataset.playerFeedComposer = 'true';
  const composerLabel = document.createElement('label');
  composerLabel.textContent = 'SHARE A SMALL UPDATE';
  const composerInput = document.createElement('textarea');
  composerInput.maxLength = 240;
  composerInput.rows = 3;
  composerInput.placeholder = 'A small thing you noticed today…';
  composerInput.setAttribute('aria-label', 'Write a neighbourhood update');
  const composerNote = document.createElement('small');
  composerNote.textContent = 'Saved only in this save. Neighbours do not see or reply to these local updates.';
  const composerSubmit = document.createElement('button');
  composerSubmit.type = 'submit';
  composerSubmit.textContent = 'POST UPDATE';
  composer.addEventListener('submit', submitEvent => {
    submitEvent.preventDefault();
    const nextFlags = createPlayerSocialFeedPost(state.flags, composerInput.value, state.world.dayIndex, currentWorldPeriod(state.world));
    if (!nextFlags) {
      toast('Write a short update of up to 240 characters. Your local feed can hold 20 updates.');
      return;
    }
    state.flags = nextFlags;
    state.history.push('Neighbourhood feed — saved a personal update to your local feed.');
    recordJournalEntry('people', 'Your neighbourhood feed', 'You saved a personal update to your local feed.');
    save(true);
    renderPhone();
    toast('Your update was saved to your feed. Neighbours will not receive it or reply automatically.');
  });
  composer.append(composerLabel, composerInput, composerNote, composerSubmit);
  container.append(composer);

  const playerPosts = getPlayerSocialFeedPosts(state.flags);
  if (!available.length && !authoredAvailable.length && !playerPosts.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'Posts from your neighbours will appear here as you get to know them.';
    container.append(empty);
  }
  for (const post of playerPosts) {
    const card = document.createElement('article');
    card.className = 'phone-feed-post phone-feed-post-player';
    card.dataset.playerFeedPost = post.id;
    const heading = document.createElement('header');
    heading.append(createPhoneSocialProfileLink(PLAYER_SOCIAL_PROFILE_ID, 'You'));
    const published = document.createElement('span');
    published.textContent = formatWorldDate(getWorldDate({ ...state.world, dayIndex: post.dayIndex }), false).toUpperCase() + ' · ' + post.period;
    heading.append(published);
    const role = document.createElement('small');
    role.textContent = 'YOUR UPDATE · LOCAL TO THIS SAVE';
    const body = document.createElement('p');
    body.textContent = post.body;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'phone-feed-delete-post';
    remove.textContent = 'DELETE POST';
    remove.addEventListener('click', () => {
      state.flags = removePlayerSocialFeedPost(state.flags, post.id);
      save(true);
      renderPhone();
    });
    card.append(heading, role, body, remove);
    container.append(card);
  }

  for (const post of available) {
    const card = document.createElement('article');
    card.className = 'phone-feed-post';
    card.dataset.phoneTarget = post.id;
    const heading = document.createElement('header');
    const authorId = getPhoneSocialProfileIdByName(post.author);
    const author = authorId
      ? createPhoneSocialProfileLink(authorId, post.author)
      : document.createElement('strong');
    if (!authorId) author.textContent = post.author;
    const day = document.createElement('span');
    day.textContent = post.day;
    heading.append(author, day);
    const role = document.createElement('small');
    role.textContent = post.role;
    const body = document.createElement('p');
    body.textContent = post.body;
    const likeFlag = 'phone-liked:' + post.id;
    const liked = state.flags.includes(likeFlag);
    const like = document.createElement('button');
    like.type = 'button';
    like.textContent = liked ? '♥ LIKED' : '♡ LIKE';
    like.setAttribute('aria-pressed', String(liked));
    like.addEventListener('click', () => {
      if (state.flags.includes(likeFlag)) state.flags = state.flags.filter(flag => flag !== likeFlag);
      else {
        state.flags.push(likeFlag);
        state.history.push('Neighbourhood feed — liked ' + post.author + '’s post.');
        recordJournalEntry('people', 'Neighbourhood feed', 'You liked a post by ' + post.author + '.');
      }
      save(true);
      renderPhone();
    });
    card.append(heading, role, body, like);
    appendPlayerPhoneMessages(card, 'social-post-' + post.id, 'YOUR COMMENTS');
    appendPlayerPhoneComposer(card, 'social-post-' + post.id, post.author, 'comment');
    container.append(card);
  }

  for (const post of authoredAvailable) {
    const card = document.createElement('article');
    card.className = 'phone-feed-post phone-feed-post-authored';
    card.dataset.phoneTarget = post.id;
    card.dataset.socialPostAuthor = post.authorId;
    const heading = document.createElement('header');
    const author = createPhoneSocialProfileLink(post.authorId, post.authorName);
    const stamp = getSocialFeedPublicationStamp(state.flags, post.id);
    const published = document.createElement('span');
    published.textContent = stamp
      ? formatWorldDate(getWorldDate({ ...state.world, dayIndex: stamp.dayIndex }), false).toUpperCase() + ' · ' + stamp.period
      : 'NEW POST';
    heading.append(author, published);
    const role = document.createElement('small');
    role.textContent = post.role;
    const body = document.createElement('p');
    body.textContent = post.body;
    const likeFlag = 'phone-liked:' + post.id;
    const liked = state.flags.includes(likeFlag);
    const like = document.createElement('button');
    like.type = 'button';
    like.textContent = liked ? '♥ LIKED' : '♡ LIKE';
    like.setAttribute('aria-pressed', String(liked));
    like.dataset.socialPostLike = post.id;
    like.addEventListener('click', () => {
      if (state.flags.includes(likeFlag)) state.flags = state.flags.filter(flag => flag !== likeFlag);
      else {
        state.flags.push(likeFlag);
        state.history.push('Neighbourhood feed — liked ' + post.authorName + '’s post.');
        recordJournalEntry('people', 'Neighbourhood feed', 'You liked a post by ' + post.authorName + '.');
      }
      save(true);
      renderPhone();
    });
    card.append(heading, role, body, like);

    const visibleComments = visibleCommentsByPost.get(post.id) ?? [];
    if (visibleComments.length) {
      const comments = document.createElement('div');
      comments.className = 'phone-feed-comments';
      const commentsHeading = document.createElement('small');
      commentsHeading.className = 'phone-feed-comments-heading';
      commentsHeading.textContent = 'NEIGHBOUR COMMENTS';
      comments.append(commentsHeading);
      for (const comment of visibleComments) {
        const item = document.createElement('article');
        item.className = comment.replyToId ? 'phone-feed-comment is-reply' : 'phone-feed-comment';
        item.dataset.socialCommentId = comment.id;
        item.dataset.socialCommentAuthor = comment.authorId;
        const commentAuthor = createPhoneSocialProfileLink(comment.authorId, comment.authorName);
        const commentBody = document.createElement('p');
        commentBody.textContent = comment.body;
        item.append(commentAuthor, commentBody);
        comments.append(item);
      }
      card.append(comments);
    }

    appendPlayerPhoneMessages(card, 'social-post-' + post.id, 'YOUR COMMENTS');
    appendPlayerPhoneComposer(card, 'social-post-' + post.id, post.authorName, 'comment');
    container.append(card);
  }
}


type PhonePhotoContext = { id: string; background: string; title: string; caption: string };
function getCurrentPhonePhotoContext(): PhonePhotoContext {
  const beat = story[state.beatId];
  const place = townLocations.find(item => item.id === state.world.locationId);
  const background = state.mode === 'free-roam' ? (place?.backgrounds[0] ?? beat.background) : beat.background;
  const title = state.mode === 'free-roam' ? (place?.name ?? 'A moment in town') : (beat.speaker === 'Narration' ? 'A moment in town' : beat.speaker);
  const caption = state.mode === 'free-roam'
    ? 'A small moment at ' + title + '.'
    : beat.speaker === 'Narration' ? 'A quiet moment from the story.' : 'A moment with ' + beat.speaker + '.';
  const id = state.world.week + '-' + state.world.dayIndex + '-' + state.world.periodIndex + '-' + background;
  return { id, background, title, caption };
}
function getPhonePhotoFlag(context: PhonePhotoContext): string {
  return 'phone-photo:' + context.id + ':' + context.background + ':' + encodeURIComponent(context.title) + ':' + encodeURIComponent(context.caption);
}
function renderPhoneCamera(): void {
  const container = $('#phone-camera-content');
  container.innerHTML = '';
  const context = getCurrentPhonePhotoContext();
  const preview = document.createElement('div');
  preview.className = 'phone-camera-preview scene-art scene-' + context.background;
  const label = document.createElement('span');
  label.textContent = 'LIVE VIEW · ' + context.title.toUpperCase();
  preview.append(label);
  const capture = document.createElement('button');
  capture.type = 'button';
  capture.className = 'phone-camera-capture';
  const alreadyCaptured = state.flags.includes(getPhonePhotoFlag(context));
  capture.textContent = alreadyCaptured ? 'PHOTO SAVED FOR THIS MOMENT' : 'TAKE PHOTO';
  capture.disabled = alreadyCaptured;
  capture.addEventListener('click', capturePhonePhoto);
  container.append(preview, capture);
  const note = document.createElement('p');
  note.textContent = 'Saves the illustrated scene and place as a memory in your gallery. This does not access your device camera.';
  container.append(note);
}
function capturePhonePhoto(): void {
  const context = getCurrentPhonePhotoContext();
  const flag = getPhonePhotoFlag(context);
  if (state.flags.includes(flag)) {
    toast('You have already saved this moment.');
    return;
  }
  state.flags.push(flag);
  state.history.push('Phone camera — Saved a photo of ' + context.title + '.');
  recordJournalEntry('personal', 'Photo saved · ' + context.title, context.caption);
  save(true);
  renderPhone();
  toast('Photo saved to your gallery.');
}
function renderPhoneShared(): void {
  const container = $('#phone-shared-content');
  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = 'Shared with your phone';
  const intro = document.createElement('p');
  intro.textContent = 'Move a private document from your computer to your phone, or send a short note back to the computer. Transfers stay inside this save.';
  container.append(heading, intro);
  const incoming = getComputerHandoffs(state.flags).filter(item => item.direction === 'to-phone');
  if (!incoming.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'Nothing has been shared to your phone yet. Send a document from the computer’s Files app.';
    container.append(empty);
  }
  for (const item of incoming) {
    const card = document.createElement('article');
    card.className = 'phone-shared-card';
    const title = document.createElement('strong');
    title.textContent = item.title;
    const body = document.createElement('pre');
    body.textContent = item.body;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'REMOVE FROM PHONE';
    remove.addEventListener('click', () => {
      state.flags = removeComputerHandoff(state.flags, item.id);
      save(true);
      renderPhoneShared();
    });
    card.append(title, body, remove);
    container.append(card);
  }
  const form = document.createElement('form');
  form.className = 'phone-shared-compose';
  const formTitle = document.createElement('h4');
  formTitle.textContent = 'Send a note to your computer';
  const titleInput = document.createElement('input');
  titleInput.maxLength = 80;
  titleInput.required = true;
  titleInput.placeholder = 'Note title';
  titleInput.setAttribute('aria-label', 'Note title');
  const bodyInput = document.createElement('textarea');
  bodyInput.maxLength = 1200;
  bodyInput.required = true;
  bodyInput.rows = 4;
  bodyInput.placeholder = 'Write something to pick up on your computer…';
  bodyInput.setAttribute('aria-label', 'Note content');
  const send = document.createElement('button');
  send.type = 'submit';
  send.textContent = 'SEND TO COMPUTER';
  form.append(formTitle, titleInput, bodyInput, send);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const next = addComputerHandoff(state.flags, 'to-computer', titleInput.value, bodyInput.value, 'phone-' + Date.now().toString(36), Date.now());
    if (!next) { toast('Shared space is full. Remove an old item first.'); return; }
    state.flags = next;
    save(true);
    renderPhoneShared();
    toast('Note sent to your computer.');
  });
  container.append(form);
}

function renderPhoneGallery(): void {
  const container = $('#phone-gallery-content');
  container.innerHTML = '';
  const photos = state.flags.filter(flag => flag.startsWith('phone-photo:')).map(flag => {
    const parts = flag.split(':');
    return {
      id: parts[1] ?? '',
      background: parts[2] ?? 'arrival',
      title: decodeURIComponent(parts[3] ?? 'Saved moment'),
      caption: decodeURIComponent(parts[4] ?? '')
    };
  });
  const heading = document.createElement('h3');
  heading.textContent = 'Saved moments';
  container.append(heading);
  if (!photos.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'Your gallery is empty. Open Camera somewhere in town and save a moment to keep it here.';
    container.append(empty);
    return;
  }
  const grid = document.createElement('div');
  grid.className = 'phone-gallery-grid';
  for (const photo of photos) {
    const card = document.createElement('article');
    card.className = 'phone-gallery-card';
    const image = document.createElement('div');
    image.className = 'phone-gallery-image scene-art scene-' + photo.background;
    const title = document.createElement('strong');
    title.textContent = photo.title;
    const caption = document.createElement('p');
    caption.textContent = photo.caption;
    const date = document.createElement('small');
    date.textContent = 'WEEK ' + photo.id.split('-')[0] + ' · SAVED MOMENT';
    card.append(image, title, caption, date);
    grid.append(card);
  }
  container.append(grid);
}

function phoneReminderDate(dayIndex: number): Date {
  return new Date(WORLD_START_DATE.getFullYear(), WORLD_START_DATE.getMonth(), WORLD_START_DATE.getDate() + dayIndex);
}

function phoneReminderDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

function phoneReminderDayIndex(value: string): number | null {
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some(part => !Number.isInteger(part))) return null;
  const selected = new Date(parts[0], parts[1] - 1, parts[2]);
  if (selected.getFullYear() !== parts[0] || selected.getMonth() !== parts[1] - 1 || selected.getDate() !== parts[2]) return null;
  const start = new Date(WORLD_START_DATE.getFullYear(), WORLD_START_DATE.getMonth(), WORLD_START_DATE.getDate());
  return Math.round((selected.getTime() - start.getTime()) / 86400000);
}

function createPhoneReminderEditor(existing?: PhoneReminder): HTMLFormElement {
  const form = document.createElement('form');
  form.className = 'phone-reminder-form';
  const titleLabel = document.createElement('label');
  titleLabel.textContent = 'REMINDER';
  const title = document.createElement('input');
  title.type = 'text';
  title.maxLength = 60;
  title.required = true;
  title.placeholder = 'e.g. Call Amma';
  title.value = existing?.title ?? '';
  titleLabel.append(title);
  const dateLabel = document.createElement('label');
  dateLabel.textContent = 'DATE';
  const date = document.createElement('input');
  date.type = 'date';
  date.required = true;
  const currentDayIndex = getObjectiveDayIndex();
  date.min = phoneReminderDateInputValue(phoneReminderDate(existing ? Math.min(existing.dayIndex, currentDayIndex) : currentDayIndex));
  date.max = phoneReminderDateInputValue(phoneReminderDate(currentDayIndex + 90));
  date.value = phoneReminderDateInputValue(phoneReminderDate(existing?.dayIndex ?? getObjectiveDayIndex()));
  dateLabel.append(date);
  const periodLabel = document.createElement('label');
  periodLabel.textContent = 'TIME';
  const period = document.createElement('select');
  const options: Array<{ value: PhoneReminderPeriod; label: string }> = [
    { value: 'ANYTIME', label: 'Any time' },
    { value: 'MORNING', label: 'Morning' },
    { value: 'AFTERNOON', label: 'Afternoon' },
    { value: 'EVENING', label: 'Evening' },
    { value: 'NIGHT', label: 'Night' }
  ];
  for (const option of options) {
    const item = document.createElement('option');
    item.value = option.value;
    item.textContent = option.label;
    period.append(item);
  }
  period.value = existing?.period ?? 'ANYTIME';
  periodLabel.append(period);
  const actions = document.createElement('div');
  actions.className = 'phone-reminder-form-actions';
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.textContent = existing ? 'SAVE CHANGES' : 'ADD REMINDER';
  actions.append(submit);
  if (existing) {
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.textContent = 'CANCEL';
    cancel.addEventListener('click', renderPhoneCalendar);
    actions.append(cancel);
  }
  form.append(titleLabel, dateLabel, periodLabel, actions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const dayIndex = phoneReminderDayIndex(date.value);
    if (dayIndex === null || (!existing && dayIndex < getObjectiveDayIndex()) || dayIndex > getObjectiveDayIndex() + 90) {
      toast('Choose a valid date through the next 90 in-game days.');
      return;
    }
    const nextFlags = existing
      ? updatePhoneReminder(state.flags, existing.id, { title: title.value, dayIndex, period: period.value as PhoneReminderPeriod })
      : createPhoneReminder(state.flags, title.value, dayIndex, period.value as PhoneReminderPeriod);
    if (!nextFlags) {
      toast('Check the details. You can keep up to 20 active and 100 saved reminders.');
      return;
    }
    state.flags = nextFlags;
    save(true);
    renderPhoneCalendar();
    updatePhoneBadge();
  });
  return form;
}

function renderPhoneReminderList(container: HTMLElement): void {
  const section = document.createElement('section');
  section.className = 'phone-reminders-section';
  const heading = document.createElement('h4');
  heading.textContent = 'Your reminders';
  const intro = document.createElement('p');
  intro.textContent = 'Private notes for your own plans. They never change anyone else’s schedule.';
  section.append(heading, intro);
  section.append(createPhoneReminderEditor());
  const reminders = getPhoneReminders(state.flags);
  if (!reminders.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'No reminders yet. Add one when there is something you want to remember.';
    section.append(empty);
  }
  for (const reminder of reminders) {
    const card = document.createElement('article');
    card.className = 'phone-reminder-card' + (reminder.completed ? ' is-complete' : '');
    card.dataset.phoneTarget = reminder.id;
    const title = document.createElement('strong');
    title.textContent = reminder.title;
    const meta = document.createElement('small');
    meta.textContent = formatWorldDate(phoneReminderDate(reminder.dayIndex)) + ' · ' + reminder.period;
    card.append(title, meta);
    const actions = document.createElement('div');
    actions.className = 'phone-reminder-actions';
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.textContent = 'EDIT';
    edit.addEventListener('click', () => {
      card.replaceChildren(createPhoneReminderEditor(reminder));
    });
    const complete = document.createElement('button');
    complete.type = 'button';
    complete.textContent = reminder.completed ? 'REOPEN' : 'DONE';
    complete.addEventListener('click', () => {
      state.flags = setPhoneReminderCompleted(state.flags, reminder.id, !reminder.completed);
      save(true);
      renderPhoneCalendar();
      updatePhoneBadge();
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'DELETE';
    remove.addEventListener('click', () => {
      state.flags = deletePhoneReminder(state.flags, reminder.id);
      save(true);
      renderPhoneCalendar();
      updatePhoneBadge();
    });
    actions.append(edit, complete, remove);
    card.append(actions);
    section.append(card);
  }
  container.append(section);
}

function openObjectiveLocationOnMap(locationId: typeof selectedMapLocation): void {
  selectedMapLocation = locationId;
  renderTownMap();
  $('#phone-modal').hidden = true;
  $('#town-map-modal').hidden = false;
}

function renderPhoneCalendar(): void {
  const container = $('#phone-calendar-content');
  container.innerHTML = '';
  const currentDayIndex = getObjectiveDayIndex();
  const currentDay = WORLD_DAYS[currentDayIndex % WORLD_DAYS.length];
  if (!WORLD_DAYS.includes(selectedPhoneCalendarDay as typeof WORLD_DAYS[number])) selectedPhoneCalendarDay = currentDay;
  const heading = document.createElement('h3');
  heading.textContent = 'Town calendar · Week ' + (Math.floor(currentDayIndex / WORLD_DAYS.length) + 1);
  const intro = document.createElement('p');
  intro.textContent = 'A look at the people and places that shape the day. Choose another day to see its usual rhythm.';
  container.append(heading, intro);
  const days = document.createElement('nav');
  days.className = 'phone-calendar-days';
  days.setAttribute('aria-label', 'Days of the week');
  for (const day of WORLD_DAYS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = day.slice(0, 3);
    button.className = selectedPhoneCalendarDay === day ? 'is-current' : '';
    button.setAttribute('aria-pressed', String(selectedPhoneCalendarDay === day));
    button.addEventListener('click', () => {
      selectedPhoneCalendarDay = day;
      renderPhoneCalendar();
    });
    days.append(button);
  }
  container.append(days);
  const selectedHeading = document.createElement('h4');
  selectedHeading.textContent = selectedPhoneCalendarDay + (selectedPhoneCalendarDay === currentDay ? ' · TODAY' : '');
  container.append(selectedHeading);
  const selectedDayIndex = Math.floor(currentDayIndex / WORLD_DAYS.length) * WORLD_DAYS.length + WORLD_DAYS.indexOf(selectedPhoneCalendarDay as typeof WORLD_DAYS[number]);
  const scheduledPlans = getScheduledObjectivesForDay(OBJECTIVES, selectedDayIndex, {
    flags: state.flags,
    dayIndex: currentDayIndex
  });
  if (scheduledPlans.length) {
    const plansSection = document.createElement('section');
    plansSection.className = 'phone-calendar-period phone-calendar-plans';
    const plansTitle = document.createElement('strong');
    plansTitle.textContent = 'YOUR PLANS';
    plansSection.append(plansTitle);
    for (const plan of scheduledPlans) {
      const entry = document.createElement('article');
      entry.className = 'phone-calendar-entry phone-calendar-objective';
      entry.dataset.objectiveId = plan.id;
      entry.dataset.phoneTarget = 'objective:' + plan.id;
      const name = document.createElement('strong');
      name.textContent = plan.title;
      const detail = document.createElement('p');
      detail.textContent = plan.description;
      const status = document.createElement('small');
      status.textContent = getObjectiveStatus(plan, { flags: state.flags, dayIndex: currentDayIndex }) === 'completed'
        ? 'COMPLETED'
        : plan.timing ?? 'ACCEPTED PLAN';
      entry.append(name, detail, status);
      if (plan.locationId) {
        const locationButton = document.createElement('button');
        locationButton.type = 'button';
        locationButton.textContent = 'VIEW LOCATION ON MAP';
        locationButton.addEventListener('click', () => openObjectiveLocationOnMap(plan.locationId!));
        entry.append(locationButton);
      }
      plansSection.append(entry);
    }
    container.append(plansSection);
  }
  const selectedReminders = getPhoneReminders(state.flags).filter(reminder => reminder.dayIndex === selectedDayIndex && !reminder.completed);
  if (selectedReminders.length) {
    const reminderSection = document.createElement('section');
    reminderSection.className = 'phone-calendar-period phone-calendar-reminders';
    const reminderTitle = document.createElement('strong');
    reminderTitle.textContent = 'YOUR REMINDERS';
    reminderSection.append(reminderTitle);
    for (const reminder of selectedReminders) {
      const entry = document.createElement('article');
      entry.className = 'phone-calendar-entry';
      entry.dataset.phoneTarget = reminder.id;
      const name = document.createElement('strong');
      name.textContent = reminder.title;
      const detail = document.createElement('p');
      detail.textContent = reminder.period === 'ANYTIME' ? 'Any time' : reminder.period;
      entry.append(name, detail);
      reminderSection.append(entry);
    }
    container.append(reminderSection);
  }
  const periods = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'] as const;
  for (const period of periods) {
    const section = document.createElement('section');
    section.className = 'phone-calendar-period';
    const title = document.createElement('strong');
    title.textContent = period;
    section.append(title);
    const people = allScheduledPeople(selectedPhoneCalendarDay as typeof WORLD_DAYS[number], period, state.flags, selectedDayIndex);
    if (!people.length) {
      const empty = document.createElement('p');
      empty.textContent = 'No scheduled neighbourhood activity.';
      section.append(empty);
    } else {
      for (const person of people) {
        const entry = document.createElement('article');
        entry.className = 'phone-calendar-entry';
        const name = document.createElement('strong');
        name.textContent = person.name + ' · ' + person.role;
        const activity = document.createElement('p');
        activity.textContent = person.activity;
        const location = townLocations.find(place => place.id === person.locationId);
        const place = document.createElement('small');
        place.textContent = location?.name ?? person.locationId;
        entry.append(name, activity, place);
        section.append(entry);
      }
    }
    container.append(section);
  }
  renderPhoneReminderList(container);
}

function renderPhoneNotifications(): void {
  const container = $('#phone-notifications-content');
  container.innerHTML = '';
  const notifications: { title: string; detail: string; tab: 'messages' | 'private' | 'feed' | 'calendar'; targetId: string; dayIndex?: number }[] = [];
  for (const message of unlockedPhoneMessages()) {
    if (!state.readMessages.includes(message.id)) {
      notifications.push({ title: 'Lane Residents · ' + message.sender, detail: message.body, tab: 'messages', targetId: message.id });
    }
  }
  for (const thread of phoneThreads) {
    if (state.flags.includes(thread.requiresFlag) && !state.flags.includes('phone-thread-read:' + thread.id)) {
      notifications.push({ title: 'Private message · ' + thread.name, detail: thread.prompt, tab: 'private', targetId: thread.id });
    }
  }
  for (const conversation of AUTHORED_PHONE_CONVERSATIONS) {
    if (isAuthoredPhoneConversationUnread(conversation, state.flags)) {
      notifications.push({ title: 'Private message · ' + conversation.recipientName, detail: conversation.message, tab: 'private', targetId: conversation.id });
    }
  }
  for (const message of getUnreadMeeraPlayerMessages(state.flags)) {
    notifications.push({ title: 'Private message · Meera Iyer', detail: message.body, tab: 'private', targetId: message.id });
  }
  for (const message of getFamilyCheckIns(getObjectiveDayIndex())) {
    if (!state.readMessages.includes(message.id)) {
      notifications.push({ title: 'Family · ' + message.name + ' · ' + message.weekday, detail: message.prompt, tab: 'private', targetId: message.id });
    }
  }
  for (const post of neighbourhoodPosts) {
    if (state.flags.includes(post.requiresFlag) && !state.flags.includes('phone-feed-seen:' + post.id)) {
      notifications.push({ title: 'New neighbourhood post · ' + post.author, detail: post.body, tab: 'feed', targetId: post.id });
    }
  }
  const authoredFeedPosts = getPublishedSocialFeedPosts(state.flags);
  for (const post of authoredFeedPosts) {
    if (state.flags.includes('phone-feed-seen:' + post.id)) continue;
    const stamp = getSocialFeedPublicationStamp(state.flags, post.id);
    notifications.push({
      title: 'New neighbourhood post · ' + post.authorName,
      detail: (stamp ? formatWorldDate(getWorldDate({ ...state.world, dayIndex: stamp.dayIndex }), false) + ' · ' + stamp.period + ' — ' : '') + post.body,
      tab: 'feed',
      targetId: post.id
    });
  }
  for (const reminder of getDuePhoneReminders(state.flags, getObjectiveDayIndex(), currentPhoneReminderPeriod())) {
    notifications.push({ title: 'Reminder · ' + reminder.title, detail: formatWorldDate(phoneReminderDate(reminder.dayIndex)) + ' · ' + reminder.period, tab: 'calendar', targetId: reminder.id, dayIndex: reminder.dayIndex });
  }
  const todayIndex = getObjectiveDayIndex();
  for (const plan of getScheduledObjectivesForDay(OBJECTIVES, todayIndex, { flags: state.flags, dayIndex: todayIndex })) {
    if (getObjectiveStatus(plan, { flags: state.flags, dayIndex: todayIndex }) !== 'active') continue;
    notifications.push({
      title: 'Plan today · ' + plan.title,
      detail: plan.timing ?? plan.description,
      tab: 'calendar',
      targetId: 'objective:' + plan.id,
      dayIndex: todayIndex
    });
  }
  const heading = document.createElement('h3');
  heading.textContent = 'Notifications';
  container.append(heading);
  if (!notifications.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'You’re all caught up. New messages, posts and due reminders will appear here as the story unfolds.';
    container.append(empty);
    return;
  }
  for (const notification of notifications) {
    const card = document.createElement('article');
    card.className = 'phone-notification';
    const title = document.createElement('strong');
    title.textContent = notification.title;
    const detail = document.createElement('p');
    detail.textContent = notification.detail;
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = 'OPEN';
    open.addEventListener('click', () => {
      activePhoneTab = notification.tab;
      selectedPhoneTarget = { tab: notification.tab, id: notification.targetId };
      if (notification.tab === 'calendar' && notification.dayIndex !== undefined) {
        selectedPhoneCalendarDay = WORLD_DAYS[notification.dayIndex % WORLD_DAYS.length];
      }
      renderPhone();
    });
    card.append(title, detail, open);
    container.append(card);
  }
}

function renderPhonePlans(): void {
  const container = $('#phone-plans-content');
  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = 'Plans and invitations';
  const intro = document.createElement('p');
  intro.textContent = 'A quiet place to keep track of things you have agreed to, invitations you are considering and plans that still have time.';
  container.append(heading, intro);

  const visible = OBJECTIVES
    .map(definition => ({ definition, status: getObjectiveStatus(definition, { flags: state.flags, dayIndex: getObjectiveDayIndex() }) }))
    .filter(item => item.status === 'available' || item.status === 'active');

  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'No open plans at the moment. Invitations and personal commitments will appear here as they come up.';
    container.append(empty);
    return;
  }

  for (const item of visible) {
    const card = document.createElement('article');
    card.className = 'phone-objective-card';
    const top = document.createElement('div');
    top.className = 'phone-objective-top';
    const kind = document.createElement('small');
    kind.textContent = item.definition.kind.toUpperCase();
    const status = document.createElement('span');
    status.className = 'phone-objective-status is-' + item.status;
    status.textContent = item.status === 'active' ? 'ACCEPTED' : 'INVITATION';
    top.append(kind, status);
    const title = document.createElement('h4');
    title.textContent = item.definition.title;
    const description = document.createElement('p');
    description.textContent = item.definition.description;
    card.append(top, title, description);

    if (item.definition.timing) {
      const timing = document.createElement('small');
      timing.className = 'phone-objective-timing';
      timing.textContent = item.definition.timing;
      card.append(timing);
    }
    if (item.status === 'active' && item.definition.nextStep) {
      const next = document.createElement('p');
      next.className = 'phone-objective-next';
      next.textContent = 'NEXT · ' + item.definition.nextStep;
      card.append(next);
    }

    if (item.status === 'available') {
      const actions = document.createElement('div');
      actions.className = 'phone-objective-actions';
      const apply = (action: 'accept' | 'decline') => {
        const result = transitionObjective(item.definition, { flags: state.flags, dayIndex: getObjectiveDayIndex() }, action);
        if (!result.ok) return;
        state.flags = result.flags;
        const accepted = action === 'accept';
        const message = accepted
          ? 'You decide to make time for it.'
          : 'You let them know you cannot make it this time.';
        state.history.push('Plans — ' + (accepted ? 'accepted ' : 'declined ') + item.definition.title + '.');
        recordJournalEntry('activity', (accepted ? 'Accepted: ' : 'Declined: ') + item.definition.title, message, 'objective:' + item.definition.id + ':' + action);
        save(true);
        renderPhone();
      };
      if (item.definition.requiresAcceptance) {
        const accept = document.createElement('button');
        accept.type = 'button';
        accept.textContent = 'ACCEPT INVITATION';
        accept.addEventListener('click', () => apply('accept'));
        actions.append(accept);
      }
      const decline = document.createElement('button');
      decline.type = 'button';
      decline.textContent = 'DECLINE';
      decline.addEventListener('click', () => apply('decline'));
      actions.append(decline);
      card.append(actions);
    }
    if (item.status === 'active' && item.definition.scheduledDayIndex !== undefined) {
      const calendarActions = document.createElement('div');
      calendarActions.className = 'phone-objective-actions';
      const viewCalendar = document.createElement('button');
      viewCalendar.type = 'button';
      viewCalendar.textContent = 'VIEW IN CALENDAR';
      viewCalendar.addEventListener('click', () => {
        const scheduledDate = new Date(
          WORLD_START_DATE.getFullYear(),
          WORLD_START_DATE.getMonth(),
          WORLD_START_DATE.getDate() + (item.definition.scheduledDayIndex ?? 0)
        );
        const currentDate = getCurrentGameDate();
        calendarMonthOffset = (scheduledDate.getFullYear() - currentDate.getFullYear()) * 12
          + scheduledDate.getMonth() - currentDate.getMonth();
        selectedCalendarDate = scheduledDate;
        $('#phone-modal').hidden = true;
        renderCalendar();
        $('#calendar-modal').hidden = false;
      });
      calendarActions.append(viewCalendar);
      if (item.definition.locationId) {
        const viewLocation = document.createElement('button');
        viewLocation.type = 'button';
        viewLocation.textContent = 'VIEW LOCATION ON MAP';
        viewLocation.addEventListener('click', () => openObjectiveLocationOnMap(item.definition.locationId!));
        calendarActions.append(viewLocation);
      }
      card.append(calendarActions);
    }
    container.append(card);
  }
}

function renderPhoneContacts(): void {
  const contacts = $('#phone-contact-list');
  contacts.innerHTML = '';
  const known = phoneContacts.filter(contact => contact.family || state.flags.includes(contact.flag));
  if (!known.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'People you meet will appear here.';
    contacts.append(empty);
  } else {
    for (const contact of known) {
      const card = document.createElement('article');
      card.className = 'phone-contact';
      const name = document.createElement('strong');
      name.textContent = contact.name;
      const role = document.createElement('span');
      role.textContent = contact.role;
      card.append(name, role);
      if (contact.privateChat === true) {
        const open = document.createElement('button');
        open.type = 'button';
        open.textContent = 'OPEN PRIVATE CHAT';
        open.addEventListener('click', () => {
          activePhoneTab = 'private';
          selectedPhoneTarget = { tab: 'private', id: contact.family ? 'family-' + contact.id : contact.id };
          renderPhone();
        });
        card.append(open);
      }
      if (contact.callCharacter) {
        const call = document.createElement('button');
        call.type = 'button';
        call.className = 'phone-family-call';
        call.textContent = 'CALL ' + (contact.callCharacter === 'lakshmi' ? 'AMMA' : contact.callCharacter === 'raghav' ? 'APPA' : contact.callCharacter === 'nandini' ? 'AKKA' : 'ARJUN');
        call.addEventListener('click', () => openFamilyCall(contact.callCharacter!));
        card.append(call);
      }
      contacts.append(card);
    }
  }
}

type PendingCafeOrder = { flag: string; orderKey: string; productId: string };
function getPendingCafeOrder(): PendingCafeOrder | null {
  const flag = state.flags.find(value => value.startsWith('cafe-order-pending:'));
  if (!flag) return null;
  const match = flag.match(/^cafe-order-pending:([^:]+):(.+)$/);
  return match ? { flag, orderKey: match[1], productId: match[2] } : null;
}
function renderCafe(): void {
  const staff = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, 'nikhil-cafe-owner', 'cafe');
  $('#cafe-staff-status').textContent = staff.activity ? 'NIKHIL · ' + staff.activity : 'NIKHIL IS NOT AT THE COUNTER';
  $('#cafe-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  const period = currentWorldPeriod(state.world);
  const presence = getCafeCustomerPresence(period, state.world.dayIndex);
  $('#cafe-customer-label').textContent = presence.label;
  $('#cafe-customer-description').textContent = presence.description;
  $('#cafe-header-description').textContent = presence.open
    ? 'The front windows are open. ' + presence.description
    : 'The lights are low and the shutters are down. Nikhil has closed up for the day.';
  const menu = $('#cafe-menu');
  menu.innerHTML = '';
  const pending = getPendingCafeOrder();
  for (const product of CAFE_PRODUCTS) {
    const card = document.createElement('article');
    card.className = 'cafe-product';
    const category = document.createElement('small');
    category.textContent = product.category;
    const name = document.createElement('strong');
    name.textContent = product.name;
    const detail = document.createElement('p');
    detail.textContent = product.description;
    const stock = document.createElement('small');
    const remaining = getCafeStockRemaining(product, state.world.dayIndex, state.flags);
    stock.className = 'cafe-stock' + (remaining === 0 ? ' is-sold-out' : '');
    stock.textContent = remaining === 0 ? 'SOLD OUT TODAY' : remaining + ' available today';
    const order = document.createElement('button');
    order.type = 'button';
    order.textContent = 'ORDER · ₹' + product.price;
    order.disabled = !!pending || !presence.open || remaining === 0 || state.economy.wallet < product.price;
    order.addEventListener('click', () => {
      if (getPendingCafeOrder()) { toast('Collect your current order first.'); return; }
      const stockPurchase = recordCafePurchase(product, state.world.dayIndex, state.flags);
      if (!stockPurchase.ok) {
        toast(stockPurchase.reason === 'sold-out' ? 'That item has sold out for today.' : 'That order quantity is not available.');
        renderCafe();
        return;
      }
      const purchase = recordExpense(state.economy, product.price, product.name + ' at The Corner Café');
      if (!purchase.ok) {
        toast(purchase.reason === 'insufficient-funds' ? 'Not enough cash for that.' : 'That item is unavailable.');
        renderCafe();
        return;
      }
      state.economy = purchase.state;
      state.flags = stockPurchase.flags;
      const orderKey = state.world.week + '-' + state.world.dayIndex + '-' + state.world.periodIndex + '-' + state.history.length;
      state.flags.push('cafe-order-pending:' + orderKey + ':' + product.id);
      state.history.push('The Corner Café — Ordered ' + product.name + ' for ₹' + product.price + '.');
      recordJournalEntry('activity', 'Café order · ' + product.name, 'You ordered ' + product.name + ' for ₹' + product.price + ' and waited while it was prepared.');
      advanceWorldTimeWithinNeighbourHomeVisit();
      save(true);
      renderDailyLife();
      renderCafe();
      $('#cafe-detail-text').textContent = 'Nikhil has your ' + product.name.toLowerCase() + ' being prepared. You can collect it at the counter.';
      $('#cafe-collect-button').hidden = false;
    });
    card.append(category, name, detail, stock, order);
    menu.append(card);
  }
  const talk = $<HTMLButtonElement>('#cafe-talk-button');
  talk.disabled = !presence.open || staff.status !== 'available';
  talk.title = !presence.open ? 'The café is closed.' : staff.status === 'available' ? '' : 'Nikhil is busy with the café right now.';
  $('#cafe-collect-button').hidden = !pending;
  if (pending) {
    const product = getCafeProduct(pending.productId);
    $('#cafe-detail-text').textContent = product
      ? 'Your ' + product.name.toLowerCase() + ' is ready at the counter.'
      : 'Your order is ready at the counter.';
  }
  const seats = $('#cafe-seat-options');
  seats.innerHTML = '';
  for (const seat of CAFE_SEATS) {
    const button = document.createElement('button');
    button.type = 'button';
    const occupied = presence.occupiedSeatIds.includes(seat.id);
    button.textContent = seat.name + (occupied ? ' · OCCUPIED' : '');
    button.className = selectedCafeSeat === seat.id && !occupied ? 'is-selected' : '';
    button.disabled = !!pending || !presence.open || occupied;
    button.addEventListener('click', () => chooseCafeSeat(seat.id));
    seats.append(button);
  }
}
function finishCafeOrder(): void {
  const pending = getPendingCafeOrder();
  if (!pending) return;
  const product = getCafeProduct(pending.productId);
  state.flags = state.flags.filter(flag => flag !== pending.flag);
  state.flags.push('cafe-order-collected:' + pending.orderKey + ':' + pending.productId);
  const name = product?.name ?? 'your order';
  state.history.push('The Corner Café — Collected ' + name + '.');
  recordJournalEntry('activity', 'Collected café order', name + ' was served at the counter.');
  save(true);
  renderCafe();
  $('#cafe-detail-text').textContent = 'Your ' + name.toLowerCase() + ' is ready. Choose a seat and take a little time for yourself.';
  $('#cafe-collect-button').hidden = true;
}
function chooseCafeSeat(seatId: string): void {
  if (getPendingCafeOrder()) { toast('Collect your order before choosing a table.'); return; }
  const presence = getCafeCustomerPresence(currentWorldPeriod(state.world), state.world.dayIndex);
  if (!presence.open) { toast('The café is closed for today.'); return; }
  if (presence.occupiedSeatIds.includes(seatId)) { toast('That seat is occupied right now.'); renderCafe(); return; }
  const seat = CAFE_SEATS.find(item => item.id === seatId);
  if (!seat) return;
  const flag = 'cafe-seat:' + state.world.week + ':' + state.world.dayIndex + ':' + state.world.periodIndex + ':' + seat.id;
  if (state.flags.includes(flag)) {
    toast('You have already spent some time at this table today.');
    return;
  }
  selectedCafeSeat = seat.id;
  state.flags.push(flag);
  state.history.push('The Corner Café — ' + seat.name + '.');
  recordJournalEntry('activity', seat.name + ' at The Corner Café', seat.description);
  advanceWorldTimeWithinNeighbourHomeVisit();
  save(true);
  renderDailyLife();
  renderCafe();
  $('#cafe-detail-text').textContent = seat.description;
}
function talkToNikhil(): void {
  const staff = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, 'nikhil-cafe-owner', 'cafe');
  if (staff.status !== 'available') { toast('Nikhil is busy with the café right now.'); return; }
  const presence = getCafeCustomerPresence(currentWorldPeriod(state.world), state.world.dayIndex);
  if (!presence.open) { toast('Nikhil has closed the café for today.'); return; }
  const visitCount = getPublicPlaceVisitCount('cafe', state.flags);
  if (visitCount >= 2) {
    const returnLine = takePublicPlaceReturnCallback('cafe', 'cafe-nikhil', [
      'Nikhil gives you a familiar nod. “ಮತ್ತೆ coffee ಬೇಕಾ? The window table is free again; it’s a little cooler there today.”',
      '“ಹೊರಗಿನ bench ಇನ್ನೂ dry ಇದೆ,” Nikhil says. “If you want some air, it’s a good spot.”'
    ]);
    const detail = returnLine ?? 'Nikhil gives you a familiar nod and leaves you to choose a table.';
    if (returnLine) {
      state.history.push('The Corner Café — ' + returnLine);
      recordJournalEntry('people', 'A familiar word with Nikhil', returnLine);
      save(true);
    }
    $('#cafe-detail-text').textContent = detail;
    return;
  }
  const flag = 'cafe-talked-to-nikhil';
  if (!state.flags.includes(flag)) {
    state.flags.push(flag);
    recordJournalEntry('people', 'A word with Nikhil', 'Nikhil points out the quieter window table and says the outside bench is pleasant when the rain eases.');
    save(true);
  }
  $('#cafe-detail-text').textContent = 'Nikhil smiles. “The window table is usually quiet. If you want a little more air, the bench outside is nice when the rain eases.”';
}

function renderMarket(): void {
  $('#market-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  const ambientConversation = resolveAmbientSocialConversation(currentWorldDay(state.world), currentWorldPeriod(state.world), state.world.locationId, state.flags, state.world.dayIndex, state.socialMemories);
  $('#market-ambient-social').hidden = !ambientConversation;
  $('#market-ambient-social-text').textContent = ambientConversation?.text ?? '';
  const marketJoinButton = $('#market-ambient-social-join') as HTMLButtonElement;
  const marketJoinEvent = ambientConversation?.joinEvent;
  marketJoinButton.hidden = !canJoinAmbientConversation(ambientConversation, state.flags);
  marketJoinButton.onclick = () => {
    if (!marketJoinEvent) return;
    $('#market-modal').hidden = true;
    openPersonalActivity(marketJoinEvent);
  };
  const tabs = $('#market-stall-tabs');
  tabs.innerHTML = '';
  for (const stall of MARKET_STALLS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = stall.name;
    button.className = activeMarketStall === stall.id ? 'is-current' : '';
    button.setAttribute('aria-pressed', String(activeMarketStall === stall.id));
    button.addEventListener('click', () => {
      activeMarketStall = stall.id;
      marketVendorAnswer = '';
      renderMarket();
    });
    tabs.append(button);
  }
  const stall = getMarketStall(activeMarketStall) ?? MARKET_STALLS[0];
  $('#market-vendor-avatar').textContent = stall.vendor.slice(0, 1);
  $('#market-vendor-name').textContent = stall.vendor;
  $('#market-vendor-role').textContent = stall.role;
  const vendorAvailability = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, stall.residentId, 'market');
  $('#market-vendor-status').textContent = vendorAvailability.activity ? stall.vendor.toUpperCase() + ' · ' + vendorAvailability.activity : stall.vendor.toUpperCase() + ' IS NOT AT THE STALL';
  const askVendor = $('#market-ask-vendor') as HTMLButtonElement;
  askVendor.disabled = vendorAvailability.status !== 'available';
  askVendor.title = vendorAvailability.status === 'available' ? '' : stall.vendor + ' is not free to answer questions right now.';
  $('#market-vendor-greeting').textContent = stall.greeting;
  $('#market-vendor-answer').textContent = marketVendorAnswer;
  const products = $('#market-products');
  products.innerHTML = '';
  const pricePeriod = currentWorldPeriod(state.world) === 'AFTERNOON' ? 'AFTERNOON' : 'MORNING';
  for (const product of MARKET_PRODUCTS.filter(item => item.stallId === stall.id)) {
    const card = document.createElement('article');
    card.className = 'market-product';
    const name = document.createElement('strong');
    name.textContent = product.name;
    const price = getMarketDailyPrice(product, state.world.dayIndex, pricePeriod);
    const priceLabel = document.createElement('p');
    priceLabel.className = 'market-price';
    priceLabel.textContent = '₹' + price + ' today';
    const description = document.createElement('p');
    description.textContent = product.description;
    const remaining = getMarketStockRemaining(product, state.world.dayIndex, state.flags);
    const stock = document.createElement('p');
    stock.className = 'market-stock' + (remaining === 0 ? ' is-sold-out' : '');
    stock.textContent = remaining === 0 ? 'Sold out for today' : remaining + ' available today';
    const quantity = marketBasket[product.id] ?? 0;
    const controls = document.createElement('div');
    controls.className = 'market-quantity-controls';
    const decrease = document.createElement('button');
    decrease.type = 'button';
    decrease.textContent = '−';
    decrease.setAttribute('aria-label', 'Remove one ' + product.name + ' from basket');
    decrease.disabled = quantity === 0;
    decrease.addEventListener('click', () => {
      if ((marketBasket[product.id] ?? 0) <= 1) delete marketBasket[product.id];
      else marketBasket[product.id] -= 1;
      renderMarket();
    });
    const count = document.createElement('span');
    count.textContent = 'IN BASKET · ' + quantity;
    const increase = document.createElement('button');
    increase.type = 'button';
    increase.textContent = '+';
    increase.setAttribute('aria-label', 'Add one ' + product.name + ' to basket');
    increase.disabled = quantity >= remaining;
    increase.addEventListener('click', () => {
      if ((marketBasket[product.id] ?? 0) >= remaining) return;
      marketBasket[product.id] = (marketBasket[product.id] ?? 0) + 1;
      renderMarket();
    });
    controls.append(decrease, count, increase);
    card.append(name, priceLabel, description, stock, controls);
    products.append(card);
  }

  const basketLines = MARKET_PRODUCTS
    .filter(product => (marketBasket[product.id] ?? 0) > 0)
    .map(product => ({ itemId: product.id, quantity: marketBasket[product.id] ?? 0 }));
  const itemCount = basketLines.reduce((sum, line) => sum + line.quantity, 0);
  const total = basketLines.reduce((sum, line) => {
    const product = MARKET_PRODUCTS.find(item => item.id === line.itemId);
    return sum + (product ? getMarketDailyPrice(product, state.world.dayIndex, pricePeriod) : 0) * line.quantity;
  }, 0);
  $('#market-basket-summary').textContent = itemCount + (itemCount === 1 ? ' item' : ' items') + ' · ₹' + total.toLocaleString('en-IN');
  const basketNote = $('#market-basket-note');
  basketNote.textContent = total > state.economy.wallet
    ? 'Your basket is above your current wallet balance. Remove an item to continue.'
    : 'The displayed daily prices are the prices charged at checkout.';
  const checkout = $('#market-basket-checkout') as HTMLButtonElement;
  checkout.disabled = itemCount === 0 || total > state.economy.wallet;
  checkout.onclick = () => {
    const result = purchaseMarketBasket(state.economy, state.flags, state.world.dayIndex, pricePeriod, basketLines);
    if (!result.ok) {
      const message = result.reason === 'insufficient-funds'
        ? 'Not enough cash for this basket.'
        : result.reason === 'sold-out'
          ? 'One of those items has sold out today. Review your basket.'
          : 'That basket could not be checked out. Please review it.';
      toast(message);
      renderMarket();
      return;
    }
    const purchased = basketLines.map(line => {
      const product = MARKET_PRODUCTS.find(item => item.id === line.itemId)!;
      return line.quantity + ' × ' + product.name;
    });
    state.economy = result.state;
    state.flags = result.flags;
    state.history.push('Morning market — Checked out ' + result.itemCount + ' items for ₹' + result.total + '.');
    recordJournalEntry('activity', 'Market basket · ' + result.itemCount + ' items', 'Added ' + purchased.join(', ') + ' to your bag for ₹' + result.total + '.');
    marketBasket = {};
    save(true);
    renderMarket();
    toast('Market basket checked out · ₹' + result.total + '.');
  };
  const clearBasket = $('#market-basket-clear') as HTMLButtonElement;
  clearBasket.disabled = itemCount === 0;
  clearBasket.onclick = () => { marketBasket = {}; renderMarket(); };
}
function isPublicPlaceOpen(
  locationId: Parameters<typeof isRegularPublicPlaceOpen>[0],
  period: Parameters<typeof isRegularPublicPlaceOpen>[1]
): boolean | null {
  const regularHours = isRegularPublicPlaceOpen(locationId, period);
  if (regularHours !== false) return regularHours;
  return hasFestivalOpeningOverride(locationId, period, state.world.dayIndex);
}

function recordPublicPlaceVisitNow(placeId: PublicPlaceId): number {
  const result = recordPublicPlaceVisit(placeId, state.world.dayIndex, state.world.periodIndex, state.flags);
  state.flags = result.flags;
  return result.visitCount;
}

function recordPublicPlaceMapEntry(placeId: PublicPlaceId): void {
  if (state.world.locationId !== placeId) recordPublicPlaceVisitNow(placeId);
}

function recordPublicPlaceActivityVisit(activityId: string): void {
  const placeByActivity: Record<string, PublicPlaceId> = {
    'visit-store': 'provision',
    'tea-break': 'tea',
    'visit-bakery': 'bakery',
    'browse-bakery-counter': 'bakery',
    'visit-pharmacy': 'pharmacy',
    'browse-pharmacy-shelves': 'pharmacy',
    'visit-clothing-store': 'clothing-store',
    'browse-clothing-racks': 'clothing-store',
    'visit-market': 'market',
    'browse-market': 'market',
    'browse-market-stalls': 'market',
    'visit-cafe': 'cafe',
    'settle-at-cafe': 'cafe',
    'visit-boutique': 'boutique',
    'browse-boutique': 'boutique',
    'visit-barber-shop': 'barber-shop',
    'browse-barber-menu': 'barber-shop',
    'visit-boathouse': 'boathouse',
    'boat-shoreline-loop': 'boathouse',
    'boat-reed-bed-drift': 'boathouse',
    'boat-lake-circuit': 'boathouse',
    'visit-mall': 'mall',
    'mall-matinee': 'mall',
    'mall-arcade-session': 'mall',
    'mall-atrium-browse': 'mall',
    'mall-bookshop-browse': 'mall',
    'mall-rooftop-garden': 'mall',
    'mall-photo-booth': 'mall',
    'mall-craft-workshop': 'mall',
    'mall-mini-bowling': 'mall'
  };
  const placeId = placeByActivity[activityId];
  if (placeId) recordPublicPlaceVisitNow(placeId);
}

function takePublicPlaceReturnCallback(placeId: PublicPlaceId, interactionKey: string, lines: string[]): string | null {
  const visitCount = getPublicPlaceVisitCount(placeId, state.flags);
  if (visitCount < 2 || !lines.length || hasPublicPlaceReturnCallback(interactionKey, visitCount, state.flags)) return null;
  const line = lines[(visitCount - 2) % lines.length];
  state.flags = markPublicPlaceReturnCallback(interactionKey, visitCount, state.flags);
  return line;
}

function askMarketVendor(): void {
  const stall = getMarketStall(activeMarketStall);
  if (!stall) return;
  const availability = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, stall.residentId, 'market');
  if (availability.status !== 'available') { toast(stall.vendor + ' is busy at the stall right now.'); return; }
  const returnLines: Record<string, string[]> = {
    produce: [
      'Ramesh recognises you and nudges a crate forward. “ಮತ್ತೆ ಬಂದಿಯಾ? The small bananas are riper today; these tomatoes came in just after sunrise.”',
      '“ಇವತ್ತು tomatoes ಚೆನ್ನಾಗಿವೆ,” Ramesh says, shifting the weighing scale. “I kept the firmer ones at the front.”'
    ],
    spices: [
      'Leela smiles. “ಮತ್ತೆ ಬಂದಿಯಾ? Curry leaves came in fresh again. I moved the basket closer to the scale.”',
      '“ಇವತ್ತು ಹಸಿ ಮೆಣಸಿನಕಾಯಿ ಸ್ವಲ್ಪ ಖಾರ ಇದೆ,” Leela says. “Take a smaller handful if you’re cooking for everyone.”'
    ]
  };
  const returnLine = takePublicPlaceReturnCallback('market', 'market-' + stall.id, returnLines[stall.id] ?? []);
  marketVendorAnswer = returnLine ?? stall.freshToday;
  $('#market-vendor-answer').textContent = marketVendorAnswer;
  const flag = 'market-talked:' + stall.id;
  const alreadyTalked = state.flags.includes(flag);
  if (!alreadyTalked) state.flags.push(flag);
  if (returnLine) {
    state.history.push('Morning market — ' + returnLine);
    recordJournalEntry('people', 'A familiar word with ' + stall.vendor, returnLine);
  } else if (!alreadyTalked) {
    recordJournalEntry('people', 'A word with ' + stall.vendor, marketVendorAnswer);
  }
  save(true);
}

function renderClothingStore(): void {
  $('#clothing-store-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  const menu = $('#clothing-store-menu');
  menu.innerHTML = '';
  for (const item of MITRA_GARMENTS_CATALOGUE) {
    const outfit = getWardrobeOutfit(item.outfitId);
    if (!outfit) continue;
    const owned = state.wardrobe.ownedOutfitIds.includes(item.outfitId);
    const card = document.createElement('article');
    card.className = 'clothing-store-card' + (owned ? ' is-owned' : '');
    const category = document.createElement('small');
    category.textContent = outfit.mood.toUpperCase() + ' · ' + outfit.palette.toUpperCase();
    const title = document.createElement('h3');
    title.textContent = outfit.name;
    const detail = document.createElement('p');
    detail.textContent = outfit.description;
    const pieces = document.createElement('ul');
    for (const piece of outfit.pieces) {
      const line = document.createElement('li');
      line.textContent = piece;
      pieces.append(line);
    }
    const buy = document.createElement('button');
    buy.type = 'button';
    buy.className = 'clothing-store-buy';
    buy.disabled = owned || state.economy.wallet < item.price;
    buy.textContent = owned ? 'ALREADY IN YOUR WARDROBE' : 'BUY OUTFIT · ₹' + item.price;
    buy.addEventListener('click', () => {
      const purchase = purchaseClothingOutfit(state.economy, state.wardrobe, item.outfitId);
      if (!purchase.ok) {
        toast(purchase.reason === 'insufficient-funds' ? 'Not enough cash for that outfit.' : purchase.reason === 'already-owned' ? 'You already own that outfit.' : 'That outfit is unavailable.');
        renderClothingStore();
        return;
      }
      state.economy = purchase.economy;
      state.wardrobe = purchase.wardrobe;
      state.history.push('Mitra Garments — Bought ' + outfit.name + ' for ₹' + item.price + '.');
      recordJournalEntry('activity', 'Mitra Garments · ' + outfit.name, 'Bought the ' + outfit.name + ' outfit for ₹' + item.price + '. It is now available in the wardrobe at home.');
      save(true);
      renderClothingStore();
      toast(outfit.name + ' added to your wardrobe.');
    });
    card.append(category, title, detail, pieces, buy);
    menu.append(card);
  }
}

function renderBarberShop(): void {
  $('#barber-shop-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  const menu = $('#barber-shop-menu');
  menu.innerHTML = '';
  for (const service of BARBER_SERVICES) {
    const card = document.createElement('article');
    card.className = 'barber-service-card';
    const category = document.createElement('small');
    category.textContent = service.category;
    const title = document.createElement('h3');
    title.textContent = service.name;
    const detail = document.createElement('p');
    detail.textContent = service.description;
    const price = document.createElement('strong');
    price.textContent = '₹' + service.price;
    const choose = document.createElement('button');
    choose.type = 'button';
    choose.className = 'barber-service-button';
    choose.disabled = state.economy.wallet < service.price;
    choose.textContent = choose.disabled ? 'NOT ENOUGH CASH' : 'CHOOSE SERVICE · ₹' + service.price;
    choose.addEventListener('click', () => {
      if (state.mode === 'free-roam' && !isPublicPlaceOpen('barber-shop', currentWorldPeriod(state.world))) {
        $('#barber-shop-modal').hidden = true;
        renderDailyLife();
        toast('The Corner Barber is closed for now.');
        return;
      }
      const serviceDay = currentWorldDay(state.world);
      const servicePeriod = currentWorldPeriod(state.world);
      const purchase = purchaseBarberService(state.economy, service.id);
      if (!purchase.ok) {
        toast(purchase.reason === 'insufficient-funds' ? 'Not enough cash for that service.' : 'That service is unavailable.');
        renderBarberShop();
        return;
      }
      state.economy = purchase.economy;
      if (state.mode === 'free-roam') {
        for (let period = 0; period < purchase.service.timeCost; period += 1) advanceWorldTimeWithinNeighbourHomeVisit();
      }
      state.history.push(serviceDay + ' · ' + servicePeriod + ' — ' + purchase.service.resultText);
      recordJournalEntry('personal', purchase.service.name + ' at The Corner Barber', purchase.service.resultText);
      save(true);
      $('#barber-shop-feedback').textContent = purchase.service.resultText;
      if (state.mode === 'free-roam') {
        renderDailyLife();
        if (!isPublicPlaceOpen('barber-shop', currentWorldPeriod(state.world))) {
          $('#barber-shop-modal').hidden = true;
        } else {
          renderBarberShop();
        }
      } else {
        renderBarberShop();
      }
      toast(purchase.service.name + ' complete · ' + purchase.service.timeCost + ' period used.');
    });
    card.append(category, title, detail, price, choose);
    menu.append(card);
  }
  $('#barber-shop-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
}


function renderBoutique(): void {
  $('#boutique-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  const menu = $('#boutique-menu');
  menu.innerHTML = '';
  for (const item of PREMIUM_BOUTIQUE_CATALOGUE) {
    const outfit = getWardrobeOutfit(item.outfitId);
    if (!outfit) continue;
    const owned = state.wardrobe.ownedOutfitIds.includes(item.outfitId);
    const card = document.createElement('article');
    card.className = 'boutique-outfit-card' + (owned ? ' is-owned' : '');
    const heading = document.createElement('div');
    heading.className = 'boutique-outfit-heading';
    const category = document.createElement('small');
    category.textContent = outfit.mood.toUpperCase() + ' · ' + outfit.palette.toUpperCase();
    const title = document.createElement('h3');
    title.textContent = outfit.name;
    heading.append(category, title);
    const detail = document.createElement('p');
    detail.textContent = outfit.description;
    const pieces = document.createElement('ul');
    for (const piece of outfit.pieces) {
      const line = document.createElement('li');
      line.textContent = piece;
      pieces.append(line);
    }
    const buy = document.createElement('button');
    buy.type = 'button';
    buy.className = 'boutique-buy-button';
    buy.disabled = owned || state.economy.wallet < item.price;
    buy.textContent = owned ? 'ALREADY IN YOUR WARDROBE' : 'PURCHASE · ₹' + item.price.toLocaleString('en-IN');
    buy.addEventListener('click', () => {
      const purchase = purchaseBoutiqueOutfit(state.economy, state.wardrobe, item.outfitId);
      if (!purchase.ok) {
        toast(purchase.reason === 'insufficient-funds' ? 'That set is beyond your current wallet.' : purchase.reason === 'already-owned' ? 'You already own that outfit.' : 'That outfit is not available here.');
        renderBoutique();
        return;
      }
      state.economy = purchase.economy;
      state.wardrobe = purchase.wardrobe;
      state.history.push('The Premium Boutique — Bought ' + outfit.name + ' for ₹' + item.price + '.');
      recordJournalEntry('activity', 'The Premium Boutique · ' + outfit.name, 'Bought the ' + outfit.name + ' set for ₹' + item.price + '. It is now available in the wardrobe at home.');
      save(true);
      renderBoutique();
      toast(outfit.name + ' added to your wardrobe.');
    });
    card.append(heading, detail, pieces, buy);
    menu.append(card);
  }
}


function renderPharmacy(): void {
  const staff = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, 'sahana-pharmacist', 'pharmacy');
  $('#pharmacy-staff-status').textContent = staff.activity ? 'SAHANA · ' + staff.activity : 'SAHANA IS NOT AT THE COUNTER';
  $('#pharmacy-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  for (const question of Array.from(document.querySelectorAll<HTMLButtonElement>('#pharmacy-questions button'))) {
    question.disabled = staff.status !== 'available';
    question.title = staff.status === 'available' ? '' : 'Sahana is not free to answer questions right now.';
  }
  const menu = $('#pharmacy-menu');
  menu.innerHTML = '';
  for (const product of PHARMACY_PRODUCTS) {
    const card = document.createElement('article');
    card.className = 'pharmacy-product';
    const category = document.createElement('small');
    category.textContent = product.category;
    const name = document.createElement('strong');
    name.textContent = product.name;
    const detail = document.createElement('p');
    detail.textContent = product.description;
    const remaining = getPharmacyStockRemaining(product, state.world.dayIndex, state.flags);
    const stock = document.createElement('p');
    stock.className = 'pharmacy-stock' + (remaining === 0 ? ' is-sold-out' : '');
    stock.textContent = remaining === 0 ? 'Out of stock today' : remaining + ' available today';
    const ask = document.createElement('button');
    ask.type = 'button';
    ask.className = 'pharmacy-ask-button';
    ask.textContent = 'ASK SAHANA';
    ask.disabled = staff.status !== 'available';
    ask.title = staff.status === 'available' ? '' : 'Sahana is not free to answer questions right now.';
    ask.addEventListener('click', () => askSahanaAboutProduct(product.id));
    const buy = document.createElement('button');
    buy.type = 'button';
    buy.textContent = 'ADD TO BAG · ₹' + product.price;
    buy.disabled = state.economy.wallet < product.price || remaining === 0;
    buy.addEventListener('click', () => {
      const stockPurchase = recordPharmacyPurchase(product, state.world.dayIndex, state.flags);
      if (!stockPurchase.ok) {
        toast(stockPurchase.reason === 'sold-out' ? 'Sahana has sold out of that item today.' : 'That item is unavailable.');
        renderPharmacy();
        return;
      }
      const purchase = recordExpense(state.economy, product.price, product.name + ' at Sahana Pharmacy', { itemId: product.id });
      if (!purchase.ok) {
        toast(purchase.reason === 'insufficient-funds' ? 'Not enough cash for that.' : 'That item is unavailable.');
        renderPharmacy();
        return;
      }
      state.economy = purchase.state;
      state.flags = stockPurchase.flags;
      state.history.push('Sahana Pharmacy — Bought ' + product.name + ' for ₹' + product.price + '.');
      recordJournalEntry('activity', 'Pharmacy · ' + product.name, 'Added ' + product.name + ' to your bag for ₹' + product.price + '.');
      save(true);
      renderPharmacy();
      toast(product.name + ' added to your bag.');
    });
    card.append(category, name, detail, stock, ask, buy);
    menu.append(card);
  }
}
function answerPharmacyQuestion(question: string): void {
  const staff = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, 'sahana-pharmacist', 'pharmacy');
  if (staff.status !== 'available') { toast('Sahana is not free to answer questions right now.'); return; }
  const answers: Record<string, string> = {
    'first-aid': 'Sahana points to the clearly labelled first-aid shelf. “Bandages and basic supplies are here. Check the packaging directions for anything you pick up.”',
    sunscreen: '“Compare the labelled protection level, expiry date and directions for use,” Sahana says. “If you have a skin concern or need a recommendation for a condition, a clinician can advise you better.”',
    thermometer: '“Yes, the household thermometers are on the lower shelf. The instructions are inside the box, so have a look before using it.”'
  };
  const answer = answers[question];
  if (!answer) return;
  const returnLines: Record<string, string[]> = {
    'first-aid': [
      'Sahana recognises you. “ಮತ್ತೆ ಬಂದಿದ್ದೀರಾ? The small first-aid boxes are still together on the lower shelf.”',
      '“Need the first-aid shelf again? I’ve kept the labels facing forward.”'
    ],
    sunscreen: [
      '“Still comparing sunscreens? The protection level and directions are on the back label,” Sahana says.',
      '“The sun-care shelf is beside the personal-care items. Have a look at the expiry date too.”'
    ],
    thermometer: [
      '“Looking at thermometers again? The instructions are inside each box,” Sahana says.',
      '“The household thermometers are still on the lower shelf; check the box for the operating instructions.”'
    ]
  };
  const returnLine = takePublicPlaceReturnCallback('pharmacy', 'pharmacy-' + question, returnLines[question] ?? []);
  const detail = returnLine ? returnLine + ' ' + answer : answer;
  $('#pharmacy-detail-text').textContent = detail;
  const flag = 'pharmacy-question:' + question;
  if (!state.flags.includes(flag)) {
    state.flags.push(flag);
    recordJournalEntry('people', 'A question for Sahana', detail);
  }
  if (returnLine) {
    state.history.push('Sahana Pharmacy — ' + returnLine);
    recordJournalEntry('people', 'A familiar word with Sahana', returnLine);
  }
  save(true);
}

function askSahanaAboutProduct(productId: string): void {
  const staff = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, 'sahana-pharmacist', 'pharmacy');
  if (staff.status !== 'available') { toast('Sahana is not free to answer questions right now.'); return; }
  const product = PHARMACY_PRODUCTS.find(item => item.id === productId);
  if (!product) return;
  const returnLines: Record<string, string[]> = {
    'bandage-strips': [
      'Sahana recognises the box. “Back for the bandage strips? I’ve kept the different sizes together on this shelf.”',
      '“Those little first-aid boxes are still here. The size details are printed clearly on the front.”'
    ],
    'antiseptic-wipes': [
      '“Good to check the wipes again,” Sahana says. “The intended use is printed on each packet.”',
      'Sahana turns the packets so the labels face you. “Have a look at the use instructions before picking one.”'
    ],
    'hand-sanitizer': [
      '“The pocket sanitizers are still beside the personal-care shelf,” Sahana says. “The precautions are on the back label.”',
      '“Looking for another small bottle? I’ve kept these together by the counter.”'
    ],
    sunscreen: [
      '“The sun-care shelf is where you left it,” Sahana says. “The protection details and expiry are on the label.”',
      'Sahana smiles. “Still comparing the sunscreens? Take your time with the label.”'
    ],
    'digital-thermometer': [
      '“The digital thermometers are still on the lower shelf,” Sahana says. “The instruction leaflet is inside each box.”',
      '“The thermometer boxes are together near the end of the shelf. Each model has its own instructions.”'
    ]
  };
  const returnLine = takePublicPlaceReturnCallback('pharmacy', 'pharmacy-product-' + product.id, returnLines[product.id] ?? []);
  const detail = (returnLine ? returnLine + ' ' : '') + 'Sahana says: ' + product.counterNote;
  $('#pharmacy-detail-text').textContent = detail;
  const flag = 'pharmacy-product-question:' + product.id;
  if (!state.flags.includes(flag)) {
    state.flags.push(flag);
    recordJournalEntry('people', 'A product question for Sahana', 'Asked about ' + product.name + '. ' + product.counterNote);
  }
  if (returnLine) {
    state.history.push('Sahana Pharmacy — ' + returnLine);
    recordJournalEntry('people', 'A familiar word with Sahana', returnLine);
  }
  save(true);
}

type BakeryOrderMode = 'eat-in' | 'takeaway';
type PendingBakeryOrder = { flag: string; orderKey: string; productId: string; mode: BakeryOrderMode };
function getPendingBakeryOrder(): PendingBakeryOrder | null {
  const flag = state.flags.find(value => value.startsWith('bakery-order-pending:'));
  if (!flag) return null;
  const match = flag.match(/^bakery-order-pending:([^:]+):([^:]+)(?::(eat-in|takeaway))?$/);
  return match ? { flag, orderKey: match[1], productId: match[2], mode: match[3] === 'eat-in' ? 'eat-in' : 'takeaway' } : null;
}
function renderBakery(): void {
  const staff = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, 'kavya-baker', 'bakery');
  $('#bakery-staff-status').textContent = staff.activity ? 'KAVYA · ' + staff.activity : 'KAVYA IS NOT AT THE COUNTER';
  $('#bakery-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  const presence = getBakeryCustomerPresence(currentWorldPeriod(state.world), state.world.dayIndex);
  $('#bakery-customer-presence').textContent = presence.description;
  $('#bakery-seating-note').textContent = presence.seatingAvailable
    ? 'A window table is free if you would like to eat here.'
    : 'The window tables are occupied right now; takeaway is available.';
  const talk = $('#bakery-talk-button') as HTMLButtonElement;
  talk.disabled = staff.status !== 'available';
  talk.title = staff.status === 'available' ? '' : 'Kavya is busy with the current bakery work.';
  const menu = $('#bakery-menu');
  menu.innerHTML = '';
  const pending = getPendingBakeryOrder();
  for (const product of BAKERY_PRODUCTS) {
    const card = document.createElement('article');
    card.className = 'bakery-product';
    const category = document.createElement('small');
    category.textContent = product.category;
    const name = document.createElement('strong');
    name.textContent = product.name;
    const detail = document.createElement('p');
    detail.textContent = product.description;
    const remaining = getBakeryStockRemaining(product, state.world.dayIndex, state.flags);
    const stock = document.createElement('p');
    stock.className = 'bakery-stock' + (remaining === 0 ? ' is-sold-out' : '');
    stock.textContent = remaining === null ? 'Prepared fresh to order' : remaining === 0 ? 'Sold out for today' : remaining + ' in today’s batch';
    const orderOptions = document.createElement('div');
    orderOptions.className = 'bakery-order-options';
    for (const mode of ['eat-in', 'takeaway'] as const) {
      const order = document.createElement('button');
      order.type = 'button';
      order.textContent = (mode === 'eat-in' ? 'EAT HERE' : 'TAKE AWAY') + ' · ₹' + product.price;
      order.disabled = !!pending || state.economy.wallet < product.price || remaining === 0 || (mode === 'eat-in' && !presence.seatingAvailable);
      order.addEventListener('click', () => placeBakeryOrder(product, mode));
      orderOptions.append(order);
    }
    card.append(category, name, detail, stock, orderOptions);
    menu.append(card);
  }
  $('#bakery-collect-button').hidden = !pending;
  if (pending) {
    const product = getBakeryProduct(pending.productId);
    $('#bakery-collect-button').textContent = pending.mode === 'eat-in' ? 'ENJOY AT A TABLE' : 'COLLECT TAKEAWAY';
    $('#bakery-detail-text').textContent = product
      ? pending.mode === 'eat-in'
        ? 'Your ' + product.name.toLowerCase() + ' is ready. Kavya has set it aside for you at the window table.'
        : 'Your ' + product.name.toLowerCase() + ' is ready. Kavya has packed it beside the counter.'
      : 'Your order is ready at the counter.';
  }
}
function placeBakeryOrder(product: BakeryProduct, mode: BakeryOrderMode): void {
  if (getPendingBakeryOrder()) { toast('Finish your current order first.'); return; }
  const presence = getBakeryCustomerPresence(currentWorldPeriod(state.world), state.world.dayIndex);
  if (mode === 'eat-in' && !presence.seatingAvailable) {
    toast('The window tables are full right now. Takeaway is still available.');
    renderBakery();
    return;
  }
  const stockPurchase = recordBakeryPurchase(product, state.world.dayIndex, state.flags);
  if (!stockPurchase.ok) {
    toast(stockPurchase.reason === 'sold-out' ? 'Kavya has sold out of that batch today.' : 'That item is unavailable.');
    renderBakery();
    return;
  }
  const purchase = recordExpense(state.economy, product.price, product.name + ' at Kavya’s Bakery');
  if (!purchase.ok) {
    toast(purchase.reason === 'insufficient-funds' ? 'Not enough cash for that.' : 'That item is unavailable.');
    renderBakery();
    return;
  }
  state.economy = purchase.state;
  state.flags = stockPurchase.flags;
  const orderKey = state.world.week + '-' + state.world.dayIndex + '-' + state.world.periodIndex + '-' + state.history.length;
  state.flags.push('bakery-order-pending:' + orderKey + ':' + product.id + ':' + mode);
  const service = mode === 'eat-in' ? 'to enjoy at a window table' : 'to take away';
  state.history.push('Kavya’s Bakery — Ordered ' + product.name + ' ' + service + ' for ₹' + product.price + '.');
  recordJournalEntry('activity', 'Bakery order · ' + product.name, 'You paid ₹' + product.price + ' and waited while Kavya prepared your ' + (mode === 'eat-in' ? 'table order' : 'takeaway') + '.');
  advanceWorldTimeWithinNeighbourHomeVisit();
  save(true);
  renderDailyLife();
  renderBakery();
  $('#bakery-detail-text').textContent = mode === 'eat-in'
    ? 'Kavya has your ' + product.name.toLowerCase() + ' ready. She sets it down at the window table.'
    : 'Kavya has packed your ' + product.name.toLowerCase() + '. It is ready to collect from the counter.';
  $('#bakery-collect-button').hidden = false;
}
function finishBakeryOrder(): void {
  const pending = getPendingBakeryOrder();
  if (!pending) return;
  const product = getBakeryProduct(pending.productId);
  state.flags = state.flags.filter(flag => flag !== pending.flag);
  state.flags.push('bakery-order-collected:' + pending.orderKey + ':' + pending.productId);
  const name = product?.name ?? 'your order';
  if (pending.mode === 'eat-in') {
    state.history.push('Kavya’s Bakery — Enjoyed ' + name + ' at the window table.');
    recordJournalEntry('activity', 'A snack at Kavya’s Bakery', 'You enjoyed ' + name.toLowerCase() + ' at the window table while the neighbourhood carried on outside.');
  } else {
    state.history.push('Kavya’s Bakery — Collected ' + name + ' to take away.');
    recordJournalEntry('activity', 'Collected bakery order', name + ' was packed and ready to take with you.');
  }
  save(true);
  renderBakery();
  $('#bakery-detail-text').textContent = pending.mode === 'eat-in'
    ? 'You settle at the window table and enjoy your ' + name.toLowerCase() + '. Outside, the lane carries on at its own easy pace.'
    : 'Your ' + name.toLowerCase() + ' is packed and ready to take with you. Kavya gives you a small smile as she turns back to the next tray.';
  $('#bakery-collect-button').hidden = true;
}
function talkToKavya(): void {
  const staff = getScheduledResidentAvailability(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex, 'kavya-baker', 'bakery');
  if (staff.status !== 'available') { toast('Kavya is busy with the bakery right now.'); return; }
  const visitCount = getPublicPlaceVisitCount('bakery', state.flags);
  if (visitCount >= 2) {
    const returnLine = takePublicPlaceReturnCallback('bakery', 'bakery-kavya', [
      'Kavya recognises you. “ಮತ್ತೆ ಬಂದಿಯಾ? The banana buns came out a little later today. This tray is still cooling.”',
      '“ಇವತ್ತು ಸ್ವಲ್ಪ quiet ಇದೆ,” Kavya says, reaching for a paper bag. “I’m just putting the next tray out.”'
    ]);
    const detail = returnLine ?? 'Kavya gives you a familiar smile and turns to check the fresh tray behind the counter.';
    if (returnLine) {
      state.history.push('Kavya’s Bakery — ' + returnLine);
      recordJournalEntry('people', 'A familiar word with Kavya', returnLine);
      save(true);
    }
    $('#bakery-detail-text').textContent = detail;
    return;
  }
  const flag = 'bakery-talked-to-kavya';
  if (!state.flags.includes(flag)) {
    state.flags.push(flag);
    state.history.push('Kavya’s Bakery — Asked Kavya what was fresh.');
    recordJournalEntry('people', 'A word with Kavya', 'Kavya recommends the banana bun while a fresh tray cools behind the counter.');
    save(true);
  }
  $('#bakery-detail-text').textContent = 'Kavya wipes her hands on a clean towel. “Banana buns just came out. The coconut ones are good too, if you like something a little sweeter.”';
}

function renderStoreEconomy(): void {
  $('#store-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  const entries = Object.entries(state.economy.inventory).filter(([, count]) => count > 0);
  $('#store-inventory').textContent = entries.length ? entries.map(([id, count]) => {
    const item = raviStoreItems.find(candidate => candidate.id === id) ?? PHARMACY_PRODUCTS.find(candidate => candidate.id === id) ?? MARKET_PRODUCTS.find(candidate => candidate.id === id);
    return (item?.name ?? id) + ' × ' + count;
  }).join(' · ') : 'Empty';
  renderRaviStoreStockStatus();
}

function renderRaviStoreStockStatus(): void {
  if (!selectedStoreItem) return;
  const item = raviStoreItems.find(candidate => candidate.id === selectedStoreItem);
  if (!item) return;
  const remaining = getRaviStoreStockRemaining(state.flags, state.world.dayIndex, item.id);
  const detail = $('#store-detail-text').textContent ?? '';
  const baseDetail = detail.replace(/\n\nStock today: \d+ remaining\. Restocks each morning\.$/, '');
  $('#store-detail-text').textContent = baseDetail + '\n\nStock today: ' + remaining + ' remaining. Restocks each morning.';
  const buyButton = $<HTMLButtonElement>('#store-buy-button');
  buyButton.textContent = remaining > 0 ? 'BUY FOR ₹' + item.price : 'SOLD OUT TODAY';
  buyButton.disabled = state.economy.wallet < item.price || remaining <= 0;
}

function renderInventory(): void {
  $('#inventory-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  const items = $('#inventory-items');
  items.innerHTML = '';
  const owned = Object.entries(state.economy.inventory).filter(([, count]) => count > 0);
  if (!owned.length) {
    const empty = document.createElement('p');
    empty.className = 'inventory-empty';
    empty.textContent = 'Your bag is empty. Nothing wrong with travelling light.';
    items.append(empty);
  } else {
    for (const [id, count] of owned) {
      const item = raviStoreItems.find(candidate => candidate.id === id) ?? PHARMACY_PRODUCTS.find(candidate => candidate.id === id);
      const row = document.createElement('div');
      row.className = 'inventory-item';
      const name = document.createElement('strong');
      name.textContent = item?.name ?? id;
      const quantity = document.createElement('span');
      quantity.textContent = '× ' + count;
      row.append(name, quantity);
      items.append(row);
    }
  }

  const ledger = $('#inventory-transactions');
  ledger.innerHTML = '';
  if (!state.economy.transactions.length) {
    const empty = document.createElement('p');
    empty.className = 'inventory-empty';
    empty.textContent = 'No purchases or income recorded yet.';
    ledger.append(empty);
  } else {
    for (const transaction of [...state.economy.transactions].reverse()) {
      const row = document.createElement('div');
      row.className = 'inventory-transaction';
      const description = document.createElement('span');
      description.textContent = transaction.description;
      const amount = document.createElement('strong');
      amount.textContent = (transaction.amount > 0 ? '+' : '−') + '₹' + Math.abs(transaction.amount).toLocaleString('en-IN');
      amount.className = transaction.amount > 0 ? 'is-income' : 'is-expense';
      const balance = document.createElement('small');
      balance.textContent = 'Balance after: ₹' + transaction.balanceAfter.toLocaleString('en-IN');
      row.append(description, amount, balance);
      ledger.append(row);
    }
  }
}

const slotIds = Array.from({ length: SLOT_COUNT }, (_, index) => 'slot-' + (index + 1));
function slotStorageKey(id: string): string {
  return SLOT_KEY_PREFIX + id;
}
function isValidSlotId(value: string | null): value is string {
  return !!value && slotIds.includes(value);
}

function loadUserSettings(): void {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const candidate = JSON.parse(raw) as Record<string, unknown>;
      if ([1, 1.12, 1.24].includes(Number(candidate.textScale))) textScale = Number(candidate.textScale);
      if (['slow', 'normal', 'fast', 'instant'].includes(String(candidate.textSpeed))) textSpeed = candidate.textSpeed as TextSpeed;
      skipReadText = candidate.skipReadText !== false;
    }
  } catch {
    textScale = 1;
    textSpeed = 'normal';
    skipReadText = true;
  }
  $<HTMLSelectElement>('#text-size').value = String(textScale);
  $<HTMLSelectElement>('#text-speed').value = textSpeed;
  $<HTMLInputElement>('#skip-read-text').checked = skipReadText;
}

function saveUserSettings(): void {
  if (devSandboxActive) return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ textScale, textSpeed, skipReadText }));
  } catch {
    toast('Settings could not be saved in this browser.');
  }
}

function updateDialogueControls(): void {
  const beat = story[state.beatId];
  const availableChoices = getAvailableChoices(beat.choices, state);
  $('#choices').hidden = isTyping;
  $('#next-button').hidden = isTyping ? false : availableChoices.length > 0 || !beat.next;
  $('#next-button').textContent = isTyping ? 'SKIP TEXT　↧' : 'CONTINUE　⌄';
  $('#chapter-complete').hidden = isTyping || availableChoices.length > 0 || !!beat.next;
}

function clearAutoSkipTimer(): void {
  if (autoSkipTimer !== null) window.clearTimeout(autoSkipTimer);
  autoSkipTimer = null;
}

function finishDialogueText(): void {
  if (!isTyping) return;
  if (typingTimer !== null) window.clearTimeout(typingTimer);
  typingTimer = null;
  $('#dialogue').textContent = dialogueFullText;
  isTyping = false;
  if (!state.readBeats.includes(state.beatId)) {
    state.readBeats.push(state.beatId);
    if (state.readBeats.length > 500) state.readBeats = state.readBeats.slice(-500);
    save(true);
  }
  updateDialogueControls();
}

function startDialogueText(text: string, beatId: string): void {
  if (typingTimer !== null) window.clearTimeout(typingTimer);
  typingTimer = null;
  clearAutoSkipTimer();
  isTyping = false;
  dialogueFullText = text;
  const characters = Array.from(text);
  const alreadyRead = skipReadText && state.readBeats.includes(beatId);
  if (textSpeed === 'instant' || alreadyRead || characters.length === 0) {
    $('#dialogue').textContent = text;
    if (!state.readBeats.includes(beatId)) {
      state.readBeats.push(beatId);
      if (state.readBeats.length > 500) state.readBeats = state.readBeats.slice(-500);
      save(true);
    }
    updateDialogueControls();
    if (alreadyRead) {
      const beat = story[beatId];
      if (beat.next && getAvailableChoices(beat.choices, state).length === 0) {
        autoSkipTimer = window.setTimeout(() => {
          autoSkipTimer = null;
          if (state.beatId === beatId && !$('#dialogue-wrap').hidden) advance();
        }, 90);
      }
    }
    return;
  }

  const delays: Record<TextSpeed, number> = { slow: 34, normal: 16, fast: 5, instant: 0 };
  let index = 0;
  isTyping = true;
  $('#dialogue').textContent = '';
  updateDialogueControls();
  const revealNext = () => {
    if (!isTyping) return;
    index += 1;
    $('#dialogue').textContent = characters.slice(0, index).join('');
    if (index >= characters.length) {
      finishDialogueText();
    } else {
      typingTimer = window.setTimeout(revealNext, delays[textSpeed]);
    }
  };
  typingTimer = window.setTimeout(revealNext, delays[textSpeed]);
}

function save(quiet = false): boolean {
  if (devSandboxActive) return true;
  try {
    state.version = 12;
    state.savedAt = Date.now();
    state.activeNeighbourVisit = getNeighbourHomeVisitSnapshot(activeNeighbourVisit);
    const stored = writeSaveSlot(
      localStorage,
      slotStorageKey(activeSlotId),
      ACTIVE_SLOT_KEY,
      activeSlotId,
      JSON.stringify(state)
    );
    if (!stored) {
      if (!quiet) toast('Saving is unavailable in this browser.');
      return false;
    }
    $('#active-slot-indicator').textContent = activeSlotId.toUpperCase();
    $('#settings-slot-note').textContent = 'ACTIVE SAVE · ' + activeSlotId.toUpperCase();
    $('#progress').textContent = 'AUTOSAVE ON · ' + activeSlotId.toUpperCase();
    if (!quiet) toast('Saved to ' + activeSlotId.toUpperCase() + '.');
    return true;
  } catch {
    if (!quiet) toast('Saving is unavailable in this browser.');
    return false;
  }
}

function restoreSave(raw: string): boolean {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return false;
    const candidate = parsed as Record<string, unknown>;
    if (typeof candidate.beatId !== 'string' || !story[candidate.beatId] || !Array.isArray(candidate.history)) return false;

    const validNumber = (value: unknown): number =>
      typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(10, value)) : 0;
    const relationshipFor = (key: CharacterKey): RelationshipStats => {
      const rawStats = candidate.relationships && typeof candidate.relationships === 'object'
        ? (candidate.relationships as Record<string, unknown>)[key] : undefined;
      const stats = rawStats && typeof rawStats === 'object' ? rawStats as Record<string, unknown> : {};
      return {
        familiarity: validNumber(stats.familiarity),
        trust: validNumber(stats.trust),
        chemistry: validNumber(stats.chemistry),
        affection: validNumber(stats.affection),
        respect: validNumber(stats.respect)
      };
    };
    const memoriesFor = (key: CharacterKey): string[] => {
      const rawMemories = candidate.memories && typeof candidate.memories === 'object'
        ? (candidate.memories as Record<string, unknown>)[key] : undefined;
      return Array.isArray(rawMemories)
        ? [...new Set(rawMemories.filter((item): item is string => typeof item === 'string').map(item => item.slice(0, 240)))].slice(0, 80)
        : [];
    };

    const restoredWorld = reconcileWorldCalendar(normalizeWorldState(candidate.world));
    const rawFlags = Array.isArray(candidate.flags)
      ? [...new Set(candidate.flags.filter((flag): flag is string => typeof flag === 'string').map(flag => flag.slice(0, flag.startsWith('computer-notes:v1:') || flag.startsWith('computer-files:v1:') || flag.startsWith('computer-notebooks:v1:') || flag.startsWith('computer-spreadsheets-state:') || flag.startsWith('computer-email-state:') || flag.startsWith('computer-device-handoffs:v1:') ? 50000 : flag.startsWith('home-keepsake:v1:') || flag.startsWith('phone-photo:') ? 2000 : flag.startsWith('harbour-days-state:') ? 12000 : flag.startsWith('computer-note:') ? 12000 : flag.startsWith('phone-reminder:v1:') ? 512 : flag.startsWith('phone-player-message:v1:') ? 4096 : flag.startsWith('computer-tidebound-progress:v1:') ? 1024 : flag.startsWith('private-time-state:v1:') ? 4096 : flag.startsWith('phone-call-session:v1:') || flag.startsWith('phone-player-feed-post:v1:') ? 1024 : 100)))]
      : [];
    const retainedFlags = retainLearningProgressFlags(rawFlags, retainComputerWebReadFlags(rawFlags, [...rawFlags.slice(0, 500), ...rawFlags.filter(flag => flag.startsWith('phone-reminder:v1:') || flag.startsWith('phone-player-message:v1:') || flag.startsWith('computer-notes:v1:') || flag.startsWith('computer-files:v1:') || flag.startsWith('computer-notebooks:v1:') || flag.startsWith('computer-spreadsheets-state:') || flag.startsWith('computer-email-state:') || flag.startsWith('computer-device-handoffs:v1:') || flag.startsWith('computer-note:') || flag.startsWith('harbour-days-state:') || flag.startsWith('computer-workspace-pin:') || flag.startsWith('computer-tidebound-progress:v1:') || flag.startsWith('phone-call-session:v1:') || flag.startsWith('phone-player-feed-post:v1:'))]));
    const retainedActivityFlags = retainFestivalActivityFlags(
      rawFlags,
      retainPrivateTimeState(rawFlags, retainPersonalActivityFlags(
        rawFlags,
        retainDailyActivityFlags(rawFlags, retainObjectiveFlags(rawFlags, retainedFlags, OBJECTIVES))
      ))
    );
    const restoredFlags = retainHomeKeepsakeFlags(rawFlags, retainHomePlantCareFlags(rawFlags, retainFreelanceCompletionFlags(rawFlags, retainComputerTaskFlags(rawFlags, migrateAnanyaChapterFlags(retainHomeInspectionFlags(rawFlags, retainNeighbourHomeCriticalFlags(rawFlags, retainedActivityFlags, restoredWorld.dayIndex)), relationshipFor('ananya'))), restoredWorld.dayIndex), restoredWorld.dayIndex));
    const restoredFlagsWithRaviStoreStock = retainRaviStoreStockFlags(rawFlags, restoredFlags, restoredWorld.dayIndex);
    const restoredFlagsWithTeaStallStock = retainTeaStallStockFlags(rawFlags, restoredFlagsWithRaviStoreStock, restoredWorld.dayIndex);
    const restoredFlagsWithPlayerMessages = retainPlayerPhoneMessageFlags(rawFlags, restoredFlagsWithTeaStallStock);
    const restoredFlagsWithPhoneConversations = retainAuthoredPhoneConversationFlags(rawFlags, restoredFlagsWithPlayerMessages, AUTHORED_PHONE_CONVERSATIONS);
    const restoredFlagsWithMeeraPlayerMessages = retainMeeraPlayerConversationFlags(rawFlags, restoredFlagsWithPhoneConversations);
    const restoredFlagsWithPublicPlaceVisits = retainPublicPlaceVisitFlags(rawFlags, restoredFlagsWithMeeraPlayerMessages, restoredWorld.dayIndex);
    const restoredFlagsWithOutdoorObservations = retainSocialFeedFlags(rawFlags, retainOutdoorObservationFlags(rawFlags, restoredFlagsWithPublicPlaceVisits));
    state = {
      version: 12,
      mode: candidate.mode === 'free-roam' ? 'free-roam' : 'story',
      world: restoredWorld,
      beatId: candidate.beatId,
      economy: normalizeEconomyState(candidate.economy),
      wardrobe: normalizeWardrobeState(candidate.wardrobe),
      readMessages: Array.isArray(candidate.readMessages) ? [...new Set(candidate.readMessages.filter((id): id is string => typeof id === 'string').map(id => id.slice(0, 100)))].slice(-100) : [],
      readBeats: Array.isArray(candidate.readBeats) ? [...new Set(candidate.readBeats.filter((id): id is string => typeof id === 'string' && !!story[id]).map(id => id.slice(0, 100)))].slice(-500) : [],
      savedAt: typeof candidate.savedAt === 'number' && Number.isFinite(candidate.savedAt) ? candidate.savedAt : Date.now(),
      journal: Array.isArray(candidate.journal)
        ? candidate.journal.filter((entry): entry is Record<string, unknown> => !!entry && typeof entry === 'object')
          .map((entry, index) => ({
            id: typeof entry.id === 'string' ? entry.id.slice(0, 120) : 'legacy-' + index,
            date: typeof entry.date === 'string' ? entry.date.slice(0, 80) : 'Earlier',
            period: typeof entry.period === 'string' ? entry.period.slice(0, 40) : 'STORY',
            category: ['story', 'people', 'personal', 'activity', 'festival'].includes(String(entry.category)) ? entry.category as JournalCategory : 'story',
            title: typeof entry.title === 'string' ? entry.title.slice(0, 120) : 'A remembered moment',
            body: typeof entry.body === 'string' ? entry.body.slice(0, 800) : ''
          })).slice(-300)
        : [],
      history: candidate.history.filter((line): line is string => typeof line === 'string').slice(-500).map(line => line.slice(0, 2000)),
      relationships: {
        ananya: relationshipFor('ananya'),
        meera: relationshipFor('meera'),
        devika: relationshipFor('devika'),
        'isha-shetty': relationshipFor('isha-shetty'),
        'kabir-shetty': relationshipFor('kabir-shetty'),
        'kiran-shetty': relationshipFor('kiran-shetty'),
        'deepa-shetty': relationshipFor('deepa-shetty'),
        'rohan-nayak': relationshipFor('rohan-nayak'),
        'tara-nayak': relationshipFor('tara-nayak'),
        'sandeep-nayak': relationshipFor('sandeep-nayak'),
        'kavitha-nayak': relationshipFor('kavitha-nayak'),
        lakshmi: relationshipFor('lakshmi'),
        raghav: relationshipFor('raghav'),
        nandini: relationshipFor('nandini'),
        arjun: relationshipFor('arjun'),
        ajja: relationshipFor('ajja'),
        ajji: relationshipFor('ajji')
      },
      socialMemories: normalizeSocialMemoryState(candidate.socialMemories),
      residentActivities: normalizeResidentActivityState(candidate.residentActivities),
      memories: {
        ananya: memoriesFor('ananya'),
        meera: memoriesFor('meera'),
        devika: memoriesFor('devika'),
        'isha-shetty': memoriesFor('isha-shetty'),
        'kabir-shetty': memoriesFor('kabir-shetty'),
        'kiran-shetty': memoriesFor('kiran-shetty'),
        'deepa-shetty': memoriesFor('deepa-shetty'),
        'rohan-nayak': memoriesFor('rohan-nayak'),
        'tara-nayak': memoriesFor('tara-nayak'),
        'sandeep-nayak': memoriesFor('sandeep-nayak'),
        'kavitha-nayak': memoriesFor('kavitha-nayak'),
        lakshmi: memoriesFor('lakshmi'),
        raghav: memoriesFor('raghav'),
        nandini: memoriesFor('nandini'),
        arjun: memoriesFor('arjun'),
        ajja: memoriesFor('ajja'),
        ajji: memoriesFor('ajji')
      },
      flags: restoredFlagsWithOutdoorObservations,
      neighbourHomeVisitNumbers: normalizeNeighbourHomeVisitNumbers(candidate.neighbourHomeVisitNumbers, restoredFlagsWithTeaStallStock)
    };
    state.flags = retainPhoneCallFlags(rawFlags, state.flags);
    const savedVisit = state.mode === 'free-roam' && restoredWorld.started
      ? restoreNeighbourHomeVisitSnapshot(candidate.activeNeighbourVisit, restoredWorld.dayIndex, {
          invited: state.flags.includes('home-invited:' + String((candidate.activeNeighbourVisit as Record<string, unknown> | null)?.homeId ?? '')),
          familyAccess: false
        })
      : null;
    const activeHomeLocation = savedVisit
      ? NEIGHBOUR_HOME_LOCATIONS.find(item => item.homeId === savedVisit.homeId)?.locationId
      : null;
    activeNeighbourVisit = savedVisit && activeHomeLocation === restoredWorld.locationId ? savedVisit : null;
    if (activeNeighbourVisit) {
      state.neighbourHomeVisitNumbers[activeNeighbourVisit.homeId] = Math.max(
        state.neighbourHomeVisitNumbers[activeNeighbourVisit.homeId],
        activeNeighbourVisit.visitNumber
      );
    }
    materializeDueMeeraPlayerReply(false);
    return true;
  } catch {
    return false;
  }
}

function load(): boolean {
  try {
    const storedActive = localStorage.getItem(ACTIVE_SLOT_KEY);
    if (isValidSlotId(storedActive)) activeSlotId = storedActive;
    try {
      copyForwardSaveSlots(localStorage, slotIds, SLOT_KEY_PREFIX, PREVIOUS_SLOT_KEY_PREFIXES);
    } catch {
      // Loading can still use an older namespace directly if migration writes are blocked.
    }

    const orderedSlotIds = [activeSlotId, ...slotIds.filter(id => id !== activeSlotId)];
    for (const id of orderedSlotIds) {
      const candidate = localStorage.getItem(slotStorageKey(id));
      if (candidate && restoreSave(candidate)) {
        activeSlotId = id;
        save(true);
        return true;
      }
    }

    // If copying an older slot namespace failed (for example, storage is full),
    // restore its contents directly instead of making migration a load prerequisite.
    for (const prefix of PREVIOUS_SLOT_KEY_PREFIXES) {
      for (const id of orderedSlotIds) {
        const candidate = localStorage.getItem(prefix + id);
        if (candidate && restoreSave(candidate)) {
          activeSlotId = id;
          save(true);
          return true;
        }
      }
    }

    // A malformed newer legacy key must not hide an older valid legacy save.
    for (const key of LEGACY_SAVE_KEYS) {
      const candidate = localStorage.getItem(key);
      if (candidate && restoreSave(candidate)) {
        activeSlotId = 'slot-1';
        save(true);
        return true;
      }
    }
    return false;
  } catch {
    return false;
  }
}

type SaveSlotDetails = { summary: string; updated: string; unreadable?: boolean };
function getSaveSlotDetails(id: string): SaveSlotDetails | null {
  try {
    const raw = localStorage.getItem(slotStorageKey(id));
    if (!raw) return null;
    const candidate = JSON.parse(raw) as Record<string, unknown>;
    if (typeof candidate.beatId !== 'string' || !story[candidate.beatId]) {
      return { summary: 'Save data could not be read.', updated: 'UNKNOWN DATE', unreadable: true };
    }
    let summary: string;
    if (candidate.mode === 'free-roam') {
      const world = reconcileWorldCalendar(normalizeWorldState(candidate.world));
      summary = 'WEEK ' + world.week + ' · ' + currentWorldDay(world) + ' · ' + currentWorldPeriod(world);
    } else {
      const beat = story[candidate.beatId];
      summary = (beat.day ?? 'OPENING') + ' · ' + (beat.period ?? 'STORY');
    }
    const updated = typeof candidate.savedAt === 'number' && Number.isFinite(candidate.savedAt)
      ? new Date(candidate.savedAt).toLocaleString()
      : 'LEGACY SAVE';
    return { summary, updated };
  } catch {
    return { summary: 'Save data could not be read.', updated: 'UNKNOWN DATE', unreadable: true };
  }
}

function getCurrentGameDate(): Date {
  if (state.mode === 'story') {
    let storyDay = story[state.beatId]?.day;
    if (!storyDay) {
      for (let index = state.readBeats.length - 1; index >= 0; index--) {
        const previouslyRead = story[state.readBeats[index]];
        if (previouslyRead?.day) {
          storyDay = previouslyRead.day;
          break;
        }
      }
    }
    if (storyDay) {
      const dayIndex = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'].indexOf(storyDay.toUpperCase());
      if (dayIndex >= 0) return getWorldDate({ ...state.world, dayIndex });
    }
  }
  return getWorldDate(state.world);
}

function getObjectiveDayIndex(): number {
  return Math.max(0, Math.floor((getCurrentGameDate().getTime() - WORLD_START_DATE.getTime()) / 86400000));
}

function getCalendarDayIndex(date: Date): number {
  const localDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((localDate.getTime() - WORLD_START_DATE.getTime()) / 86400000);
}

function getScheduledObjectivesForDate(date: Date) {
  const dayIndex = getCalendarDayIndex(date);
  const currentDayIndex = getObjectiveDayIndex();
  return getScheduledObjectivesForDay(OBJECTIVES, dayIndex, { flags: state.flags, dayIndex: currentDayIndex });
}

function recordJournalEntry(category: JournalCategory, title: string, body: string, sourceId?: string): void {
  if (sourceId && state.journal.some(entry => entry.id === sourceId)) return;
  const beat = state.mode === 'story' ? story[state.beatId] : null;
  const date = beat?.day
    ? 'CHAPTER ONE · ' + beat.day
    : state.mode === 'story'
      ? 'CHAPTER ONE'
      : formatWorldDate(getWorldDate(state.world));
  const period = beat?.period ?? (state.mode === 'story' ? 'STORY' : currentWorldPeriod(state.world));
  const entry: JournalEntry = {
    id: sourceId ?? Date.now() + '-' + state.journal.length,
    date,
    period,
    category,
    title: title.slice(0, 120),
    body: body.slice(0, 800)
  };
  state.journal.push(entry);
  if (state.journal.length > 300) state.journal = state.journal.slice(-300);
}

function renderJournal(): void {
  const filter = $<HTMLSelectElement>('#journal-filter').value as 'all' | JournalCategory;
  const entries = [...state.journal].reverse().filter(entry => filter === 'all' || entry.category === filter);
  const list = $('#journal-entry-list');
  list.innerHTML = '';
  $('#journal-count').textContent = entries.length + (entries.length === 1 ? ' ENTRY' : ' ENTRIES');
  if (entries.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'journal-empty';
    empty.textContent = state.journal.length === 0
      ? 'Your journal is still empty. Conversations, activities and days worth remembering will appear here.'
      : 'There are no entries in this category yet.';
    list.append(empty);
    return;
  }
  for (const entry of entries) {
    const card = document.createElement('article');
    card.className = 'journal-entry journal-' + entry.category;
    const meta = document.createElement('div');
    meta.className = 'journal-entry-meta';
    const date = document.createElement('span');
    date.textContent = entry.date + ' · ' + entry.period;
    const category = document.createElement('small');
    category.textContent = entry.category.toUpperCase();
    meta.append(date, category);
    const title = document.createElement('h3');
    title.textContent = entry.title;
    const body = document.createElement('p');
    body.textContent = entry.body;
    card.append(meta, title, body);
    list.append(card);
  }
}

function renderCalendar(): void {
  const currentDate = getCurrentGameDate();
  const monthDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + calendarMonthOffset, 1);
  $('#calendar-month-title').textContent = formatWorldMonth(monthDate);
  $('#calendar-current-date').textContent = 'TODAY · ' + formatWorldDate(currentDate);
  const grid = $('#calendar-grid');
  grid.innerHTML = '';
  const firstWeekday = (monthDate.getDay() + 6) % 7;
  const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
  for (let blank = 0; blank < firstWeekday; blank++) {
    const spacer = document.createElement('span');
    spacer.className = 'calendar-blank';
    grid.append(spacer);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(monthDate.getFullYear(), monthDate.getMonth(), day);
    const festivals = getFestivalsForDate(date);
    const plans = getScheduledObjectivesForDate(date);
    const weather = getWeatherForDate(date);
    const isToday = date.toDateString() === currentDate.toDateString();
    const isSelected = !!selectedCalendarDate && date.toDateString() === selectedCalendarDate.toDateString();
    const eventNames = [...festivals.map(event => event.name), ...plans.map(plan => plan.title)];
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'calendar-day' + (isToday ? ' is-today' : '') + (isSelected ? ' is-selected' : '') + (eventNames.length ? ' has-event' : '');
    cell.dataset.weather = weather.condition;
    cell.textContent = String(day);
    cell.title = weather.label + (eventNames.length ? ' · ' + eventNames.join(', ') : '');
    cell.addEventListener('click', () => {
      selectedCalendarDate = date;
      renderCalendar();
    });
    grid.append(cell);
  }

  const selected = selectedCalendarDate ?? currentDate;
  const weather = getWeatherForDate(selected);
  const festivals = getFestivalsForDate(selected);
  const plans = getScheduledObjectivesForDate(selected);
  const detail = $('#calendar-day-detail');
  detail.innerHTML = '';
  const dateTitle = document.createElement('h3');
  dateTitle.textContent = formatWorldDate(selected);
  const weatherLine = document.createElement('p');
  weatherLine.className = 'calendar-weather-line';
  weatherLine.textContent = weather.icon + '  ' + weather.label + ' · ' + weather.temperature + '°C';
  const weatherDescription = document.createElement('p');
  weatherDescription.textContent = weather.description;
  detail.append(dateTitle, weatherLine, weatherDescription);
  if (festivals.length) {
    for (const festival of festivals) {
      const event = document.createElement('article');
      event.className = 'calendar-festival-detail';
      const name = document.createElement('strong');
      name.textContent = festival.name;
      const description = document.createElement('p');
      description.textContent = festival.description;
      event.append(name, description);
      detail.append(event);
    }
  }
  if (plans.length) {
    for (const plan of plans) {
      const event = document.createElement('article');
      event.className = 'calendar-festival-detail calendar-plan-detail';
      const name = document.createElement('strong');
      name.textContent = 'YOUR PLAN · ' + plan.title;
      const description = document.createElement('p');
      description.textContent = plan.description;
      const timing = document.createElement('small');
      timing.textContent = plan.timing ?? 'Scheduled activity';
      event.append(name, description, timing);
      detail.append(event);
    }
  }
  if (!festivals.length && !plans.length) {
    const noEvent = document.createElement('small');
    noEvent.textContent = 'No festival or accepted plan is scheduled for this date.';
    detail.append(noEvent);
  }

  const upcoming = $('#calendar-upcoming');
  upcoming.innerHTML = '';
  const upcomingTitle = document.createElement('span');
  upcomingTitle.className = 'map-eyebrow';
  upcomingTitle.textContent = 'UPCOMING IN TOWN';
  upcoming.append(upcomingTitle);
  for (const item of getUpcomingFestivals(currentDate, 4)) {
    const row = document.createElement('div');
    row.className = 'calendar-upcoming-row';
    const name = document.createElement('strong');
    name.textContent = item.festival.name;
    const dateLabel = document.createElement('small');
    dateLabel.textContent = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(item.date);
    row.append(name, dateLabel);
    upcoming.append(row);
  }
  const upcomingPlans = OBJECTIVES
    .filter(definition => definition.scheduledDayIndex !== undefined && definition.scheduledDayIndex >= getObjectiveDayIndex())
    .filter(definition => getObjectiveStatus(definition, { flags: state.flags, dayIndex: getObjectiveDayIndex() }) === 'active')
    .sort((a, b) => (a.scheduledDayIndex ?? 0) - (b.scheduledDayIndex ?? 0));
  if (upcomingPlans.length) {
    const plansTitle = document.createElement('span');
    plansTitle.className = 'map-eyebrow';
    plansTitle.textContent = 'YOUR PLANS';
    upcoming.append(plansTitle);
    for (const plan of upcomingPlans) {
      const row = document.createElement('div');
      row.className = 'calendar-upcoming-row';
      const name = document.createElement('strong');
      name.textContent = plan.title;
      const planDate = new Date(WORLD_START_DATE.getFullYear(), WORLD_START_DATE.getMonth(), WORLD_START_DATE.getDate() + (plan.scheduledDayIndex ?? 0));
      const dateLabel = document.createElement('small');
      dateLabel.textContent = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(planDate);
      row.append(name, dateLabel);
      upcoming.append(row);
    }
  }
}

function openCalendar(): void {
  calendarMonthOffset = 0;
  selectedCalendarDate = getCurrentGameDate();
  renderCalendar();
  $('#calendar-modal').hidden = false;
}

function openJournal(): void {
  renderJournal();
  $('#journal-modal').hidden = false;
}

function renderSaveSlots(): void {
  const list = $('#save-slot-list');
  list.innerHTML = '';
  $('#save-slots-active').textContent = 'ACTIVE SLOT · ' + activeSlotId.toUpperCase();
  for (const id of slotIds) {
    const details = getSaveSlotDetails(id);
    const current = id === activeSlotId;
    const card = document.createElement('article');
    card.className = 'save-slot-card' + (current ? ' is-active' : '');
    const heading = document.createElement('div');
    heading.className = 'save-slot-heading';
    const name = document.createElement('strong');
    name.textContent = id.toUpperCase();
    const status = document.createElement('small');
    status.textContent = current ? 'ACTIVE' : details?.unreadable ? 'UNAVAILABLE' : details ? 'SAVED' : 'EMPTY';
    heading.append(name, status);
    const summary = document.createElement('p');
    summary.textContent = details ? details.summary : 'No story saved in this slot.';
    const updated = document.createElement('span');
    updated.textContent = details ? details.updated : 'READY FOR A NEW STORY';
    card.append(heading, summary, updated);
    const actions = document.createElement('div');
    actions.className = 'save-slot-actions';

    if (saveSlotMode === 'load') {
      if (details) {
        const loadButton = document.createElement('button');
        loadButton.type = 'button';
        loadButton.textContent = 'LOAD THIS SAVE';
        loadButton.addEventListener('click', () => loadSlot(id));
        actions.append(loadButton);
      }
    } else if (saveSlotMode === 'save') {
      const saveButton = document.createElement('button');
      saveButton.type = 'button';
      saveButton.textContent = current ? 'SAVE NOW' : pendingOverwriteSlot === id ? 'CONFIRM SAVE HERE' : details ? 'OVERWRITE WITH CURRENT SAVE' : 'SAVE CURRENT HERE';
      saveButton.addEventListener('click', () => {
        if (details && !current && pendingOverwriteSlot !== id) {
          pendingOverwriteSlot = id;
          renderSaveSlots();
          return;
        }
        saveToSlot(id);
      });
      actions.append(saveButton);
      if (details && !current) {
        const loadButton = document.createElement('button');
        loadButton.type = 'button';
        loadButton.className = 'save-slot-secondary';
        loadButton.textContent = 'LOAD';
        loadButton.addEventListener('click', () => loadSlot(id));
        actions.append(loadButton);
      }
    } else {
      const newButton = document.createElement('button');
      newButton.type = 'button';
      newButton.textContent = details
        ? pendingOverwriteSlot === id ? 'CONFIRM OVERWRITE' : 'OVERWRITE WITH NEW GAME'
        : 'START NEW GAME HERE';
      newButton.addEventListener('click', () => {
        if (details && pendingOverwriteSlot !== id) {
          pendingOverwriteSlot = id;
          renderSaveSlots();
          return;
        }
        startNewGameInSlot(id);
      });
      actions.append(newButton);
    }
    card.append(actions);
    list.append(card);
  }
}

function openSaveSlots(mode: SaveSlotMode): void {
  saveSlotMode = mode;
  pendingOverwriteSlot = null;
  $('#save-slots-title').textContent = mode === 'new' ? 'Start a new story' : mode === 'save' ? 'Manage save slots' : 'Choose a story';
  $('#save-slots-note').textContent = mode === 'new'
    ? 'Choose an empty slot. Replacing an existing story requires a second confirmation.'
    : mode === 'save'
      ? 'Save your current progress to another slot, or load a different story.'
      : 'Select a saved story to continue. Your other slots will remain untouched.';
  renderSaveSlots();
  $('#save-slots-modal').hidden = false;
}

function saveToSlot(id: string): void {
  const previousSlotId = activeSlotId;
  activeSlotId = id;
  if (!save(true)) {
    activeSlotId = previousSlotId;
    toast('Could not save there. Your previous active slot is unchanged.');
    return;
  }
  marketBasket = {};
  $('#save-slots-modal').hidden = true;
  toast('Current story saved to ' + id.toUpperCase() + '.');
}

function loadSlot(id: string): void {
  let raw: string | null;
  try {
    raw = localStorage.getItem(slotStorageKey(id));
  } catch {
    toast('That save slot could not be read in this browser.');
    return;
  }
  if (!raw || !restoreSave(raw)) {
    toast('That save slot could not be loaded.');
    return;
  }
  activeSlotId = id;
  marketBasket = {};
  const refreshed = save(true);
  $('#save-slots-modal').hidden = true;
  begin(true);
  toast(refreshed
    ? 'Loaded ' + id.toUpperCase() + '.'
    : 'Loaded ' + id.toUpperCase() + ', but autosaving is unavailable in this browser.');
}

function startNewGameInSlot(id: string): void {
  activeSlotId = id;
  activeNeighbourVisit = endNeighbourHomeVisit(activeNeighbourVisit);
  neighbourHomeActionFeedback = null;
  selectedHomeHotspot = null;
  marketBasket = {};
  $('#home-exploration-modal').hidden = true;
  state = freshState();
  const stored = save(true);
  $('#save-slots-modal').hidden = true;
  begin(true);
  toast(stored
    ? 'New story started in ' + id.toUpperCase() + '.'
    : 'New story started, but it could not be saved in this browser.');
}

function relationshipLabel(key: CharacterKey): string {
  if (key === 'lakshmi' || key === 'raghav' || key === 'nandini' || key === 'arjun') return 'Immediate family';
  const stats = state.relationships[key];
  if (stats.familiarity >= 5) return 'Growing familiar';
  if (stats.familiarity >= 2) return 'Recognise each other';
  if (stats.familiarity >= 1) return 'First introductions';
  return 'Not met yet';
}
function renderPeople(): void {
  const content = $('#people-content');
  content.innerHTML = '';
  for (const person of peopleDirectory) {
    const card = document.createElement('section');
    card.className = 'person-entry';
    const heading = document.createElement('div');
    heading.className = 'person-heading';
    const identity = document.createElement('div');
    identity.className = 'person-identity';
    const portraitPath = person.key in portraitAssets ? portraitAssets[person.key as PortraitCharacterKey] : undefined;
    if (portraitPath) {
      const portrait = document.createElement('img');
      portrait.className = 'person-portrait';
      portrait.src = portraitPath;
      portrait.alt = person.name + ' portrait';
      identity.append(portrait);
    } else {
      const initial = document.createElement('span');
      initial.className = 'person-portrait person-portrait-initial';
      initial.textContent = person.name.charAt(0);
      initial.setAttribute('aria-label', person.name + ' portrait not yet added');
      identity.append(initial);
    }
    const name = document.createElement('strong');
    name.textContent = person.name;
    identity.append(name);
    const status = document.createElement('span');
    status.textContent = relationshipLabel(person.key);
    heading.append(identity, status);
    const role = document.createElement('p');
    role.className = 'small-note';
    role.textContent = person.role;
    card.append(heading, role);
    const memories = state.memories[person.key];
    if (memories.length) {
      const list = document.createElement('ul');
      list.className = 'memory-list';
      for (const memory of memories) {
        const item = document.createElement('li');
        item.textContent = memory;
        list.append(item);
      }
      card.append(list);
    } else {
      const empty = document.createElement('p');
      empty.className = 'memory-empty';
      empty.textContent = 'No shared moments recorded yet.';
      card.append(empty);
    }
    content.append(card);
  }
}

function interactionFlag(id: string): string {
  return 'inspected:' + state.beatId + ':' + id;
}
function openInspection(interaction: SceneInteraction, trigger: HTMLButtonElement): void {
  lastInspectionTrigger = trigger;
  trigger.classList.add('is-pressed');
  const flag = interactionFlag(interaction.id);
  if (!state.flags.includes(flag)) {
    state.flags.push(flag);
    state.history.push('Looked closer — ' + interaction.title + ': ' + interaction.detail);
    recordJournalEntry('activity', interaction.title, interaction.detail);
    save(true);
  }
  const reveal = () => {
    trigger.disabled = false;
    $('#inspection-title').textContent = interaction.title;
    $('#inspection-detail').textContent = interaction.detail;
    $('#interaction-modal').hidden = false;
    window.requestAnimationFrame(() => $('#interaction-modal button[data-close]').focus());
  };
  trigger.disabled = true;
  window.setTimeout(reveal, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 130);
}
function restoreInspectionTarget(): void {
  if (!lastInspectionTrigger) return;
  lastInspectionTrigger.classList.remove('is-pressed');
  lastInspectionTrigger.focus();
}
function renderSceneInteractions(): void {
  const interactions = sceneInteractions[state.beatId] ?? [];
  const layer = $('#scene-hotspots');
  layer.hidden = interactions.length === 0;
  layer.innerHTML = '';
  for (const interaction of interactions) {
    const target = document.createElement('button');
    target.type = 'button';
    target.className = 'scene-object-target';
    target.style.left = interaction.x + '%';
    target.style.top = interaction.y + '%';
    target.setAttribute('aria-label', 'Inspect ' + interaction.title);
    target.addEventListener('click', () => openInspection(interaction, target));
    layer.append(target);
  }
}

function currentLocationId(): string {
  if (state.mode === 'free-roam') return state.world.locationId;
  const beat = story[state.beatId];
  // Explicit scene location wins when one visual background represents multiple places.
  if (beat.locationId) return beat.locationId;
  return townLocations.find(location => location.backgrounds.includes(beat.background))?.id ?? 'home';
}
function neighbourHomeAtLocation(locationId: string) {
  return NEIGHBOUR_HOME_LOCATIONS.find(item => item.locationId === locationId);
}

function availableNeighbourHomeResidents(home: NonNullable<ReturnType<typeof neighbourHomeAtLocation>>): VisiblePerson[] {
  if (state.mode !== 'free-roam' || (home.requiresFlag && !state.flags.includes(home.requiresFlag))) return [];
  return peopleAt(currentWorldDay(state.world), currentWorldPeriod(state.world), home.locationId, state.flags, state.world.dayIndex)
    .filter(person => home.residentIds.includes(person.id) && person.status === 'around');
}

function canVisitNeighbourHome(home: NonNullable<ReturnType<typeof neighbourHomeAtLocation>>): boolean {
  return availableNeighbourHomeResidents(home).length > 0;
}

function enterNeighbourHome(home: NonNullable<ReturnType<typeof neighbourHomeAtLocation>>): void {
  const residents = availableNeighbourHomeResidents(home);
  if (!residents.length) {
    toast('Nobody is free to receive visitors at this time.');
    return;
  }
  const visitNumber = getNextNeighbourHomeVisitNumber(state.flags, home.homeId, state.neighbourHomeVisitNumbers[home.homeId]);
  if (visitNumber === null) {
    toast('This household’s visit history has reached its safe limit.');
    return;
  }
  const invited = state.flags.includes('home-invited:' + home.homeId);
  const result = beginNeighbourHomeVisit(home.homeId, state.world.dayIndex, { invited, familyAccess: false }, visitNumber - 1);
  if (!result.ok) {
    toast(result.reason === 'room-locked' ? 'The household is not receiving visitors inside just now.' : 'That home is not available for a visit.');
    return;
  }
  activeNeighbourVisit = result.state;
  state.neighbourHomeVisitNumbers[home.homeId] = result.state.visitNumber;
  neighbourHomeActionFeedback = null;
  state.flags.push('neighbour-home-visit:' + home.homeId + ':' + result.state.visitNumber);
  state.world = travelToPlace(state.world, home.locationId);
  if (!state.flags.includes('visited-neighbour-home:' + home.homeId)) {
    state.flags.push('visited-neighbour-home:' + home.homeId);
    const definition = getNeighbourHome(home.homeId);
    recordJournalEntry('people', 'A first visit to ' + (definition?.displayName ?? 'a neighbour’s home'), 'You stopped by while ' + residents[0].name + ' was home and free to receive a visitor.');
  }
  save(true);
  $('#town-map-modal').hidden = true;
  renderDailyLife();
  renderHomeExploration();
  $('#home-exploration-modal').hidden = false;
}

function leaveNeighbourHomeVisit(): void {
  if (!activeNeighbourVisit) return;
  activeNeighbourVisit = endNeighbourHomeVisit(activeNeighbourVisit);
  neighbourHomeActionFeedback = null;
  state.world = travelToPlace(state.world, 'lane');
  $('#home-exploration-modal').hidden = true;
  save(true);
  if (state.mode === 'free-roam') renderDailyLife();
}

function renderTownMap(): void {
  const current = currentLocationId();
  const beat = story[state.beatId];
  const presence = state.mode === 'free-roam'
    ? allScheduledPeople(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex).map(person => ({
        name: person.name, locationId: person.locationId, status: person.status
      }))
    : getTownPresence(beat.day ?? '', beat.period ?? '', state.beatId, beat.speaker, state.flags);
  const selected = townLocations.find(location => location.id === selectedMapLocation) ?? townLocations[0];
  const selectedHome = neighbourHomeAtLocation(selected.id);
  const pins = $('#town-map-pins');
  const directory = $('#map-directory');
  pins.innerHTML = '';
  directory.innerHTML = '';
  for (const location of townLocations) {
    const isCurrent = location.id === current;
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'map-pin' + (location.id === selected.id ? ' is-selected' : '') + (isCurrent ? ' is-current' : '');
    pin.style.left = location.x + '%';
    pin.style.top = location.y + '%';
    pin.textContent = String(townLocations.indexOf(location) + 1);
    const peopleHere = presence.filter(person => person.locationId === location.id);
    if (peopleHere.length) pin.classList.add('has-neighbour');
    const presenceLabel = peopleHere.map(person => person.name + ', ' + (person.status === 'with-you' ? 'with you' : person.status === 'busy' ? 'busy' : 'around')).join('; ');
    pin.setAttribute('aria-label', location.name + (isCurrent ? ', current location' : '') + (presenceLabel ? ', ' + presenceLabel : ''));
    pin.addEventListener('click', () => { selectedMapLocation = location.id; renderTownMap(); });
    pins.append(pin);
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'map-directory-item' + (location.id === selected.id ? ' is-selected' : '') + (isCurrent ? ' is-current' : '');
    const name = document.createElement('strong'); name.textContent = location.name;
    const type = document.createElement('span'); type.textContent = location.type;
    const status = document.createElement('small');
    const statusPresenceLabel = peopleHere.length
      ? peopleHere.map(person => person.name.split(' ')[0].toUpperCase() + ' · ' + (person.status === 'with-you' ? 'WITH YOU' : person.status === 'busy' ? 'BUSY' : 'AROUND')).join(' / ')
      : isCurrent ? 'YOU ARE HERE' : 'FIRST-WEEK LOCATION';
    const openNow = state.mode === 'free-roam' ? isPublicPlaceOpen(location.id, currentWorldPeriod(state.world)) : null;
    const crowd = state.mode === 'free-roam' ? getPublicPlaceCrowdSummary(location.id, presence) : null;
    status.textContent = statusPresenceLabel + (crowd ? ' · ' + crowd.label : '') + (openNow === null ? '' : ' · ' + (openNow ? 'OPEN NOW' : 'CLOSED NOW'));
    item.append(name, type, status);
    item.addEventListener('click', () => { selectedMapLocation = location.id; renderTownMap(); });
    directory.append(item);
  }
  $('#map-location-name').textContent = selected.name;
  $('#map-location-type').textContent = selected.type;
  $('#map-location-description').textContent = getTownLocationDescription(selected.id, state.flags);
  const selectedPeople = presence.filter(person => person.locationId === selected.id);
  const selectedPresence = selectedPeople.map(person => person.name.split(' ')[0].toUpperCase() + ' · ' + (person.status === 'with-you' ? 'WITH YOU' : person.status === 'busy' ? 'BUSY' : 'AROUND'));
  const selectedOpenNow = state.mode === 'free-roam' ? isPublicPlaceOpen(selected.id, currentWorldPeriod(state.world)) : null;
  $('#map-current-note').textContent = (selectedPresence.length
    ? selectedPresence.join(' / ') + (selected.id === current ? ' · YOU ARE HERE' : '')
    : selected.id === current ? 'YOU ARE HERE' : 'A PLACE IN YOUR TOWN')
    + (selectedOpenNow === null ? '' : ' · ' + (selectedOpenNow ? 'OPEN NOW' : 'CLOSED NOW'));
  $('#map-current-note').classList.toggle('is-away', selected.id !== current);
  const visitButton = $<HTMLButtonElement>('#visit-location-button');
  const closedNow = selectedOpenNow === false;
  const canVisitStore = state.flags.includes('visited-provision') || state.beatId === 'tuesday-shop' || state.history.some(line => line.startsWith('Shopkeeper:'));
  const canVisitTeaStall = state.flags.includes('visited-tea-stall');
  const canVisitBakery = state.flags.includes('visited-bakery');
  const canVisitPharmacy = state.flags.includes('visited-pharmacy');
  const canVisitMarket = state.flags.includes('visited-market');
  const canVisitCafe = state.flags.includes('visited-cafe');
  const canVisitClothingStore = state.flags.includes('visited-clothing-store');
  const canVisitBoutique = state.flags.includes('visited-boutique');
  const canVisitBarberShop = state.flags.includes('visited-barber-shop');
  const canVisitBoathouse = state.flags.includes('visited-boathouse');
  const canVisitMall = state.flags.includes('visited-mall');
  const canVisitOpenArea = selected.access === 'open-area' && state.mode === 'free-roam';
  visitButton.hidden = selected.id !== 'provision' && !(selected.id === 'tea' && canVisitTeaStall) && !(selected.id === 'bakery' && canVisitBakery) && !(selected.id === 'pharmacy' && canVisitPharmacy) && !(selected.id === 'market' && canVisitMarket) && !(selected.id === 'cafe' && canVisitCafe) && !(selected.id === 'clothing-store' && canVisitClothingStore) && !(selected.id === 'boutique' && canVisitBoutique) && !(selected.id === 'barber-shop' && canVisitBarberShop) && !(selected.id === 'boathouse' && canVisitBoathouse) && !(selected.id === 'mall' && canVisitMall) && !canVisitOpenArea && !selectedHome;
  if (selectedHome) {
    const available = canVisitNeighbourHome(selectedHome);
    visitButton.disabled = !available;
    visitButton.textContent = available ? 'VISIT ' + getNeighbourHome(selectedHome.homeId)!.displayName.toUpperCase() + '  →' : 'NO ONE IS FREE TO RECEIVE VISITORS';
  } else if (selected.access === 'open-area') {
    const alreadyThere = selected.id === current;
    visitButton.disabled = alreadyThere;
    visitButton.textContent = alreadyThere ? 'YOU ARE HERE' : 'GO TO ' + selected.name.toUpperCase() + '  →';
  } else if (selected.id === 'tea') {
    visitButton.disabled = !canVisitTeaStall || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : 'ENTER THE TEA STALL  →';
  } else if (selected.id === 'bakery') {
    visitButton.disabled = !canVisitBakery || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : 'ENTER KAVYA’S BAKERY  →';
  } else if (selected.id === 'pharmacy') {
    visitButton.disabled = !canVisitPharmacy || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : 'ENTER SAHANA PHARMACY  →';
  } else if (selected.id === 'market') {
    visitButton.disabled = !canVisitMarket || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : 'BROWSE THE MARKET STALLS  →';
  } else if (selected.id === 'cafe') {
    visitButton.disabled = !canVisitCafe || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : 'ENTER THE CORNER CAFÉ  →';
  } else if (selected.id === 'clothing-store') {
    visitButton.disabled = !canVisitClothingStore || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : 'ENTER MITRA GARMENTS  →';
  } else if (selected.id === 'boutique') {
    visitButton.disabled = !canVisitBoutique || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : 'ENTER THE PREMIUM BOUTIQUE  →';
  } else if (selected.id === 'barber-shop') {
    visitButton.disabled = !canVisitBarberShop || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : 'ENTER THE CORNER BARBER  →';
  } else if (selected.id === 'boathouse') {
    visitButton.disabled = !canVisitBoathouse || closedNow;
    visitButton.textContent = closedNow ? 'BOATHOUSE CLOSED · COME BACK LATER' : 'VISIT LAKESIDE BOATHOUSE  →';
  } else if (selected.id === 'mall') {
    visitButton.disabled = !canVisitMall || closedNow;
    visitButton.textContent = closedNow ? 'GREENWAY MALL IS CLOSED · COME BACK LATER' : 'ENTER GREENWAY MALL  →';
  } else {
    visitButton.disabled = !canVisitStore || closedNow;
    visitButton.textContent = closedNow ? 'CLOSED RIGHT NOW · COME BACK LATER' : canVisitStore ? 'ENTER RAVI STORES  →' : 'VISIT AFTER YOUR FIRST INTRODUCTION';
  }
}
function renderTownLife(): void {
  const beat = story[state.beatId];
  const container = $('#town-life-presence');
  container.innerHTML = '';
  const presence = state.mode === 'free-roam'
    ? allScheduledPeople(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex).map(person => ({
        ...person, location: townLocations.find(place => place.id === person.locationId)?.name ?? person.locationId
      }))
    : getTownPresence(beat.day ?? '', beat.period ?? '', state.beatId, beat.speaker, state.flags);
  if (!presence.length) {
    const empty = document.createElement('div');
    empty.className = 'town-life-empty';
    const heading = document.createElement('strong');
    heading.textContent = 'A quieter moment';
    const detail = document.createElement('p');
    detail.textContent = state.mode === 'free-roam'
      ? 'Nobody you know is scheduled to be here at this time. Everyone else is carrying on with their day.'
      : 'No neighbour appearance is scheduled in this story scene. Everyone else is carrying on with their day.';
    empty.append(heading, detail);
    container.append(empty);
    return;
  }
  for (const person of presence) {
    const card = document.createElement('article');
    card.className = 'town-life-person';
    const top = document.createElement('div');
    top.className = 'town-life-person-top';
    const name = document.createElement('strong');
    name.textContent = person.name;
    const status = document.createElement('span');
    status.className = 'town-life-status ' + person.status;
    status.textContent = person.status === 'with-you' ? 'WITH YOU' : person.status === 'busy' ? 'BUSY ELSEWHERE' : 'AROUND';
    top.append(name, status);
    const role = document.createElement('span');
    role.className = 'town-life-role';
    role.textContent = person.role;
    const activity = document.createElement('p');
    activity.textContent = person.activity;
    const location = document.createElement('small');
    location.textContent = person.location;
    card.append(top, role, activity, location);
    container.append(card);
  }
}
function recordAmbientSocialMemoriesForCurrentWindow(persist = true): void {
  if (state.mode !== 'free-roam') return;
  const day = currentWorldDay(state.world);
  const period = currentWorldPeriod(state.world);
  let changed = false;
  const previousActivitySnapshot = JSON.stringify(state.residentActivities.records);
  const nextResidentActivities = recordResidentActivityWindow(
    state.residentActivities,
    day,
    period,
    state.flags,
    state.world.dayIndex
  );
  const activityChanged = JSON.stringify(nextResidentActivities.records) !== previousActivitySnapshot;
  state.residentActivities = nextResidentActivities;
  changed = activityChanged || changed;
  const events = resolveAmbientSocialConversationsForWindow(day, period, state.flags, state.world.dayIndex, state.socialMemories);
  for (const event of events) {
    changed = rememberSocialConversation(state.socialMemories, {
      id: event.id,
      groupId: event.groupId,
      dayIndex: event.dayIndex,
      period: event.period,
      locationId: event.locationId,
      participantIds: [...event.participantIds],
      topicId: event.topicId,
      visibility: 'participants',
      knownBy: [...event.participantIds]
    }) || changed;
  }
  if (changed && persist) save(true);
}

function renderDailyLife(): void {
  const day = currentWorldDay(state.world);
  const period = currentWorldPeriod(state.world);
  const currentDate = getWorldDate(state.world);
  const weather = getWeatherForDate(currentDate);
  $('#daily-date').textContent = 'WEEK ' + state.world.week + ' · ' + formatWorldDate(currentDate).toUpperCase();
  $('#daily-time').textContent = period;
  $('#daily-weather-card').dataset.condition = weather.condition;
  $('#daily-weather-icon').textContent = weather.icon;
  $('#daily-weather-label').textContent = weather.label.toUpperCase() + ' · ' + weather.temperature + '°C';
  $('#daily-weather-detail').textContent = weather.description;
  recordAmbientSocialMemoriesForCurrentWindow();
  if (
    state.mode === 'free-roam' &&
    (state.world.dayIndex > 16 || (state.world.dayIndex === 16 && state.world.periodIndex > 2)) &&
    !state.flags.includes('c2-20-complete') &&
    !state.flags.includes('c2-20-missed')
  ) {
    state.flags.push('c2-20-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    (state.world.dayIndex > 10 || (state.world.dayIndex === 10 && state.world.periodIndex > 2)) &&
    !state.flags.includes('c2-43-complete') &&
    !state.flags.includes('c2-43-missed')
  ) {
    state.flags.push('c2-43-missed');
    if (!state.flags.includes('c2-devika-agreement-complete')) state.flags.push('c2-devika-agreement-complete');
    if (!state.flags.includes('c2-devika-exception-complete')) state.flags.push('c2-devika-exception-complete');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    (state.world.dayIndex > 18 || (state.world.dayIndex === 18 && state.world.periodIndex > 0)) &&
    !state.flags.includes('c2-47-complete') &&
    !state.flags.includes('c2-47-missed')
  ) {
    state.flags.push('c2-47-missed');
    if (!state.flags.includes('meera-arc-2-complete')) state.flags.push('meera-arc-2-complete');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    (state.world.dayIndex > 12 || (state.world.dayIndex === 12 && state.world.periodIndex > 2)) &&
    !state.flags.includes('c2-58-complete') &&
    !state.flags.includes('c2-58-missed')
  ) {
    state.flags.push('c2-58-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    (state.world.dayIndex > 17 || (state.world.dayIndex === 17 && state.world.periodIndex > 2)) &&
    !state.flags.includes('c2-26-complete') &&
    !state.flags.includes('c2-26-missed')
  ) {
    state.flags.push('c2-26-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    (state.world.dayIndex > 12 || (state.world.dayIndex === 12 && state.world.periodIndex > 0)) &&
    !state.flags.includes('c2-60-complete') &&
    !state.flags.includes('c2-60-missed')
  ) {
    state.flags.push('c2-60-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    (state.world.dayIndex > 20 || (state.world.dayIndex === 20 && state.world.periodIndex > 1)) &&
    !state.flags.includes('c2-28-complete') &&
    !state.flags.includes('c2-28-missed')
  ) {
    state.flags.push('c2-28-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex === 20 &&
    !state.flags.includes('c2-66-complete') &&
    !state.flags.includes('c2-66-missed') &&
    (
      (state.flags.includes('c2-28-complete') && state.world.periodIndex > 1) ||
      (state.flags.includes('c2-28-missed') && state.world.periodIndex > 2)
    )
  ) {
    state.flags.push('c2-66-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex === 20 &&
    state.world.periodIndex > 2 &&
    (state.flags.includes('c2-66-complete') || state.flags.includes('c2-66-missed')) &&
    !state.flags.includes('c2-32-complete') &&
    !state.flags.includes('c2-32-missed')
  ) {
    state.flags.push('c2-32-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex === 20 &&
    state.world.periodIndex > 2 &&
    (state.flags.includes('c2-32-complete') || state.flags.includes('c2-32-missed')) &&
    !state.flags.includes('c2-71-complete') &&
    !state.flags.includes('c2-71-missed')
  ) {
    state.flags.push('c2-71-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex > 16 &&
    !state.flags.includes('c2-64-complete') &&
    !state.flags.includes('c2-64-missed')
  ) {
    state.flags.push('c2-64-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 17 &&
    (state.world.dayIndex > 17 || state.world.periodIndex > 1) &&
    state.flags.includes('met-isha') &&
    state.flags.includes('isha-arc-3-complete') &&
    !state.flags.includes('c2-68-complete') &&
    !state.flags.includes('c2-68-missed')
  ) {
    state.flags.push('c2-68-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 17 &&
    (state.world.dayIndex > 17 || state.world.periodIndex > 2) &&
    !state.flags.includes('c2-72-complete') &&
    !state.flags.includes('c2-72-missed')
  ) {
    state.flags.push('c2-72-missed');
    const activeCall = getPhoneCallSession(state.flags);
    if (activeCall?.direction === 'incoming' && activeCall.sourceEventId === 'c2-72-call-from-appa') {
      state.flags = endPhoneCall(state.flags);
    }
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 19 &&
    (state.world.dayIndex > 19 || state.world.periodIndex > 0) &&
    !state.flags.includes('c2-70-complete') &&
    !state.flags.includes('c2-70-missed')
  ) {
    state.flags.push('c2-70-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 19 &&
    (state.world.dayIndex > 19 || state.world.periodIndex > 2) &&
    !state.flags.includes('c2-73-complete') &&
    !state.flags.includes('c2-73-missed')
  ) {
    state.flags.push('c2-73-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 15 &&
    (state.world.dayIndex > 15 || state.world.periodIndex > 0) &&
    !state.flags.includes('c2-74-complete') &&
    !state.flags.includes('c2-74-missed')
  ) {
    state.flags.push('c2-74-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 16 &&
    (state.world.dayIndex > 16 || state.world.periodIndex > 1) &&
    !state.flags.includes('c2-69-complete') &&
    !state.flags.includes('c2-69-missed')
  ) {
    state.flags.push('c2-69-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 14 &&
    (state.world.dayIndex > 14 || state.world.periodIndex > 0) &&
    !state.flags.includes('c2-75-complete') &&
    !state.flags.includes('c2-75-missed')
  ) {
    state.flags.push('c2-75-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 16 &&
    (state.world.dayIndex > 16 || state.world.periodIndex > 0) &&
    !state.flags.includes('c2-76-complete') &&
    !state.flags.includes('c2-76-missed')
  ) {
    state.flags.push('c2-76-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 18 &&
    (state.world.dayIndex > 18 || state.world.periodIndex > 0) &&
    !state.flags.includes('c2-77-complete') &&
    !state.flags.includes('c2-77-missed')
  ) {
    state.flags.push('c2-77-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 21 &&
    (state.world.dayIndex > 21 || state.world.periodIndex > 2) &&
    (
      state.flags.includes('c2-kiran-repair-complete') ||
      state.flags.includes('c2-44-complete') ||
      state.flags.includes('c2-20-complete') ||
      state.flags.includes('c2-21-complete')
    ) &&
    !state.flags.includes('c2-80-complete') &&
    !state.flags.includes('c2-80-missed')
  ) {
    state.flags.push('c2-80-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 18 &&
    (state.world.dayIndex > 18 || state.world.periodIndex > 2) &&
    !state.flags.includes('c2-81-complete') &&
    !state.flags.includes('c2-81-missed')
  ) {
    state.flags.push('c2-81-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 20 &&
    (state.world.dayIndex > 20 || state.world.periodIndex > 0) &&
    !state.flags.includes('c2-79-complete') &&
    !state.flags.includes('c2-79-missed')
  ) {
    state.flags.push('c2-79-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex > 20 &&
    !state.flags.includes('c2-82-complete') &&
    !state.flags.includes('c2-82-missed')
  ) {
    state.flags.push('c2-82-missed');
    save(true);
  }
  if (
    state.mode === 'free-roam' &&
    state.world.dayIndex >= 16 &&
    (state.world.dayIndex > 16 || state.world.periodIndex > 2) &&
    !state.flags.includes('c2-83-complete') &&
    !state.flags.includes('c2-83-missed')
  ) {
    state.flags.push('c2-83-missed');
    save(true);
  }




  const chapterTwoClose = getChapterTwoCloseEvent(state.world.dayIndex, state.flags, state.world.periodIndex);
  if (chapterTwoClose) {
    openPersonalActivity(chapterTwoClose, false);
    return;
  }
  const festival = getFestivalsForDate(currentDate)[0] ?? null;
  const festivalBanner = $('#daily-festival-banner');
  festivalBanner.hidden = !festival;
  if (festival) {
    $('#daily-festival-title').textContent = festival.name;
    $('#daily-festival-description').textContent = festival.description;
    const festivalAction = $<HTMLButtonElement>('#daily-festival-action');
    const visitedFlag = 'festival-' + festival.id + '-' + currentDate.getFullYear() + '-visited';
    const alreadyVisited = state.flags.includes(visitedFlag);
    const festivalPlaceOpen = isPublicPlaceOpen(festival.locationId, period);
    festivalAction.disabled = alreadyVisited || festivalPlaceOpen === false;
    festivalAction.textContent = alreadyVisited
      ? 'EVENT RECORDED'
      : festivalPlaceOpen === false
        ? 'EVENT CLOSED NOW'
        : state.world.locationId === festival.locationId ? 'TAKE PART' : 'GO TO EVENT';
    festivalAction.onclick = () => {
      if (alreadyVisited || isPublicPlaceOpen(festival.locationId, currentWorldPeriod(state.world)) === false) return;
      if (state.world.locationId !== festival.locationId) {
        state.world = travelToPlace(state.world, festival.locationId);
        save(true);
        renderDailyLife();
        return;
      }
      openPersonalActivity(getFestivalActivityEvent(festival, currentDate.getFullYear()));
    };
  }
  const clock = $('#daily-clock-track');
  clock.innerHTML = '';
  for (const slot of ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT']) {
    const item = document.createElement('span');
    item.textContent = slot;
    if (slot === period) item.className = 'is-current';
    clock.append(item);
  }

  const places = $('#daily-places');
  places.innerHTML = '';
  for (const place of townLocations) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'daily-place-button' + (place.id === state.world.locationId ? ' is-current' : '');
    const name = document.createElement('strong');
    name.textContent = place.name;
    const type = document.createElement('small');
    const openNow = isPublicPlaceOpen(place.id, period);
    const scheduledPeople = peopleAt(day, period, place.id, state.flags, state.world.dayIndex);
    const crowd = getPublicPlaceCrowdSummary(place.id, scheduledPeople);
    type.textContent = place.type + (crowd ? ' · ' + crowd.label : '') + (openNow === null ? '' : ' · ' + (openNow ? 'OPEN NOW' : 'CLOSED NOW'));
    button.append(name, type);
    button.disabled = openNow === false;
    button.addEventListener('click', () => {
      if (isPublicPlaceOpen(place.id, currentWorldPeriod(state.world)) === false) {
        toast('That place is closed right now.');
        return;
      }
      state.world = travelToPlace(state.world, place.id as WorldState['locationId']);
      save(true);
      renderDailyLife();
    });
    places.append(button);
  }

  const place = townLocations.find(item => item.id === state.world.locationId) ?? townLocations[0];
  const currentPlace = $('#daily-current-place');
  currentPlace.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = place.name;
  const description = document.createElement('p');
  const outdoorWeatherDetail = getOutdoorWeatherDetail(place.id, weather.condition);
  description.textContent = getTownLocationDescription(place.id, state.flags) + (outdoorWeatherDetail ? ' ' + outdoorWeatherDetail : '');
  currentPlace.append(heading, description);
  const outdoorObservation = getOutdoorObservation(place.id);
  if (outdoorObservation) {
    const observationButton = document.createElement('button');
    observationButton.type = 'button';
    observationButton.className = 'home-explore-button';
    const observationFlag = getOutdoorObservationFlag(place.id);
    const observed = hasOutdoorObservation(state.flags, place.id);
    observationButton.disabled = observed;
    observationButton.textContent = observed ? 'OBSERVATION RECORDED' : 'OBSERVE ' + outdoorObservation.label.toUpperCase();
    observationButton.addEventListener('click', () => {
      if (state.world.locationId !== place.id || hasOutdoorObservation(state.flags, place.id)) return;
      if (!recordOutdoorObservation(state.flags, place.id)) return;
      const note = 'Candy recorded an observation of ' + outdoorObservation.label + ' at ' + place.name + '.';
      state.history.push(note);
      recordJournalEntry('personal', 'Outdoor observation · ' + outdoorObservation.label, note, observationFlag);
      save(true);
      renderDailyLife();
    });
    currentPlace.append(observationButton);
  }
  if (place.id === 'home') {
    const exploreHome = document.createElement('button');
    exploreHome.type = 'button';
    exploreHome.className = 'home-explore-button';
    exploreHome.textContent = 'EXPLORE THE HOUSE  →';
    exploreHome.addEventListener('click', () => openHomeExploration());
    currentPlace.append(exploreHome);
  } else {
    const neighbourHome = neighbourHomeAtLocation(place.id);
    if (neighbourHome) {
      const visitHome = document.createElement('button');
      visitHome.type = 'button';
      visitHome.className = 'home-explore-button';
      const available = canVisitNeighbourHome(neighbourHome);
      visitHome.disabled = !available;
      visitHome.textContent = available ? 'VISIT THE HOUSEHOLD  →' : 'NO RESIDENT IS FREE TO RECEIVE VISITORS';
      visitHome.addEventListener('click', () => enterNeighbourHome(neighbourHome));
      currentPlace.append(visitHome);
    }
  }

  if (place.id !== 'market') {
    const ambientConversation = resolveAmbientSocialConversation(day, period, place.id, state.flags, state.world.dayIndex, state.socialMemories);
    if (ambientConversation) {
      const panel = document.createElement('section');
      panel.className = 'daily-ambient-social';
      panel.setAttribute('aria-label', 'A conversation nearby');
      panel.setAttribute('aria-live', 'polite');
      const eyebrow = document.createElement('span');
      eyebrow.className = 'map-eyebrow';
      eyebrow.textContent = 'A CONVERSATION NEARBY';
      const dialogue = document.createElement('p');
      dialogue.textContent = ambientConversation.text;
      panel.append(eyebrow, dialogue);
      const joinEvent = ambientConversation.joinEvent;
      if (joinEvent && canJoinAmbientConversation(ambientConversation, state.flags)) {
        const joinButton = document.createElement('button');
        joinButton.type = 'button';
        joinButton.textContent = 'JOIN THE CONVERSATION';
        joinButton.addEventListener('click', () => openPersonalActivity(joinEvent));
        panel.append(joinButton);
      }
      currentPlace.append(panel);
    }
  }

  const activities = $('#daily-activities');
  activities.innerHTML = '';
  const localPeople = peopleAt(day, period, state.world.locationId, state.flags, state.world.dayIndex);
  const arcFlags = localPeople.some(person => person.id === 'meera' && person.status === 'around')
    ? [...state.flags, '__meera-present']
    : state.flags;
  const arcCandidate = getCharacterArcEvent(day, period, state.world.locationId, arcFlags, state.relationships, state.world.week);
  const arcCharacterPresent = arcCandidate && (
    arcCandidate.requiresCharacterPresence === false ||
    localPeople.some(person => person.id === arcCandidate.character && person.status === 'around')
  );
  const c2KabirCastPresent = arcCandidate?.id !== 'c2-20-kabir-model' ||
    localPeople.some(person => person.id === 'kiran-shetty' && person.status === 'around');
  const characterArc = arcCandidate && arcCharacterPresent && c2KabirCastPresent ? arcCandidate : null;
  const availableActivities = activitiesAt(state.world.locationId, period, state.flags, day, state.world.dayIndex)
    .filter(activity => activity.id !== 'ananya-garden' || localPeople.some(person => person.id === 'ananya' && person.status === 'around'));
  if (!availableActivities.length) {
    const empty = document.createElement('p');
    empty.className = 'daily-empty';
    empty.textContent = 'There is nothing in particular to do here at this hour. You can choose another place or let the day move on.';
    activities.append(empty);
  }
  for (const activity of availableActivities) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = activity.label;
    const detail = document.createElement('span');
    detail.textContent = activity.description;
    const cost = document.createElement('small');
    cost.textContent = 'USES THIS PART OF THE DAY';
    button.append(label, detail, cost);
    button.addEventListener('click', () => {
      const personalEvent = activity.id === 'walk-lane'
        ? getLaneActivityEvent({ day, period, weather: weather.condition, people: localPeople })
        : activity.id === 'green-walk'
          ? getOutdoorActivityEvent({ day, period, weather: weather.condition, people: localPeople })
        : activity.id === 'square-visit'
          ? getTownSquareActivityEvent({ day, period, weather: weather.condition, peoplePresent: localPeople.filter(person => person.status === 'around' || person.status === 'busy').length })
          : activity.id === 'lake-walk'
            ? getLakesideActivityEvent({ day, period, weather: weather.condition, people: localPeople })
            : getPersonalActivityEvent(activity.id);
      if (personalEvent) {
        openPersonalActivity(personalEvent);
        return;
      }
      const result = performDailyActivity(state.world, activity.id, state.flags);
      if (!result) return;
      const boatTrip = BOAT_TRIPS.find(trip => trip.activityId === result.activity.id);
      if (boatTrip) {
        const purchase = purchaseBoatTrip(state.economy, boatTrip.id);
        if (!purchase.ok) { toast(purchase.reason === 'insufficient-funds' ? 'Not enough cash for that boat trip.' : 'That boat trip is unavailable.'); return; }
        recordPublicPlaceActivityVisit(result.activity.id);
        state.world = result.state;
        state.economy = purchase.economy;
        state.history.push(day + ' · ' + period + ' — ' + result.activity.label + '. ' + purchase.trip.resultText);
        recordJournalEntry('activity', purchase.trip.name, purchase.trip.resultText);
        finalizeWorldTimeAdvance();
        save(true);
        renderDailyLife();
        toast(purchase.trip.resultText);
        return;
      }
      const mallExperience = MALL_EXPERIENCES.find(item => item.activityId === result.activity.id);
      if (mallExperience) {
        const purchase = purchaseMallExperience(state.economy, mallExperience.id);
        if (!purchase.ok) { toast(purchase.reason === 'insufficient-funds' ? 'Not enough cash for that mall experience.' : 'That experience is unavailable.'); return; }
        recordPublicPlaceActivityVisit(result.activity.id);
        state.world = result.state;
        state.economy = purchase.economy;
        state.history.push(day + ' · ' + period + ' — ' + result.activity.label + '. ' + purchase.experience.resultText);
        recordJournalEntry('activity', purchase.experience.name + ' at Greenway Mall', purchase.experience.resultText);
        finalizeWorldTimeAdvance();
        save(true);
        renderDailyLife();
        toast(purchase.experience.resultText);
        return;
      }
      const firstStoreVisit = !state.flags.includes('visited-provision');
      const firstTeaStallVisit = !state.flags.includes('visited-tea-stall');
      state.history.push(day + ' · ' + period + ' — ' + result.activity.label + '. ' + result.activity.description);
      recordJournalEntry('activity', result.activity.label, result.activity.description);
      recordPublicPlaceActivityVisit(result.activity.id);
      state.world = result.state;
      if (result.activity.id === 'visit-store' && !state.flags.includes('visited-provision')) state.flags.push('visited-provision');
      if (result.activity.id === 'tea-break' && !state.flags.includes('visited-tea-stall')) state.flags.push('visited-tea-stall');
      if (result.activity.id === 'visit-bakery' && !state.flags.includes('visited-bakery')) state.flags.push('visited-bakery');
      if (result.activity.id === 'visit-pharmacy' && !state.flags.includes('visited-pharmacy')) state.flags.push('visited-pharmacy');
      if (result.activity.id === 'visit-market' && !state.flags.includes('visited-market')) state.flags.push('visited-market');
      if (result.activity.id === 'visit-cafe' && !state.flags.includes('visited-cafe')) state.flags.push('visited-cafe');
      if (result.activity.id === 'visit-clothing-store' && !state.flags.includes('visited-clothing-store')) state.flags.push('visited-clothing-store');
      if (result.activity.id === 'visit-boutique' && !state.flags.includes('visited-boutique')) state.flags.push('visited-boutique');
      if (result.activity.id === 'visit-barber-shop' && !state.flags.includes('visited-barber-shop')) state.flags.push('visited-barber-shop');
      if (result.activity.id === 'visit-boathouse' && !state.flags.includes('visited-boathouse')) state.flags.push('visited-boathouse');
      if (result.activity.id === 'visit-mall' && !state.flags.includes('visited-mall')) state.flags.push('visited-mall');
      const firstVisitDestinations = {
        'visit-bakery': 'bakery',
        'visit-pharmacy': 'pharmacy',
        'visit-market': 'market',
        'visit-cafe': 'cafe',
        'visit-clothing-store': 'clothing-store',
        'visit-boutique': 'boutique',
        'visit-barber-shop': 'barber-shop',
        'visit-boathouse': 'boathouse',
        'visit-mall': 'mall'
      } as const;
      const firstVisitDestination = firstVisitDestinations[result.activity.id as keyof typeof firstVisitDestinations];
      if (firstVisitDestination) state.world = travelToPlace(state.world, firstVisitDestination);
      finalizeWorldTimeAdvance();
      save(true);
      renderDailyLife();
      if (result.activity.id === 'visit-store') {
        selectedStoreItem = null;
        $('#store-buy-button').hidden = true;
        renderStoreEconomy();
        $('#store-detail-text').textContent = PUBLIC_PLACE_ARRIVAL_DETAILS.provision[firstStoreVisit ? 'first' : 'returning'];
        $('#store-modal').hidden = false;
      } else if (result.activity.id === 'tea-break') {
        renderTeaStallRegulars();
        renderTeaStallWallet();
        $('#tea-stall-detail').textContent = PUBLIC_PLACE_ARRIVAL_DETAILS.tea[firstTeaStallVisit ? 'first' : 'returning'];
        $('#tea-stall-modal').hidden = false;
      } else if (result.activity.id === 'visit-bakery') {
        renderBakery();
        $('#bakery-modal').hidden = false;
      } else if (result.activity.id === 'visit-pharmacy') {
        renderPharmacy();
        $('#pharmacy-modal').hidden = false;
      } else if (result.activity.id === 'visit-market') {
        renderMarket();
        $('#market-modal').hidden = false;
      } else if (result.activity.id === 'visit-cafe') {
        renderCafe();
        $('#cafe-modal').hidden = false;
      } else if (result.activity.id === 'visit-clothing-store') {
        renderClothingStore();
        $('#clothing-store-modal').hidden = false;
      }
      else if (result.activity.id === 'visit-boutique') {
        renderBoutique();
        $('#boutique-modal').hidden = false;
      }
      else if (result.activity.id === 'visit-barber-shop') {
        renderBarberShop();
        $('#barber-shop-modal').hidden = false;
      }
      else if (result.activity.id === 'visit-boathouse') {
        $('#boathouse-modal').hidden = false;
      }
      else if (result.activity.id === 'visit-mall') {
        $('#mall-modal').hidden = false;
      }
    });
    activities.append(button);
  }


  const chapterTwoVerandaFamilyPause = getChapterTwoVerandaFamilyPauseEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.map(person => person.id)
  );
  if (chapterTwoVerandaFamilyPause) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoVerandaFamilyPause.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'An ordinary Sunday-night conversation with Ajja and Ajji.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoVerandaFamilyPause, false));
    activities.append(storyButton);
  }

  const chapterTwoFinalScene = getChapterTwoFinalSceneEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags
  );
  if (chapterTwoFinalScene) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoFinalScene.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A quiet personal moment at home.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoFinalScene, false));
    activities.append(storyButton);
  }





  const chapterTwoSahanaLabel = getChapterTwoSahanaLabelEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.filter(person => person.status === 'around').map(person => person.id)
  );
  if (chapterTwoSahanaLabel) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoSahanaLabel.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A quiet first conversation with Sahana at the pharmacy.';
    const cost = document.createElement('small');
    cost.textContent = 'USES THIS PART OF THE DAY';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoSahanaLabel));
    activities.append(storyButton);
  }

  const chapterTwoAnanyaBridge = getChapterTwoAnanyaBridgeFollowThroughEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.filter(person => person.status === 'around').map(person => person.id)
  );
  if (chapterTwoAnanyaBridge) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoAnanyaBridge.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A neighbourly visit while Ananya’s children test their paper bridge.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoAnanyaBridge, false));
    activities.append(storyButton);
  }



  const chapterTwoCafeTableMoment = getChapterTwoCafeTableMomentEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.filter(person => person.status === 'around').map(person => person.id)
  );
  if (chapterTwoCafeTableMoment) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoCafeTableMoment.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A quiet café pause between errands.';
    const cost = document.createElement('small');
    cost.textContent = 'USES THIS PART OF THE DAY';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoCafeTableMoment));
    activities.append(storyButton);
  }

  const chapterTwoSandeepConversation = getChapterTwoSandeepDeliveryConversationEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    state.relationships['sandeep-nayak'],
    localPeople.map(person => person.id)
  );
  if (chapterTwoSandeepConversation) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoSandeepConversation.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A short conversation with Sandeep after a delivery schedule changes.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openCharacterArc(chapterTwoSandeepConversation));
    activities.append(storyButton);
  }

  const chapterTwoAjjiKitchenMoment = getChapterTwoAjjiKitchenMomentEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.filter(person => person.status === 'around').map(person => person.id)
  );
  if (chapterTwoAjjiKitchenMoment) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoAjjiKitchenMoment.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A quiet breakfast with Ajji.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoAjjiKitchenMoment, false));
    activities.append(storyButton);
  }

  const chapterTwoShankarConversation = getChapterTwoShankarConversationEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.filter(person => person.status === 'around').map(person => person.id)
  );
  if (chapterTwoShankarConversation) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoShankarConversation.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A conversation with Basavaraj and Shankar at the tea stall.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoShankarConversation, false));
    activities.append(storyButton);
  }

  const chapterTwoNandiniSampleLesson = getChapterTwoNandiniSampleLessonEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags
  );
  if (chapterTwoNandiniSampleLesson) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoNandiniSampleLesson.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A call with Nandini about the course sample she tried.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoNandiniSampleLesson, false));
    activities.append(storyButton);
  }

  const chapterTwoFamilyMidpoint = getChapterTwoFamilyMidpointEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags
  );
  if (chapterTwoFamilyMidpoint) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoFamilyMidpoint.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A quiet evening with Ajja and Ajji.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoFamilyMidpoint, false));
    activities.append(storyButton);
  }

  const chapterTwoFirstFollowThrough = getChapterTwoFirstFollowThroughEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople
      .filter(person => person.status === 'around' &&
        ['ananya', 'meera', 'devika', 'kiran-shetty', 'deepa-shetty'].includes(person.id) &&
        state.flags.includes('met-' + person.id))
      .map(person => person.id)
  );
  if (chapterTwoFirstFollowThrough) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoFirstFollowThrough.event.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'The square’s temporary arrangement in ordinary use.';
    const cost = document.createElement('small');
    cost.textContent = chapterTwoFirstFollowThrough.advancesTime
      ? 'USES THIS PART OF THE DAY'
      : 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () =>
      openPersonalActivity(chapterTwoFirstFollowThrough.event, chapterTwoFirstFollowThrough.advancesTime)
    );
    activities.append(storyButton);
  }

  const chapterTwoFamilyEvening = getChapterTwoFamilyEveningEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.filter(person => person.status === 'around').map(person => person.id)
  );
  if (chapterTwoFamilyEvening) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoFamilyEvening.event.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A quiet evening with Ajja and Ajji.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoFamilyEvening.event, false));
    activities.append(storyButton);
  }

  const chapterTwoTrialConclusion = getChapterTwoTrialConclusionEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople
      .filter(person => person.status === 'around' &&
        ['ananya', 'meera', 'devika', 'kiran-shetty', 'deepa-shetty'].includes(person.id) &&
        state.flags.includes('met-' + person.id))
      .map(person => person.id)
  );
  if (chapterTwoTrialConclusion) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoTrialConclusion.event.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'The residents’ temporary arrangement, after an ordinary day of use.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoTrialConclusion.event, false));
    activities.append(storyButton);
  }

  const chapterTwoLaneWithoutLights = getChapterTwoLaneWithoutLightsEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.map(person => person.id)
  );
  if (chapterTwoLaneWithoutLights) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoLaneWithoutLights.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'A brief power cut changes the rhythm of the lane.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoLaneWithoutLights, false));
    activities.append(storyButton);
  }

  const chapterTwoIshaVersion = getChapterTwoIshaVersionEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags,
    localPeople.some(person => person.id === 'isha-shetty' && person.status === 'around')
  );
  if (chapterTwoIshaVersion) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoIshaVersion.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'Isha decides which version of her composition she wants to continue.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openPersonalActivity(chapterTwoIshaVersion, false));
    activities.append(storyButton);
  }

  const chapterTwoAppaCall = getChapterTwoAppaCallEvent(
    state.world.dayIndex,
    state.world.periodIndex,
    state.world.locationId,
    state.flags
  );
  if (chapterTwoAppaCall) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'INCOMING CALL · APPA';
    const detail = document.createElement('span');
    detail.textContent = 'Appa is calling. Answer or decline this one-time story call.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openIncomingAppaCall(chapterTwoAppaCall));
    activities.append(storyButton);
  }

  const chapterTwoQuietView = getC228MainlineEvent(
    day,
    period,
    state.world.locationId,
    arcFlags,
    state.world.week
  );
  if (chapterTwoQuietView) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoQuietView.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = chapterTwoQuietView.advancesTime === false
      ? 'An optional quiet comparison on the green path.'
      : 'A separate observation of the shared square.';
    const cost = document.createElement('small');
    cost.textContent = chapterTwoQuietView.advancesTime === false
      ? 'DOES NOT ADVANCE TIME'
      : 'USES THIS PART OF THE DAY';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openCharacterArc(chapterTwoQuietView));
    activities.append(storyButton);
  }

  const chapterTwoShettyAlternative = getC241OptionalEvent(
    day,
    period,
    state.world.locationId,
    state.flags,
    state.world.week,
    localPeople.filter(person => person.status === 'around').map(person => person.id)
  );
  if (chapterTwoShettyAlternative) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'daily-activity-button';
    const label = document.createElement('strong');
    label.textContent = 'STORY MOMENT · ' + chapterTwoShettyAlternative.title.toUpperCase();
    const detail = document.createElement('span');
    detail.textContent = 'An optional household visit with Deepa and Kabir.';
    const cost = document.createElement('small');
    cost.textContent = 'DOES NOT ADVANCE TIME';
    storyButton.append(label, detail, cost);
    storyButton.addEventListener('click', () => openCharacterArc(chapterTwoShettyAlternative));
    activities.append(storyButton);
  }

  const people = $('#daily-people');
  people.innerHTML = '';
  if (!localPeople.length) {
    const empty = document.createElement('p');
    empty.className = 'daily-empty';
    empty.textContent = 'Nobody you know is scheduled to be here right now.';
    people.append(empty);
  }
  for (const person of localPeople) {
    const card = document.createElement('article');
    card.className = 'daily-person-card';
    const top = document.createElement('div');
    top.className = 'daily-person-top';
    const name = document.createElement('strong');
    name.textContent = person.name;
    const status = document.createElement('small');
    status.textContent = characterArc?.character === person.id ? 'STORY MOMENT' : person.status === 'around' ? 'AVAILABLE' : 'BUSY';
    status.className = person.status;
    top.append(name, status);
    const activity = document.createElement('p');
    activity.textContent = person.activity;
    card.append(top, activity);
    if (person.status === 'around') {
      const previousActivity = getLatestPublicResidentActivity(
        state.residentActivities,
        person.id,
        state.world.dayIndex,
        currentWorldPeriod(state.world)
      );
      if (previousActivity && (previousActivity.activity !== person.activity || previousActivity.locationId !== state.world.locationId)) {
        const recent = document.createElement('small');
        recent.className = 'daily-person-recent-activity';
        const previousPlace = townLocations.find(item => item.id === previousActivity.locationId)?.name ?? previousActivity.locationId;
        recent.textContent = (previousActivity.dayIndex === state.world.dayIndex ? 'EARLIER TODAY' : 'YESTERDAY') + ' · ' + previousPlace + ' · ' + previousActivity.activity;
        card.append(recent);
      }
    }
    if (characterArc?.character === person.id) {
      const storyTitle = document.createElement('strong');
      storyTitle.className = 'daily-story-title';
      storyTitle.textContent = characterArc.title;
      const storyButton = document.createElement('button');
      storyButton.type = 'button';
      storyButton.textContent = 'OPEN STORY MOMENT';
      storyButton.addEventListener('click', () => openCharacterArc(characterArc));
      card.append(storyTitle, storyButton);
    } else if (person.status === 'around') {
      const flag = 'daily-social:' + state.world.week + ':' + state.world.dayIndex + ':' + state.world.periodIndex + ':' + person.id;
      const talk = document.createElement('button');
      talk.type = 'button';
      talk.textContent = state.flags.includes(flag) ? 'ALREADY CAUGHT UP' : 'SPEND A FEW MINUTES';
      talk.disabled = state.flags.includes(flag);
      talk.addEventListener('click', () => spendTimeWithPerson(person));
      card.append(talk);
    }
    people.append(card);
  }

  const schedule = $('#daily-schedule');
  schedule.innerHTML = '';
  const townPeople = allScheduledPeople(day, period, state.flags, state.world.dayIndex);
  if (!townPeople.length) {
    const empty = document.createElement('p');
    empty.className = 'daily-empty';
    empty.textContent = 'The neighbourhood is between appointments.';
    schedule.append(empty);
  }
  for (const person of townPeople) {
    const row = document.createElement('div');
    row.className = 'daily-schedule-person';
    const top = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = person.name;
    const status = document.createElement('small');
    status.textContent = person.status === 'around' ? 'AROUND' : 'BUSY';
    top.append(name, status);
    const detail = document.createElement('p');
    detail.textContent = person.activity;
    const location = document.createElement('span');
    location.textContent = townLocations.find(item => item.id === person.locationId)?.name ?? person.locationId;
    row.append(top, detail, location);
    schedule.append(row);
  }

  const currentBackground = getOutdoorPlaceBackground(place.id, place.backgrounds, period);
  const weatherEffect = getOutdoorWeatherEffect(place.id, weather.condition);
  $('#scene-art').className = 'scene-art scene-' + currentBackground + ' time-' + period.toLowerCase() + ' ' + weatherEffect;
  $('#chapter-tag').textContent = 'DAILY LIFE · WEEK ' + state.world.week + ' · ' + day;
  $('#progress').textContent = 'AUTOSAVE ON · ' + activeSlotId.toUpperCase();
  $('#explore-button').hidden = false;
  updatePhoneBadge();
}

function openHomeExploration(roomId: HomeRoom['id'] = 'living-room'): void {
  activeNeighbourVisit = null;
  $('#home-house-label').textContent = 'GRANDPARENTS’ HOME · ROOM EXPLORATION';
  $('#neighbour-home-hotspots').hidden = true;
  $('#home-room-art').hidden = false;
  $('#home-room-layout').classList.remove('is-neighbour-home');
  selectedHomeRoom = roomId;
  selectedHomeHotspot = getHomeRoom(roomId).hotspots[0]?.id ?? null;
  selectedPetId = null;
  selectedPetFeedback = null;
  renderHomeExploration();
  $('#home-exploration-modal').hidden = false;
}

function renderHomeExploration(): void {
  if (activeNeighbourVisit) { renderNeighbourHomeExploration(); return; }
  const room = getHomeRoom(selectedHomeRoom);
  $('#home-house-label').textContent = 'GRANDPARENTS’ HOME · ROOM EXPLORATION';
  $('#neighbour-home-hotspots').hidden = true;
  $('#home-room-art').hidden = false;
  $('#home-room-layout').classList.remove('is-neighbour-home');
  $('#home-room-title').textContent = room.title;
  $('#home-room-subtitle').textContent = room.subtitle;
  $('#home-room-description').textContent = getHomeRoomDescription(room.id, state.flags, state.economy.inventory);
  const homeStory = $('#neighbour-home-story');
  homeStory.innerHTML = '';
  const day = currentWorldDay(state.world);
  const period = currentWorldPeriod(state.world);
  const residentsHere = peopleAt(day, period, 'home', state.flags, state.world.dayIndex)
    .filter(resident => resident.homeRoomId === room.id);
  const homePresence = $('#neighbour-home-presence');
  homePresence.replaceChildren();
  const presenceLabel = document.createElement('span');
  presenceLabel.className = 'map-eyebrow';
  presenceLabel.textContent = 'HOUSEHOLD RIGHT NOW';
  const presenceSummary = document.createElement('p');
  presenceSummary.textContent = residentsHere.length
    ? residentsHere.map(resident => resident.name + ' · ' + (resident.status === 'around' ? 'AVAILABLE' : 'BUSY')).join('  ·  ')
    : 'No household members are scheduled to be here this period.';
  homePresence.append(presenceLabel, presenceSummary);
  const storyEvent = getCharacterArcEvent(day, period, 'home', state.flags, state.relationships, state.world.week);
  const storyResidentAvailable = storyEvent && residentsHere.some(person => person.id === storyEvent.character && person.status === 'around');
  const storyResidentId = storyResidentAvailable && storyEvent ? storyEvent.character : null;
  if (storyEvent && storyResidentAvailable) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'home-story-button';
    storyButton.textContent = 'STORY MOMENT · ' + storyEvent.speaker.toUpperCase() + ' — ' + storyEvent.title;
    storyButton.addEventListener('click', () => openCharacterArc(storyEvent));
    homeStory.append(storyButton);
  }
  // Reuse the existing authored everyday exchanges; only grandparents who are
  // actually around at home receive a time-costed conversation option.
  const availableGrandparents = residentsHere.filter(person =>
    (person.id === 'ajja' || person.id === 'ajji') &&
    person.status === 'around' &&
    person.id !== storyResidentId
  );
  for (const person of availableGrandparents) {
    const flag = 'daily-social:' + state.world.week + ':' + state.world.dayIndex + ':' + state.world.periodIndex + ':' + person.id;
    const talk = document.createElement('button');
    talk.type = 'button';
    talk.className = 'home-story-button';
    talk.textContent = state.flags.includes(flag)
      ? 'ALREADY CAUGHT UP WITH ' + person.name.toUpperCase()
      : 'SPEND A LITTLE TIME WITH ' + person.name.toUpperCase();
    talk.disabled = state.flags.includes(flag);
    talk.addEventListener('click', () => spendTimeWithPerson(person));
    homeStory.append(talk);
  }
  homeStory.hidden = homeStory.childElementCount === 0;
  const navigation = $('#home-room-nav');
  navigation.innerHTML = '';
  const navigationContext = { kind: 'grandparents' as const, currentRoomId: room.id };
  for (const option of getRoomNavigationOptions(navigationContext)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option.title;
    button.addEventListener('click', () => {
      const moved = resolveRoomNavigation(navigationContext, option.roomId);
      if (!moved.ok) {
        toast('You cannot reach that room directly from here.');
        return;
      }
      animateRoomTransition($('#home-room-layout'), () => openHomeExploration(moved.roomId as HomeRoom['id']));
    });
    navigation.append(button);
  }

  const art = $('#home-room-art');
  art.className = 'home-room-art room-' + room.id;
  art.setAttribute('aria-label', room.title + ' — select an object or area');
  const layer = $('#home-room-hotspots');
  layer.innerHTML = '';
  const petLayer = $('#home-room-pets');
  petLayer.innerHTML = '';
  const petsHere = resolvePetsInRoom(day, period, room.id);
  for (const presence of petsHere) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'home-room-pet' + (selectedPetId === presence.pet.id ? ' is-selected' : '');
    button.style.left = presence.routine.x + '%';
    button.style.top = presence.routine.y + '%';
    button.textContent = (presence.pet.species === 'dog' ? '🐕 ' : '🐈 ') + presence.pet.name;
    button.title = presence.routine.activityLabel;
    button.setAttribute('aria-label', presence.pet.name + ', ' + presence.routine.activityLabel);
    button.setAttribute('aria-pressed', String(selectedPetId === presence.pet.id));
    button.addEventListener('click', () => {
      selectedPetId = presence.pet.id;
      selectedPetFeedback = null;
      renderHomeExploration();
    });
    petLayer.append(button);
  }
  if (selectedPetId && !petsHere.some(presence => presence.pet.id === selectedPetId)) {
    selectedPetId = null;
    selectedPetFeedback = null;
  }
  for (const hotspot of room.hotspots) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'home-room-hotspot' + (hotspot.id === selectedHomeHotspot ? ' is-selected' : '');
    button.style.left = hotspot.x + '%';
    button.style.top = hotspot.y + '%';
    const inspectionFlag = 'home-inspected:' + room.id + ':' + hotspot.id;
    const inspected = hotspot.id !== 'bedroom-wardrobe' && hotspot.actions.some(action => action.id === 'inspect') && state.flags.includes(inspectionFlag);
    const wateredToday = isHomePlantWateredToday(state.flags, hotspot.id, state.world.dayIndex);
    const keepsake = getHomeKeepsake(state.flags, hotspot.id);
    button.textContent = hotspot.name + (inspected ? ' · REMEMBERED' : '') + (wateredToday ? ' · WATERED TODAY' : '') + (keepsake ? ' · KEEPSAKE DISPLAYED' : '');
    button.setAttribute('aria-label', hotspot.name + (inspected ? ', remembered from a previous visit' : '') + (wateredToday ? ', watered today' : '') + (keepsake ? ', keepsake displayed' : ''));
    button.setAttribute('aria-pressed', String(hotspot.id === selectedHomeHotspot));
    button.addEventListener('click', () => {
      selectedHomeHotspot = hotspot.id;
      selectedPetId = null;
      selectedPetFeedback = null;
      renderHomeExploration();
    });
    layer.append(button);
  }

  const actions = $('#home-hotspot-actions');
  actions.innerHTML = '';
  const selectedPet = petsHere.find(presence => presence.pet.id === selectedPetId);
  if (selectedPet) {
    $('#home-hotspot-name').textContent = selectedPet.pet.name + ' · ' + selectedPet.routine.activityLabel;
    $('#home-hotspot-detail').textContent = selectedPetFeedback ?? (selectedPet.pet.appearance + ' ' + selectedPet.routine.description);
    for (const interaction of selectedPet.pet.interactions) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = interaction.label;
      button.addEventListener('click', () => {
        const response = resolvePetInteraction(selectedPet.pet.id, interaction.id);
        selectedPetFeedback = response?.response ?? null;
        renderHomeExploration();
      });
      actions.append(button);
    }
    return;
  }
  const selected = room.hotspots.find(hotspot => hotspot.id === selectedHomeHotspot) ?? room.hotspots[0];
  if (!selected) return;
  const selectedInspectionFlag = 'home-inspected:' + room.id + ':' + selected.id;
  const selectedInspected = selected.id !== 'bedroom-wardrobe' && selected.actions.some(action => action.id === 'inspect') && state.flags.includes(selectedInspectionFlag);
  const selectedWateredToday = isHomePlantWateredToday(state.flags, selected.id, state.world.dayIndex);
  const selectedKeepsake = getHomeKeepsake(state.flags, selected.id);
  $('#home-hotspot-name').textContent = selected.name + (selectedInspected ? ' · REMEMBERED' : '') + (selectedWateredToday ? ' · WATERED TODAY' : '') + (selectedKeepsake ? ' · KEEPSAKE DISPLAYED' : '');
  const timeDetail = getHomeHotspotTimeDetail(selected.id, period);
  const keepsakeDetail = selectedKeepsake ? ' A photo of ' + selectedKeepsake.title + ' now sits on the cabinet beside the family photograph. ' + selectedKeepsake.caption : '';
  $('#home-hotspot-detail').textContent = selected.detail + (timeDetail ? ' ' + timeDetail : '') + keepsakeDetail + (selectedWateredToday ? ' You have already watered it today.' : '');
  if (selectedKeepsake) {
    const card = document.createElement('article');
    card.className = 'phone-gallery-card home-keepsake-card';
    const image = document.createElement('div');
    image.className = 'phone-gallery-image scene-art scene-' + selectedKeepsake.background;
    image.setAttribute('aria-label', 'Displayed photograph: ' + selectedKeepsake.title);
    const title = document.createElement('strong');
    title.textContent = selectedKeepsake.title;
    const caption = document.createElement('p');
    caption.textContent = selectedKeepsake.caption;
    card.append(image, title, caption);
    actions.append(card);
  }
  for (const action of selected.actions) {
    if (action.id === 'sleep' && getPeriodsUntilMorning(state.world.periodIndex) === 0) continue;
    const actionFlag = 'home-action:' + state.world.week + ':' + state.world.dayIndex + ':' + state.world.periodIndex + ':' + room.id + ':' + selected.id;
    const latestPhoto = action.id === 'display-photo' ? getLatestPhonePhoto(state.flags) : null;
    const alreadyDisplayed = action.id === 'display-photo' && !!selectedKeepsake && !!latestPhoto && isSameHomeKeepsakePhoto(selectedKeepsake, latestPhoto);
    const alreadyDone = action.id === 'water'
      ? isHomePlantWateredToday(state.flags, selected.id, state.world.dayIndex)
      : action.id === 'display-photo' ? alreadyDisplayed : action.id !== 'inspect' && state.flags.includes(actionFlag);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = action.id === 'display-photo'
      ? !latestPhoto ? 'TAKE A PHOTO FIRST' : alreadyDisplayed ? 'PHOTO ALREADY DISPLAYED' : selectedKeepsake ? 'REPLACE DISPLAYED PHOTO' : action.label
      : action.label + (alreadyDone ? (action.id === 'water' ? ' · WATERED TODAY' : ' · DONE THIS PERIOD') : '');
    button.disabled = alreadyDone || (action.id === 'display-photo' && !latestPhoto);
    if (action.id === 'display-photo' && !latestPhoto) button.title = 'Save a photo with your phone camera first.';
    else if (alreadyDone) button.title = action.id === 'water' ? 'This plant has already been watered today.' : action.id === 'display-photo' ? 'This photo is already on display.' : 'You have already spent a little time here this part of the day.';
    button.addEventListener('click', () => performHomeAction(action.id, selected, button));
    actions.append(button);
  }
}

function renderNeighbourHomeExploration(): void {
  if (!activeNeighbourVisit) return;
  const home = getNeighbourHome(activeNeighbourVisit.homeId);
  const room = getNeighbourRoom(activeNeighbourVisit.homeId, activeNeighbourVisit.roomId);
  if (!home || !room) { leaveNeighbourHomeVisit(); return; }
  const access = { invited: state.flags.includes('home-invited:' + home.id), familyAccess: false };
  $('#home-house-label').textContent = home.displayName.toUpperCase() + ' · VISIT ' + activeNeighbourVisit.visitNumber;
  $('#home-room-title').textContent = room.title;
  $('#home-room-subtitle').textContent = 'VISIT ' + activeNeighbourVisit.visitNumber + ' · HOUSEHOLD SPACE';
  $('#home-room-description').textContent = room.description;
  const homeStory = $('#neighbour-home-story');
  homeStory.innerHTML = '';
  const day = currentWorldDay(state.world);
  const period = currentWorldPeriod(state.world);
  const homeLocation = NEIGHBOUR_HOME_LOCATIONS.find(item => item.homeId === home.id);
  const homeLocationId = homeLocation?.locationId;
  const residentsHere = homeLocationId
    ? peopleAt(day, period, homeLocationId, state.flags, state.world.dayIndex).filter(resident => resident.homeRoomId === room.id)
    : [];
  const availableResidents = homeLocation
    ? availableNeighbourHomeResidents(homeLocation).filter(resident => resident.homeRoomId === room.id)
    : [];
  const homePresence = $('#neighbour-home-presence');
  homePresence.replaceChildren();
  const presenceLabel = document.createElement('span');
  presenceLabel.className = 'map-eyebrow';
  presenceLabel.textContent = 'HOUSEHOLD RIGHT NOW';
  const presenceSummary = document.createElement('p');
  presenceSummary.textContent = residentsHere.length
    ? residentsHere.map(resident => resident.name + ' · ' + (resident.status === 'around' ? 'AVAILABLE' : 'BUSY')).join('  ·  ')
    : 'No household members are scheduled to be here this period.';
  homePresence.append(presenceLabel, presenceSummary);
  const storyEvent = homeLocationId ? getCharacterArcEvent(day, period, homeLocationId, state.flags, state.relationships, state.world.week) : null;
  if (storyEvent && residentsHere.some(person => person.id === storyEvent.character && person.status === 'around')) {
    const storyButton = document.createElement('button');
    storyButton.type = 'button';
    storyButton.className = 'home-story-button';
    storyButton.textContent = 'STORY MOMENT · ' + storyEvent.speaker.toUpperCase() + ' — ' + storyEvent.title;
    storyButton.addEventListener('click', () => openCharacterArc(storyEvent));
    homeStory.append(storyButton);
    homeStory.hidden = false;
  } else homeStory.hidden = true;
  $('#home-room-art').hidden = true;
  $('#home-room-layout').classList.add('is-neighbour-home');
  const hotspotList = $('#neighbour-home-hotspots');
  hotspotList.hidden = false;
  hotspotList.innerHTML = '';
  const navigation = $('#home-room-nav');
  navigation.innerHTML = '';
  const navigationContext = { kind: 'neighbour' as const, homeId: home.id, currentRoomId: room.id, access };
  for (const option of getRoomNavigationOptions(navigationContext)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option.title + (option.accessible ? '' : ' · LOCKED');
    button.disabled = !option.accessible;
    if (option.lockedReason === 'family-only') button.title = 'This is a private family space.';
    else if (option.lockedReason === 'invitation-required') button.title = 'You need an invitation to enter this room.';
    button.addEventListener('click', () => {
      if (!activeNeighbourVisit) return;
      const moved = moveWithinNeighbourHome(activeNeighbourVisit, option.roomId, access);
      if (!moved.ok) {
        toast(moved.reason === 'room-locked' ? 'The household has not invited you into that room yet.' : 'You cannot reach that room directly from here.');
        return;
      }
      const visitBeforeTransition = activeNeighbourVisit;
      animateRoomTransition($('#home-room-layout'), () => {
        if (activeNeighbourVisit !== visitBeforeTransition) return;
        activeNeighbourVisit = moved.state;
        selectedHomeHotspot = getNeighbourRoom(home.id, option.roomId)?.hotspots[0]?.id ?? null;
        neighbourHomeActionFeedback = null;
        save(true);
        renderHomeExploration();
      });
    });
    navigation.append(button);
  }
  if (!room.hotspots.some(item => item.id === selectedHomeHotspot)) selectedHomeHotspot = room.hotspots[0]?.id ?? null;
  const selected = room.hotspots.find(item => item.id === selectedHomeHotspot) ?? room.hotspots[0];
  for (const hotspot of room.hotspots) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'neighbour-home-hotspot-button' + (hotspot.id === selectedHomeHotspot ? ' is-selected' : '');
    const remembered = Boolean(hotspot.storyFlag && state.flags.includes(hotspot.storyFlag));
    button.textContent = hotspot.label + (remembered ? ' · REMEMBERED' : '');
    button.setAttribute('aria-label', hotspot.label + (remembered ? ', remembered from a previous visit' : ''));
    button.setAttribute('aria-pressed', String(hotspot.id === selectedHomeHotspot));
    button.addEventListener('click', () => { selectedHomeHotspot = hotspot.id; renderHomeExploration(); });
    hotspotList.append(button);
  }
  if (!selected) {
    $('#home-hotspot-name').textContent = 'No details here yet';
    $('#home-hotspot-detail').textContent = 'This room has no authored interaction points.';
    $('#home-hotspot-actions').innerHTML = '';
    return;
  }
  $('#home-hotspot-name').textContent = selected.label;
  const feedback = neighbourHomeActionFeedback;
  $('#home-hotspot-detail').textContent = feedback && feedback.homeId === home.id && feedback.roomId === room.id && feedback.hotspotId === selected.id
    ? feedback.text
    : selected.description;
  const actions = $('#home-hotspot-actions');
  actions.innerHTML = '';
  for (const action of selected.actions) {
    const button = document.createElement('button');
    button.type = 'button';
    const actionFlag = ['neighbour-home-action', state.world.dayIndex, home.id, room.id, selected.id, action].join(':');
    const alreadyDone = state.flags.includes(actionFlag);
    const availableResidentIds = availableResidents.map(resident => resident.id);
    const missingResidents = getMissingNeighbourHomeActionResidents(selected, action, availableResidentIds);
    const unavailableReason = neighbourHomeActionRequiresResident(action) && availableResidents.length === 0
      ? 'No household member is free right now.'
      : missingResidents.length > 0
        ? 'A required household member is not available right now.'
        : '';
    button.textContent = action.toUpperCase() + (alreadyDone ? ' · DONE TODAY' : unavailableReason ? ' · UNAVAILABLE' : '');
    button.disabled = alreadyDone || Boolean(unavailableReason);
    if (unavailableReason) button.title = unavailableReason;
    button.addEventListener('click', () => performNeighbourHomeAction(action));
    actions.append(button);
  }
}

function materializeDueMeeraPlayerReply(saveChanges = true): boolean {
  const result = deliverDueMeeraPlayerReply(state.flags, state.world.dayIndex, state.world.periodIndex);
  if (!result.changed) return false;
  state.flags = result.flags;
  if (saveChanges) save(true);
  return true;
}

function isMeeraAroundAt(flags: readonly string[], dayIndex: number, periodIndex: number): boolean {
  return allScheduledPeople(WORLD_DAYS[dayIndex % WORLD_DAYS.length], WORLD_PERIODS[periodIndex], [...flags], dayIndex)
    .some(person => person.id === 'meera' && person.status === 'around');
}

function finalizeWorldTimeAdvance(): void {
  activeNeighbourVisit = synchronizeNeighbourHomeVisitDay(activeNeighbourVisit, state.world.dayIndex);
  // Materialise the new window even when the player stays inside a device or shop UI.
  recordAmbientSocialMemoriesForCurrentWindow(false);
  materializeDueMeeraPlayerReply();
}

function advanceWorldTimeWithinNeighbourHomeVisit(): void {
  state.world = advanceWorldTime(state.world);
  finalizeWorldTimeAdvance();
}

function performNeighbourHomeAction(action: NeighbourHomeAction): void {
  if (!activeNeighbourVisit) return;
  if (action === 'leave') { leaveNeighbourHomeVisit(); return; }
  const home = getNeighbourHome(activeNeighbourVisit.homeId);
  const room = getNeighbourRoom(activeNeighbourVisit.homeId, activeNeighbourVisit.roomId);
  const hotspot = room?.hotspots.find(item => item.id === selectedHomeHotspot);
  if (!home || !room || !hotspot) return;
  const homeLocation = NEIGHBOUR_HOME_LOCATIONS.find(item => item.homeId === home.id);
  const residents = homeLocation
    ? availableNeighbourHomeResidents(homeLocation).filter(resident => resident.homeRoomId === room.id)
    : [];
  const actionFlag = ['neighbour-home-action', state.world.dayIndex, home.id, room.id, hotspot.id, action].join(':');
  if (state.flags.includes(actionFlag)) { toast('You have already done that today.'); return; }
  const result = applyNeighbourHomeVisitAction(activeNeighbourVisit, room.id, hotspot.id, action, residents.map(resident => resident.id));
  if (!result.ok) {
    const message = result.reason === 'already-done'
      ? 'You have already spent time on that here.'
      : result.reason === 'resident-unavailable'
        ? 'Nobody is around to answer or talk just now. You can look around or come back at another time.'
        : result.reason === 'required-resident-unavailable'
          ? 'The household member needed for this interaction is not around just now. You can try again when they are home.'
          : 'That action is not available here.';
    toast(message);
    return;
  }
  activeNeighbourVisit = result.state;
  state.flags.push(actionFlag);
  if (result.storyFlag && !state.flags.includes(result.storyFlag)) state.flags.push(result.storyFlag);
  if (result.invited && !state.flags.includes('home-invited:' + home.id)) state.flags.push('home-invited:' + home.id);
  const residentName = residents[0]?.name ?? 'Someone from the household';
  const authoredResponse = result.responseText?.replace('{resident}', residentName);
  const title = action === 'talk' ? 'A conversation at ' + home.displayName : hotspot.label;
  const body = authoredResponse ?? (action === 'talk'
    ? 'You spend a little time talking with the household. The visit feels more familiar, but the home still has its own private spaces.'
    : action === 'knock'
      ? residentName + ' answers the door and welcomes you into the shared part of the house.'
      : action === 'look' || action === 'browse'
        ? hotspot.description
        : action === 'sit'
          ? 'You settle in at ' + hotspot.label.toLowerCase() + ' for a while.'
          : action === 'help'
            ? 'You lend a hand with ' + hotspot.label.toLowerCase() + '.'
            : action === 'play'
              ? 'You spend a little time playing at ' + hotspot.label.toLowerCase() + '.'
              : 'You spend a little time at ' + hotspot.label.toLowerCase() + '.');
  neighbourHomeActionFeedback = { homeId: home.id, roomId: room.id, hotspotId: hotspot.id, text: body };
  recordJournalEntry(action === 'talk' || action === 'knock' ? 'people' : 'activity', title, body, actionFlag);
  if (neighbourHomeActionConsumesTime(action)) {
    advanceWorldTimeWithinNeighbourHomeVisit();
    renderDailyLife();
  }
  save(true);
  if (action === 'knock') toast('The household welcomes you into the shared rooms.');
  else if (action === 'talk') toast('The household has invited you a little further inside.');
  else if (action === 'look' || action === 'browse') toast('You take a closer look.');
  renderHomeExploration();
}

function renderWardrobe(): void {
  const current = getWardrobeOutfit(state.wardrobe.equippedOutfitId);
  $('#wardrobe-current').textContent = current ? 'CURRENTLY WEARING · ' + current.name.toUpperCase() : 'CURRENT OUTFIT';
  const container = $('#wardrobe-outfits');
  container.innerHTML = '';
  for (const outfit of WARDROBE_OUTFITS) {
    const owned = state.wardrobe.ownedOutfitIds.includes(outfit.id);
    const equipped = state.wardrobe.equippedOutfitId === outfit.id;
    const card = document.createElement('article');
    card.className = 'wardrobe-outfit-card' + (equipped ? ' is-equipped' : '');
    const heading = document.createElement('div');
    heading.className = 'wardrobe-outfit-heading';
    const title = document.createElement('h3');
    title.textContent = outfit.name;
    const status = document.createElement('span');
    status.textContent = equipped ? 'CURRENT' : owned ? 'OWNED' : 'NOT OWNED';
    heading.append(title, status);
    const mood = document.createElement('p');
    mood.className = 'wardrobe-outfit-mood';
    mood.textContent = outfit.mood + ' · ' + outfit.palette;
    const description = document.createElement('p');
    description.textContent = outfit.description;
    const pieces = document.createElement('ul');
    for (const piece of outfit.pieces) {
      const item = document.createElement('li');
      item.textContent = piece;
      pieces.append(item);
    }
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'wardrobe-equip-button';
    action.disabled = !owned || equipped;
    action.textContent = equipped ? 'CURRENTLY WEARING' : owned ? 'WEAR THIS OUTFIT' : 'NOT OWNED';
    action.addEventListener('click', () => {
      const result = equipOwnedOutfit(state.wardrobe, outfit.id);
      if (!result.ok) {
        toast(result.reason === 'not-owned' ? 'You do not own that outfit.' : 'That outfit is unavailable.');
        return;
      }
      state.wardrobe = result.state;
      save(true);
      renderWardrobe();
      toast('Changed into ' + outfit.name + '.');
    });
    card.append(heading, mood, description, pieces, action);
    container.append(card);
  }
}

function openWardrobe(trigger: HTMLButtonElement): void {
  wardrobeReturnFocus = trigger;
  renderWardrobe();
  $('#wardrobe-modal').hidden = false;
  window.requestAnimationFrame(() => $('#wardrobe-modal button[data-close="wardrobe-modal"]').focus());
}

function closeWardrobe(): void {
  $('#wardrobe-modal').hidden = true;
  if (wardrobeReturnFocus?.isConnected) wardrobeReturnFocus.focus();
  wardrobeReturnFocus = null;
}

function performHomeAction(actionId: HomeHotspot['actions'][number]['id'], hotspot: HomeHotspot, trigger?: HTMLButtonElement): void {
  const room = getHomeRoom(selectedHomeRoom);
  if (actionId === 'display-photo') {
    const photo = getLatestPhonePhoto(state.flags);
    if (!photo) { toast('Save a photo with your phone camera first.'); return; }
    const current = getHomeKeepsake(state.flags, hotspot.id);
    if (current && isSameHomeKeepsakePhoto(current, photo)) { toast('This photo is already on display.'); return; }
    state.flags = replaceHomeKeepsake(state.flags, hotspot.id, photo);
    const response = 'You place a photo of ' + photo.title + ' on the cabinet beside the family photograph. ' + photo.caption;
    state.history.push(currentWorldDay(state.world) + ' · ' + currentWorldPeriod(state.world) + ' — ' + response);
    recordJournalEntry('personal', 'Keepsake displayed · ' + photo.title, response, 'home-keepsake:' + hotspot.id + ':' + photo.id);
    save(true);
    renderHomeExploration();
    toast('Photo placed beside the family photograph.');
    return;
  }
  if (actionId === 'inspect' && hotspot.id === 'bedroom-wardrobe') {
    if (trigger) openWardrobe(trigger);
    return;
  }

  if (actionId === 'inspect') {
    const flag = 'home-inspected:' + room.id + ':' + hotspot.id;
    if (!state.flags.includes(flag)) {
      state.flags.push(flag);
      state.history.push('At home — ' + hotspot.name + ': ' + hotspot.detail);
      recordJournalEntry('activity', hotspot.name, hotspot.detail);
      save(true);
    }
    toast('You take a closer look.');
    return;
  }

  if (actionId === 'computer') {
    $('#home-exploration-modal').hidden = true;
    openComputer();
    return;
  }
  if (actionId === 'cook') {
    $('#home-exploration-modal').hidden = true;
    const event = getPersonalActivityEvent('cook-something');
    if (event) openPersonalActivity(event);
    return;
  }

  if (actionId === 'phone') {
    $('#home-exploration-modal').hidden = true;
    openPhone();
    return;
  }

  if (actionId === 'sleep' && room.id === 'bedroom') {
    const periods = getPeriodsUntilMorning(state.world.periodIndex);
    if (periods === 0) {
      toast('You can sleep through to morning in the evening or at night.');
      return;
    }
    const sleepStartDayIndex = state.world.dayIndex;
    for (let index = 0; index < periods; index += 1) advanceWorldTimeWithinNeighbourHomeVisit();
    const response = 'You settle in for the night and wake to a new morning on ' + currentWorldDay(state.world) + '.';
    state.history.push('Candy — Slept until morning.');
    recordJournalEntry('activity', 'A night’s rest', response, 'sleep:' + sleepStartDayIndex);
    save(true);
    renderDailyLife();
    renderHomeExploration();
    return;
  }

  if (actionId === 'private-time' && room.id === 'bedroom') {
    $('#home-exploration-modal').hidden = true;
    const event = getPersonalActivityEvent('private-time');
    if (event) openPersonalActivity(event);
    return;
  }

  const day = currentWorldDay(state.world);
  const period = currentWorldPeriod(state.world);
  if (actionId === 'water') {
    const waterFlag = getHomePlantWaterFlag(hotspot.id, state.world.dayIndex);
    if (state.flags.includes(waterFlag)) {
      toast('You have already watered this plant today.');
      return;
    }
    state.flags.push(waterFlag);
    const response = describeHomeActionOutcome(actionId, hotspot);
    state.history.push(day + ' · ' + period + ' — ' + response);
    recordJournalEntry('activity', hotspot.name, response);
    advanceWorldTimeWithinNeighbourHomeVisit();
    save(true);
    renderDailyLife();
    renderHomeExploration();
    return;
  }
  const actionFlag = 'home-action:' + state.world.week + ':' + state.world.dayIndex + ':' + state.world.periodIndex + ':' + room.id + ':' + hotspot.id;
  if (state.flags.includes(actionFlag)) {
    toast('You have already spent a little time here this part of the day.');
    return;
  }
  state.flags.push(actionFlag);
  const response = describeHomeActionOutcome(actionId, hotspot);
  state.history.push(day + ' · ' + period + ' — ' + response);
  recordJournalEntry('activity', hotspot.name, response);
  advanceWorldTimeWithinNeighbourHomeVisit();
  save(true);
  renderDailyLife();
  renderHomeExploration();
}

function stopBattleArena(): void { if (battleStop) { battleStop(); battleStop = null; } activeBattleSurface = null; }

function renderComputerArcade(container: HTMLElement): void {
  if (tideboundStop) { tideboundStop(); tideboundStop = null; }
  stopBattleArena();
  container.innerHTML = '';
  const progress = getTideboundProgress(state.flags);
  const shell = document.createElement('section');
  shell.className = 'computer-arcade-library';
  shell.innerHTML = '<div class="computer-arcade-heading"><small>OFFLINE GAME LIBRARY</small><h3>Arcade</h3><p>Choose a game. Your progress stays in this save slot.</p></div><div class="computer-arcade-grid"><article class="computer-arcade-card"><span class="computer-arcade-tag">ACTION · BATTLE ROYALE</span><h4>Last Stand</h4><p>Drop into the arena, gather supplies and outlast eleven opponents.</p><button type="button" data-play-last-stand>PLAY LAST STAND</button></article><article class="computer-arcade-card"><span class="computer-arcade-tag">ADVENTURE · EXPLORATION</span><h4>Tidebound Trail</h4><p>Explore four coastal stages, collect signal markers, avoid tide hazards and reach the beacon.</p><p class="computer-arcade-progress">STAGE ' + progress.unlockedLevel + ' / ' + TIDEBOUND_LEVELS.length + ' UNLOCKED · ' + progress.completedLevels.length + ' CLEARED</p><button type="button" data-play-tidebound>PLAY TIDEBOUND TRAIL</button></article></div>';
  container.append(shell);
  shell.querySelector<HTMLButtonElement>('[data-play-last-stand]')!.addEventListener('click', () => renderBattleArena(container, true));
  shell.querySelector<HTMLButtonElement>('[data-play-tidebound]')!.addEventListener('click', () => renderComputerAdventure(container));
}

function renderComputerAdventure(container: HTMLElement, surface: 'computer' | 'phone' = 'computer'): void {
  if (tideboundStop) { tideboundStop(); tideboundStop = null; }
  activeTideboundSurface = surface;
  stopBattleArena();

  const showStageSelect = (): void => {
    const progress = getTideboundProgress(state.flags);
    container.innerHTML = '';
    const shell = document.createElement('section');
    shell.className = 'tidebound-library';
    const heading = document.createElement('div');
    heading.className = 'tidebound-heading';
    const kicker = document.createElement('small');
    kicker.textContent = 'OFFLINE COASTAL ADVENTURE';
    const title = document.createElement('h3');
    title.textContent = 'Tidebound Trail';
    const intro = document.createElement('p');
    intro.textContent = 'Explore each stretch of coast, collect three signal markers and reach the beacon. Avoid the tide pools; a dash can get you out of trouble.';
    heading.append(kicker, title, intro);
    shell.append(heading);

    const progressLine = document.createElement('p');
    progressLine.className = 'tidebound-progress-line';
    progressLine.textContent = progress.completedLevels.length + ' / ' + TIDEBOUND_LEVELS.length + ' stages cleared · ' + progress.totalMarkers + ' markers collected across ' + progress.runs + ' successful runs';
    shell.append(progressLine);

    const resume = document.createElement('button');
    resume.type = 'button';
    resume.className = 'tidebound-resume';
    resume.textContent = progress.runs ? 'RESUME STAGE ' + progress.lastLevel : 'START EXPEDITION';
    resume.addEventListener('click', () => startLevel(progress.lastLevel));
    shell.append(resume);

    const stageGrid = document.createElement('div');
    stageGrid.className = 'tidebound-stage-grid';
    for (const level of TIDEBOUND_LEVELS) {
      const card = document.createElement('article');
      card.className = 'tidebound-stage-card';
      const stageTitle = document.createElement('h4');
      stageTitle.textContent = '0' + level.id + ' · ' + level.name;
      const description = document.createElement('p');
      description.textContent = level.description;
      const best = document.createElement('small');
      best.textContent = progress.bestTimes[String(level.id)] === undefined
        ? (progress.completedLevels.includes(level.id) ? 'CLEARED' : 'NO RUN RECORDED')
        : 'BEST TIME · ' + Math.floor(progress.bestTimes[String(level.id)]) + 's';
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = level.id > progress.unlockedLevel;
      button.textContent = button.disabled ? 'LOCKED' : progress.completedLevels.includes(level.id) ? 'REPLAY STAGE' : 'PLAY STAGE';
      button.addEventListener('click', () => startLevel(level.id));
      card.append(stageTitle, description, best, button);
      stageGrid.append(card);
    }
    shell.append(stageGrid);
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'tidebound-back';
    back.textContent = surface === 'phone' ? 'BACK TO GAMES' : 'BACK TO ARCADE';
    back.addEventListener('click', () => surface === 'phone' ? renderPhoneGames(container) : renderComputerArcade(container));
    shell.append(back);
    container.append(shell);
  };

  const startLevel = (levelId: number): void => {
    state.flags = setTideboundLastLevel(state.flags, levelId);
    save(true);
    renderRun(levelId);
  };

  const renderRun = (levelId: number): void => {
    let gameState: TideboundState | null = createTideboundState(levelId);
    const level = TIDEBOUND_LEVELS.find(item => item.id === levelId);
    if (!gameState || !level) { showStageSelect(); return; }
    container.innerHTML = '';
    const shell = document.createElement('section');
    shell.className = 'tidebound-game-shell';
    shell.innerHTML = '<div class="tidebound-game-top"><div><small>COASTAL ADVENTURE · STAGE ' + level.id + '</small><h3>' + level.name + '</h3></div><div class="tidebound-game-actions"><button type="button" data-back-stages>STAGES</button><button type="button" data-back-arcade>EXIT GAME</button></div></div><div class="tidebound-game-hud"><span data-markers>0 / 3 MARKERS</span><span data-health>♥ ♥ ♥</span><span data-time>0s</span><span data-dash>DASH READY</span></div><div class="tidebound-canvas-wrap"><canvas width="800" height="480" aria-label="Tidebound Trail coastal adventure game"></canvas><div class="tidebound-overlay" hidden><div><strong data-overlay-title></strong><p data-overlay-copy></p><button type="button" data-overlay-primary></button><button type="button" data-overlay-back>STAGE SELECT</button></div></div></div><p class="tidebound-hint" data-hint></p><div class="tidebound-touch-controls"><div class="tidebound-dpad"><button type="button" data-direction="up" aria-label="Move up">▲</button><button type="button" data-direction="left" aria-label="Move left">◀</button><button type="button" data-direction="down" aria-label="Move down">▼</button><button type="button" data-direction="right" aria-label="Move right">▶</button></div><button type="button" class="tidebound-dash" data-dash>DASH</button></div><p class="tidebound-help">KEYBOARD: WASD / ARROWS TO MOVE · SHIFT OR SPACE TO DASH · TOUCH: DIRECTION PAD + DASH</p>';
    container.append(shell);
    const canvas = shell.querySelector<HTMLCanvasElement>('canvas')!;
    const ctx = canvas.getContext('2d');
    if (!ctx) { shell.textContent = 'This browser could not start the adventure canvas.'; return; }
    const markersHud = shell.querySelector<HTMLElement>('[data-markers]')!;
    const healthHud = shell.querySelector<HTMLElement>('[data-health]')!;
    const timeHud = shell.querySelector<HTMLElement>('[data-time]')!;
    const dashHud = shell.querySelector<HTMLElement>('[data-dash]')!;
    const hint = shell.querySelector<HTMLElement>('[data-hint]')!;
    const overlay = shell.querySelector<HTMLElement>('.tidebound-overlay')!;
    const overlayTitle = shell.querySelector<HTMLElement>('[data-overlay-title]')!;
    const overlayCopy = shell.querySelector<HTMLElement>('[data-overlay-copy]')!;
    const overlayPrimary = shell.querySelector<HTMLButtonElement>('[data-overlay-primary]')!;
    const overlayBack = shell.querySelector<HTMLButtonElement>('[data-overlay-back]')!;
    const keys = new Set<string>();
    const touchDirections = new Set<string>();
    let touchDash = false;
    let running = true;
    let last = performance.now();
    let frame = 0;

    const clearInput = (): void => { keys.clear(); touchDirections.clear(); touchDash = false; };
    const visibilityChange = (): void => { if (document.hidden) clearInput(); };
    const keydown = (event: KeyboardEvent): void => {
      const key = event.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
      keys.add(key);
    };
    const keyup = (event: KeyboardEvent): void => { keys.delete(event.key.toLowerCase()); };
    window.addEventListener('keydown', keydown);
    window.addEventListener('keyup', keyup);
    window.addEventListener('blur', clearInput);
    document.addEventListener('visibilitychange', visibilityChange);

    const stop = (): void => {
      if (!running) return;
      running = false;
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('keydown', keydown);
      window.removeEventListener('keyup', keyup);
      window.removeEventListener('blur', clearInput);
      document.removeEventListener('visibilitychange', visibilityChange);
      if (tideboundStop === stop) { tideboundStop = null; activeTideboundSurface = null; }
    };
    activeTideboundSurface = surface;
    tideboundStop = stop;

    for (const button of shell.querySelectorAll<HTMLButtonElement>('[data-direction], [data-dash]')) {
      const release = (): void => {
        const direction = button.dataset.direction;
        if (direction) touchDirections.delete(direction);
        if (button.hasAttribute('data-dash')) touchDash = false;
      };
      button.addEventListener('pointerdown', event => {
        event.preventDefault();
        const direction = button.dataset.direction;
        if (direction) touchDirections.add(direction);
        if (button.hasAttribute('data-dash')) touchDash = true;
        try { button.setPointerCapture(event.pointerId); } catch { /* Pointer capture is optional. */ }
      });
      button.addEventListener('pointerup', release);
      button.addEventListener('pointercancel', release);
      button.addEventListener('lostpointercapture', release);
    }

    shell.querySelector<HTMLButtonElement>('[data-back-stages]')!.addEventListener('click', () => { stop(); showStageSelect(); });
    shell.querySelector<HTMLButtonElement>('[data-back-arcade]')!.addEventListener('click', () => { stop(); surface === 'phone' ? renderPhoneGames(container) : renderComputerArcade(container); });
    overlayBack.addEventListener('click', () => { stop(); showStageSelect(); });

    const draw = (): void => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#183b49';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < level.map.length; y += 1) {
        for (let x = 0; x < level.map[y].length; x += 1) {
          const tile = level.map[y][x];
          const px = x * TIDEBOUND_TILE_SIZE;
          const py = y * TIDEBOUND_TILE_SIZE;
          if (tile === '#') {
            ctx.fillStyle = '#59645f';
            ctx.fillRect(px, py, TIDEBOUND_TILE_SIZE, TIDEBOUND_TILE_SIZE);
            ctx.strokeStyle = '#83908a';
            ctx.lineWidth = 2;
            ctx.strokeRect(px + 2, py + 2, TIDEBOUND_TILE_SIZE - 4, TIDEBOUND_TILE_SIZE - 4);
          } else {
            ctx.fillStyle = (x + y) % 2 ? '#d6c18e' : '#cdb783';
            ctx.fillRect(px, py, TIDEBOUND_TILE_SIZE, TIDEBOUND_TILE_SIZE);
            if (tile === 'H') {
              ctx.fillStyle = '#4a9a9b';
              ctx.beginPath(); ctx.arc(px + 20, py + 20, 15, 0, Math.PI * 2); ctx.fill();
              ctx.strokeStyle = '#b4e0d7'; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(px + 20, py + 20, 9, 0, Math.PI * 2); ctx.stroke();
            } else if (tile === 'M' && !gameState!.collectedMarkers.includes(x + ',' + y)) {
              ctx.fillStyle = '#f5d16e';
              ctx.beginPath(); ctx.arc(px + 20, py + 20, 10, 0, Math.PI * 2); ctx.fill();
              ctx.strokeStyle = '#fff1b7'; ctx.lineWidth = 3;
              ctx.beginPath(); ctx.arc(px + 20, py + 20, 15, 0, Math.PI * 2); ctx.stroke();
            } else if (tile === 'K' && !gameState!.collectedMedkits.includes(x + ',' + y)) {
              ctx.fillStyle = '#f6efe0';
              ctx.fillRect(px + 11, py + 11, 18, 18);
              ctx.fillStyle = '#b85d55';
              ctx.fillRect(px + 18, py + 13, 4, 14);
              ctx.fillRect(px + 13, py + 18, 14, 4);
            } else if (tile === 'E') {
              ctx.strokeStyle = '#e7a94e'; ctx.lineWidth = 4;
              ctx.beginPath(); ctx.arc(px + 20, py + 20, 15, 0, Math.PI * 2); ctx.stroke();
              ctx.fillStyle = '#fff0a9'; ctx.beginPath(); ctx.arc(px + 20, py + 20, 5, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
      }
      const p = gameState!.player;
      ctx.save();
      ctx.globalAlpha = p.invulnerable > 0 && Math.floor(gameState!.elapsed * 12) % 2 ? 0.45 : 1;
      ctx.fillStyle = '#276c78'; ctx.strokeStyle = '#e8f0d5'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f5df9b'; ctx.beginPath(); ctx.arc(p.x + 3, p.y - 2, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      markersHud.textContent = gameState!.collectedMarkers.length + ' / ' + level.requiredMarkers + ' MARKERS';
      healthHud.textContent = '♥ '.repeat(Math.max(0, p.health)) + '♡ '.repeat(Math.max(0, 3 - p.health));
      timeHud.textContent = Math.floor(gameState!.elapsed) + 's';
      dashHud.textContent = p.dashCooldown <= 0 ? 'DASH READY' : 'DASH ' + p.dashCooldown.toFixed(1) + 's';
      hint.textContent = gameState!.hint;
    };

    const finish = (): void => {
      stop();
      if (gameState!.won) {
        state.flags = recordTideboundClear(state.flags, levelId, Math.max(0.01, gameState!.elapsed), gameState!.collectedMarkers.length);
        save(true);
        overlayTitle.textContent = 'BEACON REACHED';
        overlayCopy.textContent = levelId < TIDEBOUND_LEVELS.length
          ? 'Stage cleared in ' + Math.floor(gameState!.elapsed) + ' seconds. The next stretch is unlocked.'
          : 'All four coastal stages are complete. Your best times are saved.';
        overlayPrimary.textContent = levelId < TIDEBOUND_LEVELS.length ? 'NEXT STAGE' : 'BACK TO STAGES';
        overlayPrimary.onclick = () => {
          if (levelId < TIDEBOUND_LEVELS.length) startLevel(levelId + 1);
          else showStageSelect();
        };
      } else {
        overlayTitle.textContent = 'RUN OVER';
        overlayCopy.textContent = 'The tide caught up with you. Your stage remains unlocked; give it another try.';
        overlayPrimary.textContent = 'RETRY STAGE';
        overlayPrimary.onclick = () => startLevel(levelId);
      }
      overlay.hidden = false;
    };

    const loop = (now: number): void => {
      if (!running) return;
      if ((surface === 'phone' && ($('#phone-modal').hidden || activePhoneTab !== 'games')) || (surface === 'computer' && ($('#computer-modal').hidden || activeComputerApp !== 'arcade'))) { stop(); return; }
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const input = {
        moveX: (keys.has('d') || keys.has('arrowright') || touchDirections.has('right') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') || touchDirections.has('left') ? 1 : 0),
        moveY: (keys.has('s') || keys.has('arrowdown') || touchDirections.has('down') ? 1 : 0) - (keys.has('w') || keys.has('arrowup') || touchDirections.has('up') ? 1 : 0),
        dash: keys.has('shift') || keys.has(' ') || touchDash
      };
      gameState = stepTideboundState(gameState!, input, dt);
      draw();
      if (gameState!.won || gameState!.failed) { finish(); return; }
      frame = requestAnimationFrame(loop);
    };
    draw();
    frame = requestAnimationFrame(loop);
  };

  showStageSelect();
}

function renderBattleArena(container: HTMLElement, desktop: boolean): void {
  stopBattleArena();
  activeBattleSurface = desktop ? 'computer' : 'phone';
  battleState = createBattleState((Date.now() ^ Math.floor(Math.random()*100000)) >>> 0);
  battleCompletionRecorded = false;
  const shell=document.createElement('section');shell.className='last-stand-shell'+(desktop?' is-desktop':'');
  shell.innerHTML='<div class="last-stand-top"><div><span class="last-stand-kicker">OFFLINE SURVIVAL ARENA</span><h3>LAST STAND</h3><p>12 drop in. Only one walks out.</p></div><div class="last-stand-alive"><strong data-alive>12</strong><span>ALIVE</span></div></div><div class="last-stand-hud"><span>♥ <b data-health>100</b></span><span>ARMOUR <b data-armour>0</b></span><span>ELIMS <b data-kills>0</b></span><span>⦿ <b data-ammo>12 / 48</b></span><span data-zone>ZONE 790m</span></div><div class="last-stand-canvas-wrap"><canvas class="last-stand-canvas" width="960" height="600" aria-label="Top-down survival battle arena"></canvas><div class="last-stand-overlay" data-overlay><strong>LAST STAND</strong><span>MOVE · LOOT · SURVIVE</span><button type="button" data-start>DROP INTO THE ARENA</button></div></div><div class="last-stand-message" data-message>Find supplies. Stay inside the safe zone.</div><div class="last-stand-controls"><div class="last-stand-mobile"><div class="last-stand-stick" data-stick><span></span></div><div class="last-stand-action-buttons"><button type="button" data-reload>↻ RELOAD</button><button type="button" class="last-stand-fire" data-fire>FIRE</button></div></div><div class="last-stand-desktop-help">WASD / ARROWS TO MOVE · MOUSE TO AIM · CLICK / SPACE TO FIRE · R TO RELOAD</div><button type="button" class="last-stand-new" data-restart>NEW MATCH</button><button type="button" class="last-stand-new" data-arcade-back>BACK TO ARCADE</button></div></section>';
  container.append(shell);
  const backToArcade = shell.querySelector<HTMLButtonElement>('[data-arcade-back]');
  if (backToArcade) {
    backToArcade.hidden = false;
    backToArcade.textContent = desktop ? 'BACK TO ARCADE' : 'BACK TO GAMES';
    backToArcade.addEventListener('click', () => { stopBattleArena(); desktop ? renderComputerArcade(container) : renderPhoneGames(container); });
  }
  const canvas=shell.querySelector('canvas')!,ctx=canvas.getContext('2d')!;
  const overlay=shell.querySelector<HTMLElement>('[data-overlay]')!,start=shell.querySelector<HTMLButtonElement>('[data-start]')!;
  const message=shell.querySelector<HTMLElement>('[data-message]')!;
  const hud={alive:shell.querySelector<HTMLElement>('[data-alive]')!,health:shell.querySelector<HTMLElement>('[data-health]')!,armour:shell.querySelector<HTMLElement>('[data-armour]')!,kills:shell.querySelector<HTMLElement>('[data-kills]')!,ammo:shell.querySelector<HTMLElement>('[data-ammo]')!,zone:shell.querySelector<HTMLElement>('[data-zone]')!};
  const input:BattleInput={moveX:0,moveY:0,aimX:1,aimY:0,fire:false};
  let running=false,last=0,raf=0,mouse={x:canvas.width/2,y:canvas.height/2},stickPointer=-1,firePointer=-1;
  const keys=new Set<string>();
  const setMessage=(value:string)=>{message.textContent=value;};
  const draw=()=>{
    const p=battleState.player,camX=p.x-canvas.width/2,camY=p.y-canvas.height/2;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#426d4c';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.save();ctx.translate(-camX,-camY);
    ctx.fillStyle='#5d7650';
    for(let x=0;x<1800;x+=90)for(let y=0;y<1200;y+=90){ctx.globalAlpha=((x/90+y/90)%2)*.06+.02;ctx.fillRect(x,y,88,88);}ctx.globalAlpha=1;
    ctx.strokeStyle='#a9c58a';ctx.lineWidth=4;ctx.setLineDash([15,12]);ctx.beginPath();ctx.arc(battleState.zoneX,battleState.zoneY,battleState.zoneRadius,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='#354e3c';for(let i=0;i<18;i++){const x=140+(i*271)%1500,y=100+(i*193)%1000;ctx.fillRect(x-30,y-22,60,44);ctx.strokeStyle='#8a9975';ctx.lineWidth=3;ctx.strokeRect(x-30,y-22,60,44);ctx.fillStyle='#354e3c';}
    for(const item of battleState.loot){ctx.fillStyle=item.kind==='medkit'?'#d8e8dc':item.kind==='rifle'?'#d8b16c':item.kind==='armour'?'#6eb3b2':'#e5d18c';ctx.beginPath();ctx.arc(item.x,item.y,11,0,Math.PI*2);ctx.fill();ctx.fillStyle='#17251b';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText(item.kind==='medkit'?'＋':item.kind==='rifle'?'R':item.kind==='armour'?'A':'•',item.x,item.y+4);}
    for(const bullet of battleState.bullets){ctx.fillStyle=bullet.owner===0?'#f9e2a0':'#ff9c76';ctx.beginPath();ctx.arc(bullet.x,bullet.y,4,0,Math.PI*2);ctx.fill();}
    const units=[...battleState.bots,p];for(const unit of units){if(!unit.alive)continue;ctx.save();ctx.translate(unit.x,unit.y);ctx.rotate(unit.angle);ctx.fillStyle=unit.id===0?'#e7d2a4':'#cf7868';ctx.strokeStyle=unit.id===0?'#fff0c8':'#5c2925';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,15,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#26342b';ctx.fillRect(3,-4,22,8);ctx.restore();if(unit.id!==0){ctx.fillStyle='#1d2a20';ctx.fillRect(unit.x-17,unit.y-27,34,5);ctx.fillStyle='#d97c69';ctx.fillRect(unit.x-17,unit.y-27,34*unit.hp/100,5);}}
    ctx.restore();
    // Fixed tactical radar: full-arena contacts remain visible as the camera follows the player.
    const radar=getBattleRadar(battleState),rw=154,rh=112,rx=canvas.width-rw-14,ry=14,pad=9;
    ctx.save();ctx.fillStyle='#101b17d9';ctx.strokeStyle='#d9c79b99';ctx.lineWidth=1.5;
    ctx.beginPath();ctx.roundRect(rx,ry,rw,rh,8);ctx.fill();ctx.stroke();
    ctx.fillStyle='#d9c79b';ctx.font='bold 9px system-ui';ctx.textAlign='left';ctx.fillText('TACTICAL RADAR',rx+pad,ry+13);
    const mx=rx+pad,my=ry+22,mw=rw-pad*2,mh=rh-31;
    ctx.strokeStyle='#a7b99455';ctx.lineWidth=1;ctx.strokeRect(mx,my,mw,mh);
    ctx.strokeStyle='#c9d7a8';ctx.setLineDash([4,3]);ctx.beginPath();ctx.ellipse(mx+radar.zone.x*mw,my+radar.zone.y*mh,radar.zone.radiusX*mw,radar.zone.radiusY*mh,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    for(const contact of radar.contacts){
      ctx.beginPath();ctx.arc(mx+contact.x*mw,my+contact.y*mh,contact.kind==='player'?4:contact.kind==='opponent'?2.8:2,0,Math.PI*2);
      ctx.fillStyle=contact.kind==='player'?'#fff0ad':contact.kind==='opponent'?'#ed8c79':contact.lootKind==='medkit'?'#d8e8dc':contact.lootKind==='rifle'?'#d8b16c':contact.lootKind==='armour'?'#6eb3b2':'#e5d18c';ctx.fill();
    }
    ctx.restore();
    const pct=Math.max(0,p.hp)/100;hud.health.textContent=String(Math.ceil(p.hp));hud.armour.textContent=String(Math.ceil(battleState.armour));hud.kills.textContent=String(battleState.kills);hud.ammo.textContent=battleState.ammo+' / '+battleState.reserve;hud.alive.textContent=String(battleAliveCount(battleState));hud.zone.textContent='ZONE '+Math.round(battleState.zoneRadius)+'m';
    if(battleState.messageTimer>0)setMessage(battleState.message);
    const healthColor=pct<.3?'#e47a6d':'#d8e8ca';hud.health.style.color=healthColor;
    if(battleState.ended){overlay.hidden=false;overlay.querySelector('strong')!.textContent=battleState.result==='victory'?'VICTORY':'ELIMINATED';overlay.querySelector('span')!.textContent=battleState.result==='victory'?'YOU ARE THE LAST ONE STANDING':'YOU SURVIVED '+Math.floor(battleState.elapsed)+' SECONDS';start.textContent='PLAY AGAIN';}
  };
  const aimAtNearest=()=>{const p=battleState.player;const target=battleState.bots.filter(b=>b.alive).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(target){input.aimX=target.x-p.x;input.aimY=target.y-p.y;}};
  const loop=(now:number)=>{if(!running)return;if((desktop&&$('#computer-modal').hidden)||(!desktop&&($('#phone-modal').hidden||activePhoneTab!=='games'))){stopBattleArena();return;}const dt=Math.min(.05,(now-last)/1000||0);last=now;
    if(desktop){
      input.moveX=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
      input.moveY=(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0);const rect=canvas.getBoundingClientRect(),wx=(mouse.x-rect.left)/rect.width*canvas.width,wy=(mouse.y-rect.top)/rect.height*canvas.height;input.aimX=wx-canvas.width/2;input.aimY=wy-canvas.height/2;}
    else if(input.fire&&Math.hypot(input.aimX,input.aimY)<.1)aimAtNearest();
    stepBattle(battleState,input,dt);
    if (battleState.ended && !battleCompletionRecorded) {
      battleCompletionRecorded = true;
      const summary = battleState.result === 'victory'
        ? 'Won Last Stand with ' + battleState.kills + ' eliminations.'
        : 'Played Last Stand for ' + Math.floor(battleState.elapsed) + ' seconds with ' + battleState.kills + ' eliminations.';
      state.history.push((desktop ? 'Computer' : 'Phone') + ' — Last Stand — ' + summary);
      recordJournalEntry('personal', 'Last Stand', summary);
      save(true);
    }
    draw();raf=requestAnimationFrame(loop);
  };
  const begin=()=>{if(running)return;overlay.hidden=true;running=true;last=performance.now();raf=requestAnimationFrame(loop);};
  start.addEventListener('click',()=>{if(battleState.ended){battleState=createBattleState((Date.now()^Math.floor(Math.random()*99999))>>>0);battleCompletionRecorded=false;}begin();});
  shell.querySelector('[data-restart]')!.addEventListener('click',()=>{running=false;cancelAnimationFrame(raf);battleState=createBattleState((Date.now()^Math.floor(Math.random()*99999))>>>0);battleCompletionRecorded=false;overlay.hidden=false;overlay.querySelector('strong')!.textContent='LAST STAND';overlay.querySelector('span')!.textContent='MOVE · LOOT · SURVIVE';start.textContent='DROP INTO THE ARENA';draw();});
  shell.querySelector('[data-reload]')!.addEventListener('click',()=>reloadBattleWeapon(battleState));
  const fire=shell.querySelector<HTMLButtonElement>('[data-fire]')!;
  fire.addEventListener('pointerdown',e=>{e.preventDefault();firePointer=e.pointerId;fire.setPointerCapture(e.pointerId);input.fire=true;aimAtNearest();});
  const stopFire=(e?:PointerEvent)=>{if(e&&e.pointerId!==firePointer)return;input.fire=false;firePointer=-1;};
  ['pointerup','pointercancel','lostpointercapture'].forEach(name=>fire.addEventListener(name,e=>stopFire(e as PointerEvent)));
  const stick=shell.querySelector<HTMLElement>('[data-stick]')!;
  stick.addEventListener('pointerdown',e=>{stickPointer=e.pointerId;stick.setPointerCapture(e.pointerId);});
  stick.addEventListener('pointermove',e=>{if(stickPointer!==e.pointerId)return;const r=stick.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/(r.width*.38),dy=(e.clientY-(r.top+r.height/2))/(r.height*.38);input.moveX=Math.max(-1,Math.min(1,dx));input.moveY=Math.max(-1,Math.min(1,dy));const knob=stick.querySelector<HTMLElement>('span')!;knob.style.transform='translate('+input.moveX*25+'px,'+input.moveY*25+'px)';});
  const endStick=(e?:PointerEvent)=>{if(e&&e.pointerId!==stickPointer)return;stickPointer=-1;input.moveX=0;input.moveY=0;stick.querySelector<HTMLElement>('span')!.style.transform='';};
  ['pointerup','pointercancel','lostpointercapture'].forEach(name=>stick.addEventListener(name,e=>endStick(e as PointerEvent)));
  const releaseControls=()=>{input.fire=false;firePointer=-1;keys.clear();endStick();};
  const visibilityChange=()=>{if(document.hidden)releaseControls();};
  window.addEventListener('blur',releaseControls);
  document.addEventListener('visibilitychange',visibilityChange);
  canvas.addEventListener('pointermove',e=>{mouse={x:e.clientX,y:e.clientY};});
  canvas.addEventListener('pointerdown',()=>{if(desktop){input.fire=true;}});const pointerUp=(e:PointerEvent)=>{if(desktop||e.pointerId===firePointer){input.fire=false;if(e.pointerId===firePointer)firePointer=-1;}};window.addEventListener('pointerup',pointerUp);
  const keyDown=(e:KeyboardEvent)=>{const key=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(key))e.preventDefault();keys.add(key);if(key==='r')reloadBattleWeapon(battleState);if(key===' '){input.fire=true;aimAtNearest();}};
  const keyUp=(e:KeyboardEvent)=>{const key=e.key.toLowerCase();keys.delete(key);if(key===' ')input.fire=false;};
  window.addEventListener('keydown',keyDown);window.addEventListener('keyup',keyUp);
  draw();
  battleStop=()=>{running=false;cancelAnimationFrame(raf);releaseControls();window.removeEventListener('blur',releaseControls);document.removeEventListener('visibilitychange',visibilityChange);window.removeEventListener('keydown',keyDown);window.removeEventListener('keyup',keyUp);window.removeEventListener('pointerup',pointerUp);};
}

function openComputer(): void {
  activeComputerApp = 'desktop';
  renderComputerDesktop();
  $('#computer-modal').hidden = false;
}

function renderComputerDesktop(): void {
  stopBattleArena();
  if (tideboundStop) { tideboundStop(); tideboundStop = null; }
  activeComputerTaskId = null;
  activeComputerApp = 'desktop';
  activeComputerNoteId = null;
  activeComputerFileId = null;
  activeComputerNotebookId = '';
  activeSpreadsheetId = '';
  selectedSpreadsheetCell = 'A1';
  $('#computer-app-view').hidden = true;
  $('#computer-desktop').hidden = false;
  $('#computer-back-button').hidden = true;
  $('#computer-status').textContent = 'DESKTOP · ' + currentWorldDay(state.world) + ' · ' + currentWorldPeriod(state.world);
  const desktop = $('#computer-desktop');
  desktop.innerHTML = '';
  const apps = [
    { id: 'workspace', title: 'WORKSPACE', detail: 'Search and organise your computer', icon: '▦' },
    { id: 'projects', title: 'PROJECTS', detail: 'Personal work and saved tasks', icon: '▤' },
    { id: 'freelance', title: 'WORK', detail: 'Small remote paid tasks', icon: '₹' },
    { id: 'browser', title: 'BROWSER', detail: 'Offline reading and references', icon: '◎' },
    { id: 'files', title: 'FILES', detail: 'Documents and local notes', icon: '▣' },
    { id: 'notes', title: 'NOTES', detail: 'Quick private notes', icon: '✎' },
    { id: 'notebooks', title: 'NOTEBOOKS', detail: 'Long-form notes and ideas', icon: '▥' },
    { id: 'spreadsheets', title: 'SPREADSHEETS', detail: 'Tables, plans and calculations', icon: '▦' },
    { id: 'email', title: 'EMAIL', detail: getComputerEmails(state.flags).filter(email => email.folder === 'inbox' && email.unread).length + ' unread · local mailbox', icon: '✉' },
    { id: 'harbour', title: 'HARBOUR DAYS', detail: 'Run a little seaside business', icon: '⚓' },
    { id: 'arcade', title: 'ARCADE', detail: 'Last Stand · offline survival arena', icon: '⚔' },
    { id: 'learning', title: 'LEARNING', detail: 'Offline courses and practical skills', icon: '⌑' }
  ] as const;
  for (const app of apps) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'computer-desktop-icon';
    const icon = document.createElement('strong');
    icon.textContent = app.icon;
    const title = document.createElement('span');
    title.textContent = app.title;
    const detail = document.createElement('small');
    detail.textContent = app.detail;
    button.append(icon, title, detail);
    button.addEventListener('click', () => openComputerApp(app.id));
    desktop.append(button);
  }
  const games = document.createElement('button');
  games.type = 'button';
  games.className = 'computer-desktop-icon';
  const gameIcon = document.createElement('strong');
  gameIcon.textContent = '▷';
  const gameTitle = document.createElement('span');
  gameTitle.textContent = 'GAMES';
  const gameDetail = document.createElement('small');
  gameDetail.textContent = 'Take a break';
  games.append(gameIcon, gameTitle, gameDetail);
  games.addEventListener('click', () => {
    $('#computer-modal').hidden = true;
    const event = getPersonalActivityEvent('gaming-time');
    if (event) openPersonalActivity(event);
  });
  desktop.append(games);
}

function openComputerApp(appId: 'workspace' | 'projects' | 'freelance' | 'browser' | 'files' | 'notes' | 'notebooks' | 'spreadsheets' | 'email' | 'harbour' | 'arcade' | 'learning', targetId?: string): void {
  activeComputerTaskId = appId === 'projects' ? targetId ?? null : null;
  activeComputerLearningTargetId = appId === 'learning' ? targetId ?? '' : '';
  activeComputerNotebookId = appId === 'notebooks' ? targetId ?? '' : '';
  activeSpreadsheetId = appId === 'spreadsheets' ? targetId ?? '' : '';
  if (appId === 'email') {
    selectedComputerMailId = targetId ?? '';
    editingComputerMailId = '';
    newComputerMailSeed = null;
    if (targetId) {
      const targetMail = getComputerEmails(state.flags).find(email => email.id === targetId);
      if (targetMail) {
        activeComputerMailFolder = targetMail.folder;
        if (targetMail.unread) {
          const read = updateComputerEmail(state.flags, targetId, email => ({ ...email, unread: false }));
          if (read.saved) { state.flags = read.flags; save(true); }
        }
      }
    }
  }
  if (appId !== 'notes') activeComputerNoteId = null;
  if (appId !== 'files') activeComputerFileId = null;
  activeComputerApp = appId;
  $('#computer-desktop').hidden = true;
  $('#computer-app-view').hidden = false;
  $('#computer-back-button').hidden = false;
  $('#computer-back-button').onclick = () => renderComputerDesktop();
  renderComputerApp();
}

function renderComputerApp(): void {
  if (activeComputerApp !== 'arcade' && tideboundStop) { tideboundStop(); tideboundStop = null; }
  const content = $('#computer-app-content');
  content.innerHTML = '';
  $('#computer-status').textContent = activeComputerApp.toUpperCase() + ' · ' + currentWorldDay(state.world) + ' · ' + currentWorldPeriod(state.world);
  if (activeComputerApp === 'workspace') renderComputerWorkspace(content);
  else if (activeComputerApp === 'projects') renderComputerProjects(content);
  else if (activeComputerApp === 'freelance') renderFreelanceWork(content);
  else if (activeComputerApp === 'browser') renderComputerBrowser(content);
  else if (activeComputerApp === 'files') renderComputerFiles(content);
  else if (activeComputerApp === 'notes') renderComputerNotes(content);
  else if (activeComputerApp === 'notebooks') renderComputerNotebooks(content);
  else if (activeComputerApp === 'spreadsheets') renderComputerSpreadsheets(content);
  else if (activeComputerApp === 'email') renderComputerEmail(content);
  else if (activeComputerApp === 'harbour') renderComputerHarbour(content);
  else if (activeComputerApp === 'arcade') renderComputerArcade(content);
  else if (activeComputerApp === 'learning') renderComputerLearning(content, activeComputerLearningTargetId);
}


function renderComputerWorkspace(container: HTMLElement): void {
  const heading = document.createElement('div');
  heading.className = 'computer-workspace-heading';
  const headingCopy = document.createElement('div');
  const eyebrow = document.createElement('small');
  eyebrow.textContent = 'YOUR COMPUTER · ONE PLACE TO PICK UP';
  const title = document.createElement('h3');
  title.textContent = 'Your workspace';
  const intro = document.createElement('p');
  intro.textContent = 'Find saved work, return to a tool or pick up where you left off.';
  headingCopy.append(eyebrow, title, intro);
  heading.append(headingCopy);
  container.append(heading);

  const searchPanel = document.createElement('section');
  searchPanel.className = 'computer-workspace-search';
  const searchLabel = document.createElement('label');
  searchLabel.textContent = 'SEARCH THIS COMPUTER';
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Search projects, articles, notes and files…';
  search.setAttribute('aria-label', 'Search this computer');
  const results = document.createElement('div');
  results.className = 'computer-workspace-results';
  searchPanel.append(searchLabel, search, results);
  container.append(searchPanel);

  const searchItems: WorkspaceSearchItem[] = [
    ...getWorkspaceTaskSearchItems(COMPUTER_TASKS, state.flags, getFreelanceTask(state.world.dayIndex), getFreelanceCompletionFlag(state.world.dayIndex)),
    ...COMPUTER_ARTICLES
      .filter(item => !item.requiresFlag || state.flags.includes(item.requiresFlag))
      .map(item => ({ id: 'article:' + item.id, title: item.title, detail: item.category + ' · ' + item.teaser, appId: 'browser' as const, keywords: 'article reading browser ' + item.body })),
    ...COMPUTER_FILES
      .filter(item => !item.requiresFlag || state.flags.includes(item.requiresFlag))
      .map(item => ({ id: 'authored-file:' + item.id, title: item.name, detail: item.kind + ' · ' + item.description, appId: 'files' as const, keywords: 'file document reference ' + item.content })),
    ...getComputerUserFiles(state.flags)
      .map(item => ({ id: 'personal-file:' + item.id, title: item.name, detail: (item.folder ?? 'Unfiled') + ' · ' + item.content.slice(0, 180), appId: 'files' as const, keywords: 'personal file document folder ' + (item.folder ?? 'Unfiled') + ' ' + item.content })),
    ...getComputerNotes(state.flags)
      .map(item => ({ id: 'note:' + item.id, title: item.title, detail: item.body.slice(0, 180), appId: 'notes' as const, keywords: 'personal note writing ' + item.body })),
    ...getComputerNotebooks(state.flags)
      .map(item => ({ id: 'notebook:' + item.id, title: item.title, detail: item.body.slice(0, 180) || 'Empty private notebook', appId: 'notebooks' as const, keywords: 'long-form notebook writing ' + item.body })),
    ...getSpreadsheets(state.flags)
      .map(item => ({ id: 'spreadsheet:' + item.id, title: item.title, detail: Object.keys(item.cells).length + ' filled cells', appId: 'spreadsheets' as const, keywords: 'spreadsheet workbook table calculation ' + Object.values(item.cells).join(' ') })),
    ...getComputerEmails(state.flags)
      .filter(item => item.folder !== 'trash')
      .map(item => ({ id: 'email:' + item.id, title: item.subject || '(no subject)', detail: (item.direction === 'incoming' ? item.from : 'To: ' + item.to) + ' · ' + item.folder, appId: 'email' as const, keywords: 'email mailbox message ' + item.from + ' ' + item.to + ' ' + item.body })),
    ...LEARNING_COURSES.flatMap(course => [
      { id: 'learning-course:' + course.id, title: course.title, detail: course.category + ' · ' + course.description, appId: 'learning' as const, keywords: 'learning course ' + course.category + ' ' + course.description },
      ...course.lessons.map(lesson => ({ id: 'learning-lesson:' + lesson.id, title: lesson.title, detail: course.title + ' · ' + lesson.duration, appId: 'learning' as const, keywords: 'learning lesson quiz ' + lesson.content.join(' ') }))
    ])
  ];

  const showResults = (query: string): void => {
    results.innerHTML = '';
    if (!query.trim()) {
      const hint = document.createElement('p');
      hint.className = 'computer-workspace-empty';
      hint.textContent = 'Search across available projects, offline reading, notes and documents.';
      results.append(hint);
      return;
    }
    const matches = searchWorkspaceItems(query, searchItems);
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'computer-workspace-empty';
      empty.textContent = 'No matching items. Try another word.';
      results.append(empty);
      return;
    }
    for (const item of matches) {
      const card = document.createElement('article');
      card.className = 'computer-workspace-result';
      const copy = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = item.title;
      const detail = document.createElement('p');
      detail.textContent = item.detail;
      const appLabel = document.createElement('small');
      appLabel.textContent = item.appId.toUpperCase();
      copy.append(title, detail, appLabel);
      const open = document.createElement('button');
      open.type = 'button';
      open.textContent = 'OPEN';
      open.addEventListener('click', () => {
        if (item.id.startsWith('project-task:')) openComputerApp('projects', item.id.slice('project-task:'.length));
        else if (item.id.startsWith('notebook:')) openComputerApp('notebooks', item.id.slice('notebook:'.length));
        else if (item.id.startsWith('spreadsheet:')) openComputerApp('spreadsheets', item.id.slice('spreadsheet:'.length));
        else if (item.id.startsWith('email:')) openComputerApp('email', item.id.slice('email:'.length));
        else if (item.id.startsWith('learning-course:')) openComputerApp('learning', 'course:' + item.id.slice('learning-course:'.length));
        else if (item.id.startsWith('learning-lesson:')) openComputerApp('learning', 'lesson:' + item.id.slice('learning-lesson:'.length));
        else openComputerApp(item.appId);
      });
      card.append(copy, open);
      results.append(card);
    }
  };
  search.addEventListener('input', () => showResults(search.value));
  showResults('');

  const toolsHeading = document.createElement('h3');
  toolsHeading.className = 'computer-workspace-section-title';
  toolsHeading.textContent = 'Your tools';
  container.append(toolsHeading);
  const tools = document.createElement('div');
  tools.className = 'computer-workspace-tools';
  const pinned = getWorkspacePinnedAppIds(state.flags);
  const orderedApps = [...WORKSPACE_APPS].sort((a, b) => Number(pinned.includes(b.id)) - Number(pinned.includes(a.id)));
  for (const app of orderedApps) {
    const card = document.createElement('article');
    card.className = 'computer-workspace-tool' + (pinned.includes(app.id) ? ' is-pinned' : '');
    const title = document.createElement('strong');
    title.textContent = app.title;
    const detail = document.createElement('p');
    detail.textContent = app.detail;
    const actions = document.createElement('div');
    actions.className = 'computer-workspace-tool-actions';
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = 'OPEN';
    open.addEventListener('click', () => openComputerApp(app.id));
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.textContent = pinned.includes(app.id) ? 'UNPIN' : 'PIN';
    pin.setAttribute('aria-pressed', String(pinned.includes(app.id)));
    pin.addEventListener('click', () => {
      state.flags = toggleWorkspacePin(state.flags, app.id);
      save(true);
      renderComputerApp();
    });
    actions.append(open, pin);
    card.append(title, detail, actions);
    tools.append(card);
  }
  container.append(tools);

  const recentHeading = document.createElement('h3');
  recentHeading.className = 'computer-workspace-section-title';
  recentHeading.textContent = 'Recent activity';
  container.append(recentHeading);
  const recent = state.history.filter(entry => entry.startsWith('Computer —') || entry.startsWith('Computer browser —')).slice(-6).reverse();
  if (!recent.length) {
    const empty = document.createElement('p');
    empty.className = 'computer-workspace-empty';
    empty.textContent = 'Your computer activity will appear here as you use it.';
    container.append(empty);
  } else {
    const list = document.createElement('ul');
    list.className = 'computer-workspace-recent';
    for (const entry of recent) {
      const item = document.createElement('li');
      item.textContent = entry;
      list.append(item);
    }
    container.append(list);
  }
}

function renderComputerHarbour(container: HTMLElement, surface: 'computer' | 'phone' = 'computer'): void {
  const prefix = 'harbour-days-state:';
  const stored = state.flags.find(flag => flag.startsWith(prefix));
  let sim = stored
    ? (() => { try { return normaliseHarbourState(JSON.parse(decodeURIComponent(stored.slice(prefix.length)))); } catch { return createHarbourState(); } })()
    : createHarbourState();
  const persist = (): void => {
    state.flags = state.flags.filter(flag => !flag.startsWith(prefix));
    state.flags.push(prefix + encodeURIComponent(JSON.stringify(sim)));
    save(true);
  };

  if (surface === 'phone') container.innerHTML = '';

  if (surface === 'phone') {
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'phone-harbour-back';
    back.textContent = '← BACK TO GAMES';
    back.setAttribute('aria-label', 'Back to phone Games library');
    back.addEventListener('click', () => renderPhoneGames(container));
    container.append(back);
  }

  const heading = document.createElement('div');
  heading.className = 'harbour-game-heading';
  const headingCopy = document.createElement('div');
  const eyebrow = document.createElement('small');
  eyebrow.textContent = surface === 'phone' ? 'PHONE GAME · MANAGEMENT SIMULATION' : 'COMPUTER GAME · MANAGEMENT SIMULATION';
  const title = document.createElement('h2');
  title.textContent = 'Harbour Days';
  const description = document.createElement('p');
  description.textContent = 'Build a little seaside café into the favourite stop along the coast.';
  headingCopy.append(eyebrow, title, description);
  const mark = document.createElement('span');
  mark.className = 'harbour-game-mark';
  mark.textContent = '⚓';
  heading.append(headingCopy, mark);
  container.append(heading);

  const dashboard = document.createElement('div');
  dashboard.className = 'harbour-game-dashboard';
  container.append(dashboard);

  const render = (): void => {
    dashboard.innerHTML = '';
    const stats = document.createElement('div');
    stats.className = 'harbour-game-stats';
    const values: [string, string][] = [
      ['CASH', '₹' + sim.cash.toLocaleString('en-IN')],
      ['REPUTATION', sim.reputation + '/100'],
      ['SUPPLIES', String(sim.stock)],
      ['DAY', String(sim.day)]
    ];
    for (const [label, value] of values) {
      const card = document.createElement('div');
      card.className = 'harbour-game-stat';
      const small = document.createElement('small');
      small.textContent = label;
      const strong = document.createElement('strong');
      strong.textContent = value;
      card.append(small, strong);
      stats.append(card);
    }
    dashboard.append(stats);

    const forecastPanel = document.createElement('section');
    forecastPanel.className = 'harbour-game-forecast';
    const forecastTitle = document.createElement('strong');
    forecastTitle.textContent = 'Next opening · demand forecast';
    const forecastText = document.createElement('p');
    const forecastHint = document.createElement('small');
    const updateForecast = (): void => {
      const forecast = getHarbourForecast(sim);
      forecastText.textContent = forecast.visitors + ' likely visitors · ' + forecast.stockNeeded
        + ' portions recommended · ' + (forecast.stockGap > 0
          ? forecast.stockGap + ' more portions needed'
          : 'current stock should cover demand');
      forecastHint.textContent = forecast.promotion
        ? 'Today’s promotion is included in the estimate.'
        : 'Forecast updates when you change price, stock, reputation or promotion.';
    };
    updateForecast();
    forecastPanel.append(forecastTitle, forecastText, forecastHint);
    dashboard.append(forecastPanel);

    const work = document.createElement('section');
    work.className = 'harbour-game-panel';
    const workTitle = document.createElement('h3');
    workTitle.textContent = 'Today at the counter';
    const intro = document.createElement('p');
    intro.textContent = 'Set your menu price, prepare enough supplies and decide whether to promote the café before opening.';
    work.append(workTitle, intro);

    const priceRow = document.createElement('label');
    priceRow.className = 'harbour-game-price';
    const priceLabel = document.createElement('span');
    priceLabel.textContent = 'Menu price per order';
    const priceValue = document.createElement('strong');
    priceValue.textContent = '₹' + sim.price;
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '35';
    slider.max = '100';
    slider.step = '5';
    slider.value = String(sim.price);
    slider.setAttribute('aria-label', 'Menu price per order');
    slider.addEventListener('input', () => {
      sim = setHarbourPrice(sim, Number(slider.value));
      priceValue.textContent = '₹' + sim.price;
      updateForecast();
      persist();
    });
    priceRow.append(priceLabel, priceValue, slider);
    work.append(priceRow);

    const actions = document.createElement('div');
    actions.className = 'harbour-game-actions';
    const restock10 = document.createElement('button');
    restock10.type = 'button';
    restock10.textContent = 'RESTOCK 10 · ₹80';
    restock10.disabled = sim.cash < 80 || sim.stock > 190;
    restock10.addEventListener('click', () => { sim = restockHarbour(sim, 10); persist(); render(); });
    const restock20 = document.createElement('button');
    restock20.type = 'button';
    restock20.textContent = 'RESTOCK 20 · ₹150';
    restock20.disabled = sim.cash < 150 || sim.stock > 180;
    restock20.addEventListener('click', () => { sim = restockHarbour(sim, 20); persist(); render(); });
    const promotion = document.createElement('button');
    promotion.type = 'button';
    promotion.className = sim.marketing ? 'is-selected' : '';
    promotion.textContent = sim.marketing ? 'PROMOTION ON · ₹90' : 'PROMOTE TODAY · ₹90';
    promotion.disabled = !sim.marketing && sim.cash < 90;
    promotion.setAttribute('aria-pressed', String(sim.marketing));
    promotion.addEventListener('click', () => { sim = { ...sim, marketing: !sim.marketing }; persist(); render(); });
    actions.append(restock10, restock20, promotion);
    work.append(actions);

    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'harbour-game-open';
    open.textContent = 'OPEN FOR THE DAY';
    open.addEventListener('click', () => { sim = openHarbourDay(sim); persist(); render(); });
    work.append(open);
    dashboard.append(work);

    const upgrades = document.createElement('section');
    upgrades.className = 'harbour-game-panel';
    const upgradesTitle = document.createElement('h3');
    upgradesTitle.textContent = 'Improve the café';
    const upgradesIntro = document.createElement('p');
    upgradesIntro.textContent = 'Permanent improvements cost business funds but change future days.';
    upgrades.append(upgradesTitle, upgradesIntro);
    const grid = document.createElement('div');
    grid.className = 'harbour-game-upgrades';
    for (const item of HARBOUR_UPGRADES) {
      const card = document.createElement('article');
      card.className = 'harbour-game-upgrade';
      const name = document.createElement('strong');
      name.textContent = item.name;
      const detail = document.createElement('p');
      detail.textContent = item.description;
      const buy = document.createElement('button');
      buy.type = 'button';
      buy.textContent = sim.upgrades.includes(item.id) ? 'OWNED' : 'UPGRADE · ₹' + item.cost;
      buy.disabled = sim.upgrades.includes(item.id) || sim.cash < item.cost;
      buy.addEventListener('click', () => { sim = buyHarbourUpgrade(sim, item.id); persist(); render(); });
      card.append(name, detail, buy);
      grid.append(card);
    }
    upgrades.append(grid);
    dashboard.append(upgrades);

    const report = document.createElement('section');
    report.className = 'harbour-game-panel harbour-game-report';
    const reportTitle = document.createElement('h3');
    reportTitle.textContent = 'Business ledger';
    report.append(reportTitle);
    if (sim.lastReport) {
      const row = sim.lastReport;
      const summary = document.createElement('p');
      summary.textContent = 'Day ' + row.day + ' · ' + row.note;
      report.append(summary);
      const ledger = document.createElement('div');
      ledger.className = 'harbour-game-ledger';
      const entries: [string, string | number][] = [
        ['Visitors', row.visitors], ['Orders served', row.served], ['Revenue', '₹' + row.revenue],
        ['Expenses', '₹' + row.expenses], ['Net result', (row.profit >= 0 ? '+' : '') + '₹' + row.profit],
        ['Reputation', (row.reputationChange >= 0 ? '+' : '') + row.reputationChange]
      ];
      for (const [label, value] of entries) {
        const line = document.createElement('div');
        const key = document.createElement('span');
        key.textContent = label;
        const val = document.createElement('strong');
        val.textContent = String(value);
        line.append(key, val);
        ledger.append(line);
      }
      report.append(ledger);
    } else {
      const empty = document.createElement('p');
      empty.textContent = 'Your first opening day is waiting. Stock the counter and see how the coast responds.';
      report.append(empty);
    }
    dashboard.append(report);

    if (sim.reports.length > 1) {
      const historyPanel = document.createElement('section');
      historyPanel.className = 'harbour-game-panel harbour-game-history';
      const historyTitle = document.createElement('h3');
      historyTitle.textContent = 'Recent business days';
      historyPanel.append(historyTitle);
      const historyList = document.createElement('div');
      historyList.className = 'harbour-game-history-list';
      for (const item of [...sim.reports].reverse()) {
        const row = document.createElement('div');
        row.className = 'harbour-game-history-row';
        const day = document.createElement('span');
        day.textContent = 'DAY ' + item.day;
        const served = document.createElement('span');
        served.textContent = item.served + '/' + item.visitors + ' served';
        const profit = document.createElement('strong');
        profit.textContent = (item.profit >= 0 ? '+' : '') + '₹' + item.profit;
        profit.className = item.profit >= 0 ? 'is-positive' : 'is-negative';
        row.append(day, served, profit);
        historyList.append(row);
      }
      historyPanel.append(historyList);
      dashboard.append(historyPanel);
    }

    const note = document.createElement('small');
    note.className = 'harbour-game-footnote';
    note.textContent = surface === 'phone'
      ? 'Your café business is shared with the computer version. Its cash and upgrades do not affect your neighbourhood wallet or story progress.'
      : 'This is a self-contained computer game. Its business cash and upgrades do not affect your neighbourhood wallet or story progress.';
    dashboard.append(note);
  };
  render();
}

function renderComputerProjects(container: HTMLElement): void {
  const heading = document.createElement('h3');
  heading.textContent = 'Personal projects';
  const intro = document.createElement('p');
  intro.textContent = 'Small things you can return to when you have a little time. Finished tasks stay finished.';
  container.append(heading, intro);
  const availableTasks = COMPUTER_TASKS.filter(item => !item.requiresFlag || state.flags.includes(item.requiresFlag));
  const orderedTasks = activeComputerTaskId ? [...availableTasks].sort((a, b) => Number(b.id === activeComputerTaskId) - Number(a.id === activeComputerTaskId)) : availableTasks;
  for (const task of orderedTasks) {
    const isWorkspaceTarget = task.id === activeComputerTaskId;
    const card = document.createElement('article');
    card.className = 'computer-content-card' + (isWorkspaceTarget ? ' is-workspace-target' : '');
    if (isWorkspaceTarget) card.setAttribute('aria-current', 'true');
    const title = document.createElement('strong');
    title.textContent = task.title;
    const detail = document.createElement('p');
    detail.textContent = task.description;
    const done = state.flags.includes(task.completionFlag);
    const action = document.createElement('button');
    action.type = 'button';
    action.textContent = done ? 'COMPLETED' : 'WORK ON THIS · USES THIS PART OF THE DAY';
    action.disabled = done;
    action.addEventListener('click', () => {
      if (state.flags.includes(task.completionFlag)) return;
      state.flags.push(task.completionFlag);
      state.history.push('Computer — ' + task.title + '.');
      recordJournalEntry('personal', task.title, task.description);
      advanceWorldTimeWithinNeighbourHomeVisit();
      save(true);
      renderComputerApp();
    });
    if (isWorkspaceTarget) {
      const source = document.createElement('small');
      source.textContent = 'OPENED FROM WORKSPACE SEARCH';
      card.append(title, detail, source, action);
    } else card.append(title, detail, action);
    container.append(card);
  }
}

function renderFreelanceWork(container: HTMLElement): void {
  const heading = document.createElement('h3');
  heading.textContent = 'Small remote jobs';
  const intro = document.createElement('p');
  intro.textContent = 'A modest noticeboard of one-off digital tasks. Work through the short brief at your own pace; submit when the task is ready and payment goes straight into your wallet.';
  container.append(heading, intro);

  const task = getFreelanceTask(state.world.dayIndex);
  if (!task) return;
  const completedFlag = getFreelanceCompletionFlag(state.world.dayIndex);
  if (!completedFlag) return;

  const card = document.createElement('article');
  card.className = 'computer-content-card freelance-task-card';
  const title = document.createElement('strong');
  title.textContent = task.title;
  const detail = document.createElement('p');
  detail.textContent = task.description;
  const payment = document.createElement('p');
  payment.className = 'freelance-payment';
  payment.textContent = 'Payment on submission · ₹' + task.payout.toLocaleString('en-IN');

  const done = state.flags.includes(completedFlag);
  const progress = getFreelanceTaskProgress(task, state.world.dayIndex, state.flags);
  const progressLabel = document.createElement('p');
  progressLabel.className = 'freelance-progress';
  progressLabel.textContent = done
    ? 'TASK SUBMITTED · PAYMENT RECEIVED'
    : progress.completed + ' OF ' + progress.total + ' WORK STEPS COMPLETE';
  const steps = document.createElement('ol');
  steps.className = 'freelance-task-steps';
  for (const step of task.steps) {
    const item = document.createElement('li');
    const copy = document.createElement('div');
    const stepTitle = document.createElement('strong');
    stepTitle.textContent = step.title;
    const stepDetail = document.createElement('p');
    stepDetail.textContent = step.detail;
    copy.append(stepTitle, stepDetail);
    const flag = getFreelanceStepFlag(state.world.dayIndex, task.id, step.id);
    const stepDone = !!flag && state.flags.includes(flag);
    const stepButton = document.createElement('button');
    stepButton.type = 'button';
    stepButton.className = 'freelance-step-button';
    stepButton.textContent = stepDone ? 'DONE' : 'MARK COMPLETE';
    stepButton.disabled = done || stepDone || !flag;
    stepButton.addEventListener('click', () => {
      if (!flag || state.flags.includes(flag) || state.flags.includes(completedFlag)) return;
      state.flags.push(flag);
      save(true);
      renderComputerApp();
    });
    item.className = stepDone ? 'is-complete' : '';
    item.append(copy, stepButton);
    steps.append(item);
  }

  const action = document.createElement('button');
  action.type = 'button';
  action.className = 'freelance-submit-button';
  action.textContent = done
    ? 'COMPLETED · PAYMENT RECEIVED'
    : progress.isComplete
      ? 'SUBMIT TASK · USES THIS PART OF THE DAY'
      : 'FINISH THE WORK STEPS TO SUBMIT';
  action.disabled = done || !progress.isComplete;
  action.addEventListener('click', () => {
    if (state.flags.includes(completedFlag)) return;
    const currentProgress = getFreelanceTaskProgress(task, state.world.dayIndex, state.flags);
    if (!currentProgress.isComplete) return;
    const nextEconomy = recordIncome(state.economy, task.payout, 'Remote work: ' + task.title);
    if (nextEconomy === state.economy) return;
    state.economy = nextEconomy;
    state.flags.push(completedFlag);
    state.history.push('Computer — completed ' + task.title + ' and received ₹' + task.payout + '.');
    recordJournalEntry('personal', 'Remote work · ' + task.title, task.description + ' Payment received: ₹' + task.payout + '.');
    advanceWorldTimeWithinNeighbourHomeVisit();
    save(true);
    renderStoreEconomy();
    renderComputerApp();
  });
  card.append(title, detail, payment, progressLabel, steps, action);
  container.append(card);
}


function renderComputerLearning(container: HTMLElement, targetId = ''): void {
  const heading = document.createElement('h3');
  heading.textContent = 'Learning centre';
  const intro = document.createElement('p');
  intro.textContent = 'Short offline courses with lessons and quick quizzes. Browse and read at your own pace; completing a lesson uses this part of the day.';
  container.append(heading, intro);
  if (targetId.startsWith('lesson:')) {
    renderComputerLearningLesson(container, targetId.slice('lesson:'.length));
    return;
  }
  if (targetId.startsWith('course:')) {
    renderComputerLearningCourse(container, targetId.slice('course:'.length));
    return;
  }
  const completedIds = LEARNING_COURSES.flatMap(course => course.lessons.filter(lesson => state.flags.includes('learning-lesson-complete:' + lesson.id)).map(lesson => lesson.id));
  for (const course of LEARNING_COURSES) {
    const progress = getLearningCourseProgress(course.id, completedIds);
    if (!progress) continue;
    const card = document.createElement('article');
    card.className = 'computer-content-card learning-course-card';
    const title = document.createElement('strong');
    title.textContent = course.title;
    const category = document.createElement('small');
    category.textContent = course.category + ' · ' + course.level;
    const detail = document.createElement('p');
    detail.textContent = course.description;
    const progressText = document.createElement('small');
    progressText.className = 'learning-progress-label';
    progressText.textContent = progress.finished ? 'COURSE COMPLETE' : progress.completed + ' OF ' + progress.total + ' LESSONS COMPLETE';
    const track = document.createElement('div');
    track.className = 'learning-progress-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', course.title + ' progress');
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', String(progress.total));
    track.setAttribute('aria-valuenow', String(progress.completed));
    const fill = document.createElement('span');
    fill.style.width = progress.percentage + '%';
    track.append(fill);
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = progress.finished ? 'REVIEW COURSE' : 'OPEN COURSE';
    open.addEventListener('click', () => renderComputerLearningCourse(container, course.id));
    card.append(title, category, detail, progressText, track, open);
    container.append(card);
  }
}

function renderComputerLearningCourse(container: HTMLElement, courseId: string): void {
  const course = getLearningCourse(courseId);
  if (!course) { renderComputerLearning(container); return; }
  container.innerHTML = '';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = '← ALL COURSES';
  back.addEventListener('click', () => renderComputerLearning(container));
  const heading = document.createElement('h3');
  heading.textContent = course.title;
  const intro = document.createElement('p');
  intro.textContent = course.description + ' Complete the short quiz at the end of each lesson to record your progress.';
  container.append(back, heading, intro);
  for (const lesson of course.lessons) {
    const done = state.flags.includes('learning-lesson-complete:' + lesson.id);
    const card = document.createElement('article');
    card.className = 'computer-content-card learning-lesson-card';
    const title = document.createElement('strong');
    title.textContent = lesson.title;
    const detail = document.createElement('small');
    detail.textContent = lesson.duration + ' · ' + (done ? 'COMPLETED' : 'LESSON & QUIZ');
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = done ? 'REVIEW LESSON' : 'START LESSON';
    open.addEventListener('click', () => renderComputerLearningLesson(container, lesson.id));
    card.append(title, detail, open);
    container.append(card);
  }
}

function renderComputerLearningLesson(container: HTMLElement, lessonId: string): void {
  const found = getLearningLesson(lessonId);
  if (!found) { renderComputerLearning(container); return; }
  const { course, lesson } = found;
  const completedFlag = 'learning-lesson-complete:' + lesson.id;
  const completed = state.flags.includes(completedFlag);
  container.innerHTML = '';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = '← BACK TO COURSE';
  back.addEventListener('click', () => renderComputerLearningCourse(container, course.id));
  const heading = document.createElement('h3');
  heading.textContent = lesson.title;
  const duration = document.createElement('small');
  duration.className = 'learning-lesson-duration';
  duration.textContent = lesson.duration + ' · ' + course.category;
  container.append(back, heading, duration);
  for (const paragraph of lesson.content) {
    const text = document.createElement('p');
    text.className = 'learning-lesson-copy';
    text.textContent = paragraph;
    container.append(text);
  }
  const quizHeading = document.createElement('h4');
  quizHeading.textContent = 'QUICK KNOWLEDGE CHECK';
  const form = document.createElement('form');
  form.className = 'learning-quiz';
  const feedback = document.createElement('div');
  feedback.className = 'learning-quiz-feedback';
  feedback.setAttribute('aria-live', 'polite');
  for (const [index, question] of lesson.questions.entries()) {
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = (index + 1) + '. ' + question.prompt;
    fieldset.append(legend);
    for (const [optionIndex, option] of question.options.entries()) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'learning-' + lesson.id + '-' + question.id;
      input.value = String(optionIndex);
      input.disabled = completed;
      label.append(input, document.createTextNode(option));
      fieldset.append(label);
    }
    form.append(fieldset);
  }
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.textContent = completed ? 'LESSON ALREADY COMPLETED' : 'CHECK ANSWERS';
  submit.disabled = completed;
  form.append(submit);
  if (completed) {
    const status = document.createElement('p');
    status.className = 'learning-complete-note';
    status.textContent = 'This lesson is saved as complete. You can revisit the material any time.';
    feedback.append(status);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (state.flags.includes(completedFlag)) return;
    const answers: number[] = [];
    for (const question of lesson.questions) {
      const selected = form.querySelector<HTMLInputElement>('input[name="learning-' + lesson.id + '-' + question.id + '"]:checked');
      if (!selected) { toast('Answer every question before checking.'); return; }
      answers.push(Number(selected.value));
    }
    const result = evaluateLearningQuiz(lesson.id, answers);
    if (!result) return;
    feedback.innerHTML = '';
    for (const item of result.feedback) {
      const note = document.createElement('p');
      note.className = item.correct ? 'learning-answer-correct' : 'learning-answer-review';
      note.textContent = (item.correct ? '✓ Correct. ' : 'Review this one. ') + item.explanation;
      feedback.append(note);
    }
    const score = document.createElement('strong');
    score.className = 'learning-quiz-score';
    score.textContent = result.correct + ' / ' + result.total + ' CORRECT';
    feedback.prepend(score);
    if (!result.passed) {
      const retry = document.createElement('p');
      retry.textContent = 'You need all answers correct to complete the lesson. Review the notes and try again.';
      feedback.append(retry);
      return;
    }
    submit.disabled = true;
    submit.textContent = 'QUIZ PASSED';
    const finish = document.createElement('button');
    finish.type = 'button';
    finish.className = 'learning-finish-button';
    finish.textContent = 'COMPLETE LESSON · USES THIS PART OF THE DAY';
    finish.addEventListener('click', () => {
      if (state.flags.includes(completedFlag)) return;
      state.flags.push(completedFlag);
      state.history.push('Computer — Learning: completed “' + lesson.title + '”.');
      recordJournalEntry('personal', 'Learning · ' + lesson.title, lesson.content.join(' '));
      const nextCompleted = course.lessons.every(item => item.id === lesson.id || state.flags.includes('learning-lesson-complete:' + item.id));
      if (nextCompleted && !state.flags.includes('learning-course-complete:' + course.id)) {
        state.flags.push('learning-course-complete:' + course.id);
        state.history.push('Computer — Learning: completed the ' + course.title + ' course.');
      }
      advanceWorldTimeWithinNeighbourHomeVisit();
      save(true);
      $('#computer-status').textContent = 'LEARNING · ' + currentWorldDay(state.world) + ' · ' + currentWorldPeriod(state.world);
      renderComputerLearningCourse(container, course.id);
      if (nextCompleted) toast('Course completed. Well done!');
      else toast('Lesson saved. Nice work!');
    });
    feedback.append(finish);
  });
  container.append(quizHeading, form, feedback);
}

function renderComputerNotes(container: HTMLElement): void {
  let notes = getComputerNotes(state.flags);
  if (hasLegacyComputerNote(state.flags)) {
    state.flags = replaceComputerNotes(state.flags, notes);
    save(true);
    notes = getComputerNotes(state.flags);
  }
  const heading = document.createElement('h3');
  heading.textContent = 'Personal notes';
  const intro = document.createElement('p');
  intro.textContent = 'A private notebook on this computer. Keep separate notes for ideas, reminders and things worth remembering.';
  container.append(heading, intro);

  if (activeComputerNoteId === null) {
    const create = document.createElement('button');
    create.type = 'button';
    create.textContent = 'NEW NOTE';
    create.disabled = notes.length >= MAX_COMPUTER_NOTES;
    create.addEventListener('click', () => {
      activeComputerNoteId = 'new';
      renderComputerApp();
    });
    container.append(create);
    const limit = document.createElement('small');
    limit.className = 'computer-notes-status';
    limit.textContent = notes.length + ' OF ' + MAX_COMPUTER_NOTES + ' NOTES';
    container.append(limit);
    if (!notes.length) {
      const empty = document.createElement('p');
      empty.className = 'phone-empty';
      empty.textContent = 'No notes yet. Create one when you have something to keep.';
      container.append(empty);
    }
    for (const note of notes) {
      const card = document.createElement('article');
      card.className = 'computer-content-card';
      const title = document.createElement('strong');
      title.textContent = note.title;
      const preview = document.createElement('p');
      preview.textContent = note.body.slice(0, 180) + (note.body.length > 180 ? '…' : '');
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.textContent = 'OPEN NOTE';
      edit.addEventListener('click', () => {
        activeComputerNoteId = note.id;
        renderComputerApp();
      });
      card.append(title, preview, edit);
      container.append(card);
    }
    return;
  }

  const isNew = activeComputerNoteId === 'new';
  const existing = isNew ? undefined : notes.find(note => note.id === activeComputerNoteId);
  if (!isNew && !existing) {
    activeComputerNoteId = null;
    renderComputerNotes(container);
    return;
  }
  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.className = 'computer-notes-title';
  titleInput.maxLength = MAX_COMPUTER_NOTE_TITLE_LENGTH;
  titleInput.placeholder = 'Note title';
  titleInput.value = existing?.title ?? '';
  const editor = document.createElement('textarea');
  editor.className = 'computer-notes-editor';
  editor.maxLength = MAX_COMPUTER_NOTE_BODY_LENGTH;
  editor.rows = 9;
  editor.placeholder = 'Write something down…';
  editor.value = existing?.body ?? '';
  const status = document.createElement('small');
  status.className = 'computer-notes-status';
  status.textContent = existing ? 'PRIVATE NOTE · SAVED ON THIS DEVICE' : 'NEW PRIVATE NOTE';
  const actions = document.createElement('div');
  actions.className = 'computer-notes-actions';
  const saveButton = document.createElement('button');
  saveButton.type = 'button';
  saveButton.textContent = 'SAVE NOTE';
  saveButton.addEventListener('click', () => {
    const title = titleInput.value.trim();
    const body = editor.value.trim();
    if (!title) { toast('Give this note a title first.'); titleInput.focus(); return; }
    if (!body) { toast('Write something before saving.'); editor.focus(); return; }
    const now = Date.now();
    let id = existing?.id ?? 'note-' + now.toString(36);
    let suffix = 1;
    while (!existing && notes.some(note => note.id === id)) id = 'note-' + now.toString(36) + '-' + suffix++;
    const updated: ComputerNote = { id, title, body, updatedAt: now };
    const next = existing
      ? notes.map(note => note.id === existing.id ? updated : note)
      : [...notes, updated];
    if (!existing && next.length > MAX_COMPUTER_NOTES) { toast('This notebook is full.'); return; }
    state.flags = replaceComputerNotes(state.flags, next);
    state.history.push(existing ? 'Computer — Updated a private note.' : 'Computer — Created a private note.');
    recordJournalEntry('personal', existing ? 'Updated a computer note' : 'Created a computer note', 'A private note was saved on the computer.');
    save(true);
    activeComputerNoteId = null;
    renderComputerApp();
    toast('Note saved on the computer.');
  });
  const cancelButton = document.createElement('button');
  cancelButton.type = 'button';
  cancelButton.textContent = 'BACK TO NOTES';
  cancelButton.addEventListener('click', () => {
    activeComputerNoteId = null;
    renderComputerApp();
  });
  actions.append(saveButton, cancelButton);
  if (existing) {
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'DELETE NOTE';
    deleteButton.addEventListener('click', () => {
      state.flags = replaceComputerNotes(state.flags, notes.filter(note => note.id !== existing.id));
      state.history.push('Computer — Deleted a private note.');
      recordJournalEntry('personal', 'Deleted a computer note', 'A private note was removed from the computer.');
      save(true);
      activeComputerNoteId = null;
      renderComputerApp();
      toast('Note deleted.');
    });
    actions.append(deleteButton);
  }
  container.append(titleInput, editor, status, actions);
}
function renderComputerBrowser(container: HTMLElement): void {
  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = 'Harbour Web';
  const intro = document.createElement('p');
  intro.textContent = 'Browse a small collection of local websites. Everything is stored on this computer, so the pages work offline.';
  container.append(heading, intro);

  const searchForm = document.createElement('form');
  searchForm.className = 'computer-browser-search';
  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.placeholder = 'Search local websites and pages…';
  searchInput.setAttribute('aria-label', 'Search local websites and pages');
  const searchButton = document.createElement('button');
  searchButton.type = 'submit';
  searchButton.textContent = 'SEARCH';
  const results = document.createElement('div');
  results.className = 'computer-browser-results';
  searchForm.append(searchInput, searchButton);
  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const query = searchInput.value.trim();
    results.innerHTML = '';
    if (!query) {
      const hint = document.createElement('p');
      hint.textContent = 'Type a topic to search the local web.';
      results.append(hint);
      return;
    }
    const matches = searchComputerWeb(query);
    const label = document.createElement('small');
    label.textContent = matches.length + ' RESULT' + (matches.length === 1 ? '' : 'S') + ' FOR “' + query.toUpperCase() + '”';
    results.append(label);
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.textContent = 'No local pages matched that search. Try a broader word such as nature, learning or photography.';
      results.append(empty);
      return;
    }
    for (const page of matches) appendComputerWebPageCard(results, page.id);
  });
  container.append(searchForm, results);

  const directoryHeading = document.createElement('h4');
  directoryHeading.textContent = 'LOCAL WEBSITES';
  container.append(directoryHeading);
  for (const site of COMPUTER_WEBSITES) {
    const card = document.createElement('article');
    card.className = 'computer-content-card';
    const title = document.createElement('strong');
    title.textContent = site.name;
    const address = document.createElement('small');
    address.textContent = site.address + ' · ' + site.category;
    const detail = document.createElement('p');
    detail.textContent = site.description;
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = 'VISIT WEBSITE';
    open.addEventListener('click', () => renderComputerWebsite(container, site.id));
    card.append(title, address, detail, open);
    container.append(card);
  }

  const savedHeading = document.createElement('h4');
  savedHeading.textContent = 'SAVED READING';
  container.append(savedHeading);
  for (const article of COMPUTER_ARTICLES.filter(item => !item.requiresFlag || state.flags.includes(item.requiresFlag))) {
    const card = document.createElement('article');
    card.className = 'computer-content-card';
    const title = document.createElement('strong');
    title.textContent = article.title;
    const category = document.createElement('small');
    category.textContent = article.category;
    const teaser = document.createElement('p');
    teaser.textContent = article.teaser;
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = state.flags.includes('computer-browser-read:' + article.id) ? 'OPEN AGAIN' : 'READ ARTICLE';
    open.addEventListener('click', () => renderComputerArticle(container, article));
    card.append(title, category, teaser, open);
    container.append(card);
  }
}

function appendComputerWebPageCard(container: HTMLElement, pageId: string): void {
  const page = getComputerWebPage(pageId);
  if (!page) return;
  const site = getComputerWebsite(page.siteId);
  const card = document.createElement('article');
  card.className = 'computer-content-card';
  const title = document.createElement('strong');
  title.textContent = page.title;
  const category = document.createElement('small');
  category.textContent = (site?.name ?? 'LOCAL WEB') + ' · ' + page.category;
  const teaser = document.createElement('p');
  teaser.textContent = page.teaser;
  const open = document.createElement('button');
  open.type = 'button';
  open.textContent = 'OPEN PAGE';
  open.addEventListener('click', () => renderComputerWebPage(container, pageId));
  card.append(title, category, teaser, open);
  container.append(card);
}

function renderComputerWebsite(container: HTMLElement, siteId: string): void {
  const site = getComputerWebsite(siteId);
  if (!site) return;
  if (siteId === 'townline-social') {
    renderComputerSocialSite(container);
    return;
  }
  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = site.name;
  const address = document.createElement('small');
  address.textContent = '⌁ ' + site.address + ' · ' + site.category;
  const intro = document.createElement('p');
  intro.textContent = site.description;
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK TO WEB HOME';
  back.addEventListener('click', () => renderComputerBrowser(container));
  container.append(heading, address, intro, back);
  for (const pageId of site.pageIds) appendComputerWebPageCard(container, pageId);
}


function renderComputerSocialSite(container: HTMLElement): void {
  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = 'Townline';
  const address = document.createElement('small');
  address.textContent = '⌁ townline.local · NEIGHBOURHOOD NETWORK';
  const intro = document.createElement('p');
  intro.textContent = 'Updates from people you know, with the same posts, profiles and saved activity as the phone.';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK TO WEB HOME';
  back.addEventListener('click', () => renderComputerBrowser(container));
  container.append(heading, address, intro, back);

  const availableLegacy = neighbourhoodPosts.filter(post => state.flags.includes(post.requiresFlag));
  const availableAuthored = getPublishedSocialFeedPosts(state.flags);
  const playerPosts = getPlayerSocialFeedPosts(state.flags);
  let markedSeen = false;
  for (const post of [...availableLegacy, ...availableAuthored]) {
    const seenFlag = 'phone-feed-seen:' + post.id;
    if (!state.flags.includes(seenFlag)) {
      state.flags.push(seenFlag);
      markedSeen = true;
    }
  }
  if (markedSeen) save(true);

  const toolbar = document.createElement('div');
  toolbar.className = 'computer-social-toolbar';
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Search posts and people…';
  search.setAttribute('aria-label', 'Search Townline posts and people');
  const people = document.createElement('button');
  people.type = 'button';
  people.textContent = 'PEOPLE';
  people.addEventListener('click', () => renderComputerSocialDirectory(container));
  const ownProfile = document.createElement('button');
  ownProfile.type = 'button';
  ownProfile.textContent = 'YOUR PROFILE';
  ownProfile.addEventListener('click', () => renderComputerSocialProfile(container, PLAYER_SOCIAL_PROFILE_ID));
  toolbar.append(search, people, ownProfile);
  container.append(toolbar);

  const composer = document.createElement('form');
  composer.className = 'computer-social-composer';
  const composerLabel = document.createElement('label');
  composerLabel.textContent = 'SHARE A SMALL UPDATE';
  const composerInput = document.createElement('textarea');
  composerInput.maxLength = 240;
  composerInput.rows = 2;
  composerInput.placeholder = 'A small thing you noticed today…';
  composerInput.setAttribute('aria-label', 'Write a Townline update');
  const composerNote = document.createElement('small');
  composerNote.textContent = 'Saved only in this game slot. Residents do not receive these updates or reply automatically.';
  const composerSubmit = document.createElement('button');
  composerSubmit.type = 'submit';
  composerSubmit.textContent = 'POST UPDATE';
  composer.addEventListener('submit', event => {
    event.preventDefault();
    const nextFlags = createPlayerSocialFeedPost(state.flags, composerInput.value, state.world.dayIndex, currentPhoneReminderPeriod());
    if (!nextFlags) {
      toast('Write a short update of up to 240 characters. Your local feed can hold 20 updates.');
      return;
    }
    state.flags = nextFlags;
    state.history.push('Townline — saved a personal update to the shared local feed.');
    recordJournalEntry('people', 'Your Townline feed', 'You saved a personal update to the shared local feed.');
    save(true);
    renderComputerSocialSite(container);
    toast('Update saved to Townline and your phone.');
  });
  composer.append(composerLabel, composerInput, composerNote, composerSubmit);
  container.append(composer);

  const feed = document.createElement('div');
  feed.className = 'computer-social-feed';
  const cards: HTMLElement[] = [];
  const addPost = (post: {
    id: string; authorId: string; authorName: string; role: string; body: string; stamp: string;
    authored?: boolean; playerOwned?: boolean;
  }): void => {
    const card = document.createElement('article');
    card.className = 'computer-content-card computer-social-post';
    card.dataset.computerSocialPost = post.id;
    const searchText = [post.authorName, post.role, post.body].join(' ').toLocaleLowerCase();
    card.dataset.searchText = searchText;
    const postHeader = document.createElement('header');
    postHeader.className = 'computer-social-post-header';
    const author = document.createElement('button');
    author.type = 'button';
    author.className = 'computer-social-author';
    author.textContent = post.authorName;
    author.addEventListener('click', () => renderComputerSocialProfile(container, post.authorId));
    const stamp = document.createElement('small');
    stamp.textContent = post.stamp;
    postHeader.append(author, stamp);
    const role = document.createElement('small');
    role.textContent = post.role;
    const body = document.createElement('p');
    body.textContent = post.body;
    card.append(postHeader, role, body);

    if (post.playerOwned) {
      const local = document.createElement('small');
      local.className = 'computer-social-local-note';
      local.textContent = 'LOCAL TO THIS SAVE · SHARED WITH YOUR PHONE';
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'DELETE POST';
      remove.addEventListener('click', () => {
        state.flags = removePlayerSocialFeedPost(state.flags, post.id);
        save(true);
        renderComputerSocialSite(container);
      });
      card.append(local, remove);
    } else {
      const likeFlag = 'phone-liked:' + post.id;
      const like = document.createElement('button');
      like.type = 'button';
      like.className = 'computer-social-like';
      const refreshLike = (): void => {
        const liked = state.flags.includes(likeFlag);
        like.textContent = liked ? '♥ LIKED' : '♡ LIKE';
        like.setAttribute('aria-pressed', String(liked));
      };
      refreshLike();
      like.addEventListener('click', () => {
        if (state.flags.includes(likeFlag)) state.flags = state.flags.filter(flag => flag !== likeFlag);
        else {
          state.flags.push(likeFlag);
          state.history.push('Townline — liked ' + post.authorName + '’s post.');
          recordJournalEntry('people', 'Townline', 'You liked a post by ' + post.authorName + '.');
        }
        save(true);
        renderComputerSocialSite(container);
      });
      card.append(like);

      if (post.authored) {
        const authoredPost = availableAuthored.find(item => item.id === post.id);
        const visibleComments = authoredPost ? getVisibleSocialFeedComments(authoredPost, state.flags, state.relationships) : [];
        if (visibleComments.length) {
          const comments = document.createElement('div');
          comments.className = 'computer-social-comments';
          const commentsHeading = document.createElement('small');
          commentsHeading.textContent = 'NEIGHBOUR COMMENTS';
          comments.append(commentsHeading);
          for (const comment of visibleComments) {
            const item = document.createElement('article');
            item.className = 'computer-social-comment';
            const commentAuthor = document.createElement('strong');
            commentAuthor.textContent = comment.authorName;
            const commentBody = document.createElement('p');
            commentBody.textContent = comment.body;
            item.append(commentAuthor, commentBody);
            comments.append(item);
          }
          card.append(comments);
        }
      }
      const recipientId = 'social-post-' + post.id;
      for (const message of getPlayerPhoneMessages(state.flags, recipientId)) {
        const item = document.createElement('article');
        item.className = 'computer-social-comment is-player-comment';
        const commentAuthor = document.createElement('strong');
        commentAuthor.textContent = 'You · ' + WORLD_DAYS[message.dayIndex % WORLD_DAYS.length] + ' · ' + message.period;
        const commentBody = document.createElement('p');
        commentBody.textContent = message.body;
        item.append(commentAuthor, commentBody);
        card.append(item);
      }
      const commentForm = document.createElement('form');
      commentForm.className = 'computer-social-comment-form';
      const commentInput = document.createElement('textarea');
      commentInput.maxLength = PLAYER_PHONE_MESSAGE_MAX_LENGTH;
      commentInput.rows = 2;
      commentInput.placeholder = 'Write a local comment…';
      commentInput.setAttribute('aria-label', 'Comment on ' + post.authorName + '’s post');
      const commentSubmit = document.createElement('button');
      commentSubmit.type = 'submit';
      commentSubmit.textContent = 'POST COMMENT';
      commentForm.addEventListener('submit', event => {
        event.preventDefault();
        const result = createPlayerPhoneMessage(state.flags, recipientId, post.authorName, commentInput.value, getObjectiveDayIndex(), currentPhoneReminderPeriod());
        if (!result) {
          toast('Your comment is empty or too long.');
          return;
        }
        state.flags = result.flags;
        state.history.push('Townline — commented on ' + post.authorName + '’s post.');
        recordJournalEntry('people', 'Comment on ' + post.authorName + '’s Townline post', result.message.body);
        save(true);
        renderComputerSocialSite(container);
        toast('Comment saved to Townline and your phone.');
      });
      commentForm.append(commentInput, commentSubmit);
      card.append(commentForm);
    }
    cards.push(card);
    feed.append(card);
  };

  for (const post of playerPosts) {
    addPost({
      id: post.id, authorId: PLAYER_SOCIAL_PROFILE_ID, authorName: 'You',
      role: 'YOUR UPDATE · LOCAL TO THIS SAVE',
      stamp: formatWorldDate(getWorldDate({ ...state.world, dayIndex: post.dayIndex }), false).toUpperCase() + ' · ' + post.period,
      body: post.body, playerOwned: true
    });
  }
  for (const post of availableAuthored) {
    const stamp = getSocialFeedPublicationStamp(state.flags, post.id);
    addPost({
      id: post.id, authorId: post.authorId, authorName: post.authorName, role: post.role,
      stamp: stamp ? formatWorldDate(getWorldDate({ ...state.world, dayIndex: stamp.dayIndex }), false).toUpperCase() + ' · ' + stamp.period : 'NEIGHBOURHOOD FEED',
      body: post.body, authored: true
    });
  }
  for (const post of availableLegacy) {
    const profileId = getPhoneSocialProfileIdByName(post.author) ?? '';
    addPost({
      id: post.id, authorId: profileId, authorName: post.author, role: post.role,
      stamp: post.day, body: post.body
    });
  }
  if (!cards.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = 'No neighbourhood updates are available yet. As you meet residents, their posts appear here.';
    feed.append(empty);
  }
  search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase();
    for (const card of cards) card.hidden = !!query && !(card.dataset.searchText ?? '').includes(query);
  });
  container.append(feed);
  const footer = document.createElement('p');
  footer.className = 'computer-social-footnote';
  footer.textContent = 'Townline is an offline story space. Resident posts follow what you have learned in the story; your own updates and comments stay local to this save.';
  container.append(footer);
}

function renderComputerSocialDirectory(container: HTMLElement): void {
  container.innerHTML = '';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK TO TOWNLINE';
  back.addEventListener('click', () => renderComputerSocialSite(container));
  const heading = document.createElement('h3');
  heading.textContent = 'People on Townline';
  const directory = document.createElement('div');
  directory.className = 'computer-social-directory';
  const ids = new Set<string>();
  for (const post of getPublishedSocialFeedPosts(state.flags)) {
    ids.add(post.authorId);
    for (const comment of getVisibleSocialFeedComments(post, state.flags, state.relationships)) ids.add(comment.authorId);
  }
  for (const post of neighbourhoodPosts.filter(item => state.flags.includes(item.requiresFlag))) {
    const id = getPhoneSocialProfileIdByName(post.author);
    if (id) ids.add(id);
  }
  for (const id of PHONE_SOCIAL_PROFILES.map(profile => profile.id).filter(profileId => ids.has(profileId))) {
    const profile = getPhoneSocialProfile(id);
    if (!profile) continue;
    const button = document.createElement('button');
    button.type = 'button';
    const name = document.createElement('strong');
    name.textContent = profile.name;
    const role = document.createElement('small');
    role.textContent = profile.role;
    button.append(name, role);
    button.addEventListener('click', () => renderComputerSocialProfile(container, id));
    directory.append(button);
  }
  const player = document.createElement('button');
  player.type = 'button';
  const playerName = document.createElement('strong');
  playerName.textContent = 'Your profile';
  const playerRole = document.createElement('small');
  playerRole.textContent = 'Your saved updates';
  player.append(playerName, playerRole);
  player.addEventListener('click', () => renderComputerSocialProfile(container, PLAYER_SOCIAL_PROFILE_ID));
  directory.append(player);
  container.append(back, heading, directory);
}

function renderComputerSocialProfile(container: HTMLElement, profileId: string): void {
  const profile = getPhoneSocialProfile(profileId);
  if (!profile) {
    toast('That Townline profile is not available.');
    renderComputerSocialSite(container);
    return;
  }
  container.innerHTML = '';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK TO TOWNLINE';
  back.addEventListener('click', () => renderComputerSocialSite(container));
  const heading = document.createElement('h3');
  heading.textContent = profile.name;
  const role = document.createElement('small');
  role.textContent = profile.role;
  const bio = document.createElement('p');
  bio.textContent = profile.bio;
  const privacy = document.createElement('p');
  privacy.className = 'computer-social-footnote';
  privacy.textContent = profileId === PLAYER_SOCIAL_PROFILE_ID
    ? 'Your updates are local to this save and are not delivered to neighbours.'
    : 'This profile shows only authored posts already available in your story.';
  container.append(back, heading, role, bio, privacy);
  const posts: Array<{ id: string; body: string; stamp: string; role: string; playerOwned?: boolean }> = [];
  if (profileId === PLAYER_SOCIAL_PROFILE_ID) {
    for (const post of getPlayerSocialFeedPosts(state.flags)) {
      posts.push({ id: post.id, body: post.body, role: 'YOUR UPDATE · LOCAL TO THIS SAVE', stamp: formatWorldDate(getWorldDate({ ...state.world, dayIndex: post.dayIndex }), false).toUpperCase() + ' · ' + post.period, playerOwned: true });
    }
  } else {
    for (const post of neighbourhoodPosts.filter(item => state.flags.includes(item.requiresFlag) && getPhoneSocialProfileIdByName(item.author) === profileId)) {
      posts.push({ id: post.id, body: post.body, role: post.role, stamp: post.day });
    }
    for (const post of getPublishedSocialFeedPosts(state.flags).filter(item => item.authorId === profileId)) {
      const stamp = getSocialFeedPublicationStamp(state.flags, post.id);
      posts.push({ id: post.id, body: post.body, role: post.role, stamp: stamp ? formatWorldDate(getWorldDate({ ...state.world, dayIndex: stamp.dayIndex }), false).toUpperCase() + ' · ' + stamp.period : 'NEIGHBOURHOOD FEED' });
    }
  }
  if (!posts.length) {
    const empty = document.createElement('p');
    empty.className = 'phone-empty';
    empty.textContent = profileId === PLAYER_SOCIAL_PROFILE_ID ? 'You have not shared an update in this save yet.' : 'No posts from this neighbour are visible yet.';
    container.append(empty);
  }
  for (const post of posts) {
    const card = document.createElement('article');
    card.className = 'computer-content-card computer-social-profile-post';
    const meta = document.createElement('small');
    meta.textContent = post.role + ' · ' + post.stamp;
    const body = document.createElement('p');
    body.textContent = post.body;
    card.append(meta, body);
    if (post.playerOwned) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'DELETE POST';
      remove.addEventListener('click', () => {
        state.flags = removePlayerSocialFeedPost(state.flags, post.id);
        save(true);
        renderComputerSocialProfile(container, profileId);
      });
      card.append(remove);
    }
    container.append(card);
  }
}

function renderComputerWebPage(container: HTMLElement, pageId: string): void {
  if (pageId === 'townline-feed') {
    renderComputerSocialSite(container);
    return;
  }
  const page = getComputerWebPage(pageId);
  if (!page) return;
  const site = getComputerWebsite(page.siteId);
  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = page.title;
  const address = document.createElement('small');
  address.textContent = (site?.address ?? 'harbourweb.local') + ' / ' + page.id;
  const category = document.createElement('small');
  category.textContent = page.category;
  const body = document.createElement('p');
  body.className = 'computer-reading-text';
  body.textContent = page.body;
  const readFlag = 'computer-web-read:' + page.id;
  const alreadyRead = state.flags.includes(readFlag);
  const finish = document.createElement('button');
  finish.type = 'button';
  finish.textContent = alreadyRead ? 'READ · OPEN AGAIN ANYTIME' : 'SAVE TO READING HISTORY · USES THIS PART OF THE DAY';
  finish.disabled = alreadyRead;
  finish.addEventListener('click', () => {
    if (state.flags.includes(readFlag)) return;
    state.flags.push(readFlag);
    state.history.push('Computer browser — Read “' + page.title + '”.');
    recordJournalEntry('personal', page.title, page.body);
    advanceWorldTimeWithinNeighbourHomeVisit();
    save(true);
    renderComputerApp();
  });
  const relatedHeading = document.createElement('h4');
  relatedHeading.textContent = 'YOU MIGHT ALSO LIKE';
  const home = document.createElement('button');
  home.type = 'button';
  home.textContent = 'WEB HOME';
  home.addEventListener('click', () => renderComputerBrowser(container));
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK TO ' + (site?.name ?? 'WEBSITE').toUpperCase();
  back.addEventListener('click', () => renderComputerWebsite(container, page.siteId));
  container.append(heading, address, category, body, finish, relatedHeading);
  for (const relatedId of page.relatedPageIds ?? []) appendComputerWebPageCard(container, relatedId);
  container.append(back, home);
}

function renderComputerArticle(container: HTMLElement, article: typeof COMPUTER_ARTICLES[number]): void {
  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = article.title;
  const category = document.createElement('small');
  category.textContent = article.category;
  const body = document.createElement('p');
  body.className = 'computer-reading-text';
  body.textContent = article.body;
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK TO ARTICLES';
  back.addEventListener('click', () => renderComputerBrowser(container));
  const readFlag = 'computer-browser-read:' + article.id;
  const finish = document.createElement('button');
  finish.type = 'button';
  finish.textContent = state.flags.includes(readFlag) ? 'ALREADY READ' : 'FINISH READING · USES THIS PART OF THE DAY';
  finish.disabled = state.flags.includes(readFlag);
  finish.addEventListener('click', () => {
    if (state.flags.includes(readFlag)) return;
    state.flags.push(readFlag);
    state.history.push('Computer browser — Read “' + article.title + '”.');
    recordJournalEntry('personal', article.title, article.body);
    advanceWorldTimeWithinNeighbourHomeVisit();
    save(true);
    renderComputerApp();
  });
  container.append(heading, category, body, finish, back);
}

function renderComputerEmail(container: HTMLElement): void {
  const emails = getComputerEmails(state.flags);
  const unreadCount = emails.filter(email => email.folder === 'inbox' && email.unread).length;
  const header = document.createElement('div');
  header.className = 'computer-mail-header';
  const heading = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = 'Coastline Mail';
  const address = document.createElement('p');
  address.textContent = 'CANDY@COASTLINE.MAIL · LOCAL OFFLINE MAILBOX';
  heading.append(title, address);
  const compose = document.createElement('button');
  compose.type = 'button';
  compose.textContent = '＋ COMPOSE';
  compose.addEventListener('click', () => { editingComputerMailId = 'new'; newComputerMailSeed = null; selectedComputerMailId = ''; renderComputerApp(); });
  header.append(heading, compose);
  container.append(header);

  const layout = document.createElement('div');
  layout.className = 'computer-mail-layout';
  const sidebar = document.createElement('nav');
  sidebar.className = 'computer-mail-folders';
  sidebar.setAttribute('aria-label', 'Email folders');
  const folders: { id: typeof activeComputerMailFolder; label: string; count?: number }[] = [
    { id: 'inbox', label: 'Inbox', count: unreadCount },
    { id: 'starred', label: 'Starred' },
    { id: 'sent', label: 'Sent' },
    { id: 'drafts', label: 'Drafts' },
    { id: 'archive', label: 'Archive' },
    { id: 'trash', label: 'Trash' }
  ];
  for (const folder of folders) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'computer-mail-folder' + (activeComputerMailFolder === folder.id ? ' is-active' : '');
    button.textContent = folder.label + (folder.count ? ' · ' + folder.count : '');
    button.addEventListener('click', () => { activeComputerMailFolder = folder.id; selectedComputerMailId = ''; editingComputerMailId = ''; newComputerMailSeed = null; renderComputerApp(); });
    sidebar.append(button);
  }
  layout.append(sidebar);
  const panel = document.createElement('section');
  panel.className = 'computer-mail-panel';
  const selected = emails.find(email => email.id === selectedComputerMailId && (activeComputerMailFolder === 'starred' ? email.starred && email.folder !== 'trash' : email.folder === activeComputerMailFolder));
  if (selected && !editingComputerMailId) {
    const actions = document.createElement('div');
    actions.className = 'computer-mail-actions';
    const back = document.createElement('button');
    back.type = 'button';
    back.textContent = '← MESSAGE LIST';
    back.addEventListener('click', () => { selectedComputerMailId = ''; renderComputerApp(); });
    actions.append(back);
    const star = document.createElement('button');
    star.type = 'button';
    star.textContent = selected.starred ? '★ STARRED' : '☆ STAR';
    star.addEventListener('click', () => updateMail(selected.id, email => ({ ...email, starred: !email.starred })));
    actions.append(star);
    if (selected.folder === 'drafts') {
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.textContent = 'EDIT DRAFT';
      edit.addEventListener('click', () => { editingComputerMailId = selected.id; selectedComputerMailId = ''; newComputerMailSeed = null; renderComputerApp(); });
      actions.append(edit);
    } else if (selected.folder === 'trash') {
      const restore = document.createElement('button');
      restore.type = 'button';
      restore.textContent = 'RESTORE';
      restore.addEventListener('click', () => moveMail(selected.id, selected.previousFolder && selected.previousFolder !== 'trash' ? selected.previousFolder : selected.direction === 'outgoing' ? 'sent' : 'inbox'));
      actions.append(restore);
      const erase = document.createElement('button');
      erase.type = 'button';
      erase.textContent = 'DELETE FOREVER';
      erase.addEventListener('click', () => permanentlyDeleteMail(selected.id));
      actions.append(erase);
    } else {
      const move = document.createElement('button');
      move.type = 'button';
      move.textContent = selected.folder === 'archive' ? 'MOVE TO INBOX' : 'ARCHIVE';
      move.addEventListener('click', () => moveMail(selected.id, selected.folder === 'archive' ? 'inbox' : 'archive'));
      actions.append(move);
      const trash = document.createElement('button');
      trash.type = 'button';
      trash.textContent = 'TRASH';
      trash.addEventListener('click', () => moveMail(selected.id, 'trash'));
      actions.append(trash);
      if (selected.direction === 'incoming') {
        const reply = document.createElement('button');
        reply.type = 'button';
        reply.textContent = 'REPLY';
        reply.addEventListener('click', () => {
          editingComputerMailId = 'new';
          newComputerMailSeed = { to: selected.fromAddress, subject: selected.subject.startsWith('Re:') ? selected.subject : 'Re: ' + selected.subject, body: '' };
          selectedComputerMailId = '';
          renderComputerApp();
        });
        actions.append(reply);
      }
    }
    const detail = document.createElement('article');
    detail.className = 'computer-mail-detail';
    const subject = document.createElement('h4');
    subject.textContent = selected.subject || '(no subject)';
    const meta = document.createElement('p');
    meta.className = 'computer-mail-meta';
    meta.textContent = selected.direction === 'incoming' ? 'FROM ' + selected.from + ' <' + selected.fromAddress + '> · TO ' + selected.to + ' · ' + selected.dateLabel : 'TO ' + selected.to + ' · FROM ' + selected.fromAddress + ' · ' + selected.dateLabel;
    const body = document.createElement('pre');
    body.className = 'computer-mail-body';
    body.textContent = selected.body;
    detail.append(subject, meta, body);
    panel.append(actions, detail);
  } else if (editingComputerMailId) {
    const draft = editingComputerMailId === 'new' ? newComputerMailSeed ?? undefined : emails.find(email => email.id === editingComputerMailId && email.folder === 'drafts');
    renderComputerMailCompose(panel, draft);
  } else {
    const folderEmails = emails.filter(email => activeComputerMailFolder === 'starred'
      ? email.starred && email.folder !== 'trash'
      : email.folder === activeComputerMailFolder)
      .sort((a, b) => Number(b.unread) - Number(a.unread));
    const listHeading = document.createElement('h4');
    listHeading.textContent = activeComputerMailFolder === 'starred' ? 'Starred messages' : activeComputerMailFolder[0].toUpperCase() + activeComputerMailFolder.slice(1);
    panel.append(listHeading);
    if (!folderEmails.length) {
      const empty = document.createElement('p');
      empty.className = 'computer-mail-empty';
      empty.textContent = activeComputerMailFolder === 'drafts' ? 'No drafts yet. Compose a message and save it to finish later.' : 'Nothing here right now.';
      panel.append(empty);
    }
    for (const email of folderEmails) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'computer-mail-row' + (email.unread ? ' is-unread' : '');
      const top = document.createElement('span');
      top.className = 'computer-mail-row-top';
      const sender = document.createElement('strong');
      sender.textContent = email.direction === 'incoming' ? email.from : 'To: ' + email.to;
      const date = document.createElement('small');
      date.textContent = email.dateLabel;
      top.append(sender, date);
      const subject = document.createElement('span');
      subject.className = 'computer-mail-row-subject';
      subject.textContent = (email.starred ? '★ ' : '') + (email.subject || '(no subject)');
      const preview = document.createElement('span');
      preview.className = 'computer-mail-row-preview';
      preview.textContent = email.body.replace(/\s+/g, ' ').slice(0, 105);
      row.append(top, subject, preview);
      row.addEventListener('click', () => {
        selectedComputerMailId = email.id;
        editingComputerMailId = '';
        newComputerMailSeed = null;
        if (email.unread) updateMail(email.id, item => ({ ...item, unread: false }));
        else renderComputerApp();
      });
      panel.append(row);
    }
  }
  layout.append(panel);
  container.append(layout);

  function updateMail(id: string, update: (email: ComputerEmail) => ComputerEmail): void {
    const result = updateComputerEmail(state.flags, id, update);
    if (!result.saved) { toast('Could not update this message.'); return; }
    state.flags = result.flags;
    save(true);
    renderComputerApp();
  }
  function moveMail(id: string, folder: MailFolder): void {
    const result = moveComputerEmail(state.flags, id, folder);
    if (!result.saved) { toast('Could not move this message.'); return; }
    state.flags = result.flags;
    selectedComputerMailId = '';
    save(true);
    renderComputerApp();
  }
  function permanentlyDeleteMail(id: string): void {
    const result = deleteComputerEmail(state.flags, id);
    if (!result.saved) return;
    state.flags = result.flags;
    selectedComputerMailId = '';
    save(true);
    renderComputerApp();
  }
}

function renderComputerMailCompose(container: HTMLElement, existing?: ComputerEmail | { to: string; subject: string; body: string }): void {
  container.innerHTML = '';
  const form = document.createElement('form');
  form.className = 'computer-mail-compose';
  const heading = document.createElement('h4');
  heading.textContent = existing && 'id' in existing ? 'Edit draft' : 'New message';
  const to = document.createElement('input');
  to.type = 'email';
  to.required = true;
  to.maxLength = MAX_EMAIL_ADDRESS;
  to.placeholder = 'Recipient email address';
  to.setAttribute('aria-label', 'Recipient email address');
  to.value = existing?.to ?? '';
  const subject = document.createElement('input');
  subject.type = 'text';
  subject.maxLength = MAX_EMAIL_SUBJECT;
  subject.placeholder = 'Subject';
  subject.setAttribute('aria-label', 'Subject');
  subject.value = existing?.subject ?? '';
  const body = document.createElement('textarea');
  body.required = true;
  body.maxLength = MAX_EMAIL_BODY;
  body.rows = 10;
  body.placeholder = 'Write your message…';
  body.setAttribute('aria-label', 'Message body');
  body.value = existing?.body ?? '';
  const note = document.createElement('p');
  note.className = 'computer-mail-offline-note';
  note.textContent = 'OFFLINE MAILBOX · SENDING SAVES A COPY IN SENT. NOTHING IS DELIVERED OUTSIDE THIS DEVICE.';
  const actions = document.createElement('div');
  actions.className = 'computer-mail-actions';
  const send = document.createElement('button');
  send.type = 'submit';
  send.textContent = 'SEND LOCALLY';
  const draft = document.createElement('button');
  draft.type = 'button';
  draft.textContent = 'SAVE DRAFT';
  draft.addEventListener('click', () => saveDraft());
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.textContent = 'CANCEL';
  cancel.addEventListener('click', () => { editingComputerMailId = ''; newComputerMailSeed = null; selectedComputerMailId = ''; renderComputerApp(); });
  actions.append(send, draft, cancel);
  form.append(heading, to, subject, body, note, actions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const recipient = to.value.trim();
    const content = body.value.trim();
    if (!recipient || !content) { toast('Add a recipient and message first.'); return; }
    const email: ComputerEmail = {
      id: existing && 'id' in existing ? existing.id : createComputerEmailId(),
      folder: 'sent',
      direction: 'outgoing',
      from: 'Candy',
      fromAddress: 'candy@coastline.mail',
      to: recipient,
      subject: subject.value.trim(),
      body: content,
      dateLabel: 'JUST NOW',
      unread: false,
      starred: false
    };
    const current = getComputerEmails(state.flags);
    const withoutDraft = current.filter(item => item.id !== email.id);
    if (withoutDraft.length >= 100) { toast('Mailbox is full. Clear old mail before sending.'); return; }
    const result = saveComputerEmails(state.flags, [...withoutDraft, email]);
    if (!result.saved) { toast('Could not save this message.'); return; }
    state.flags = result.flags;
    activeComputerMailFolder = 'sent';
    editingComputerMailId = '';
    newComputerMailSeed = null;
    selectedComputerMailId = email.id;
    save(true);
    renderComputerApp();
    toast('Saved to Sent. This offline mailbox does not deliver externally.');
  });
  container.append(form);

  function saveDraft(): void {
    const recipient = to.value.trim();
    const content = body.value.trim();
    if (!recipient && !content && !subject.value.trim()) { toast('Write something before saving a draft.'); return; }
    const current = getComputerEmails(state.flags);
    const id = existing && 'id' in existing ? existing.id : createComputerEmailId();
    const email: ComputerEmail = {
      id, folder: 'drafts', direction: 'outgoing', from: 'Candy', fromAddress: 'candy@coastline.mail',
      to: recipient, subject: subject.value.trim(), body: body.value, dateLabel: 'DRAFT', unread: false, starred: false
    };
    const withoutDraft = current.filter(item => item.id !== id);
    const result = saveComputerEmails(state.flags, [...withoutDraft, email]);
    if (!result.saved) { toast('Could not save this draft.'); return; }
    state.flags = result.flags;
    activeComputerMailFolder = 'drafts';
    editingComputerMailId = '';
    newComputerMailSeed = null;
    selectedComputerMailId = id;
    save(true);
    renderComputerApp();
    toast('Draft saved.');
  }
}

function renderComputerNotebooks(container: HTMLElement): void {
  const notebooks = getComputerNotebooks(state.flags);
  const heading = document.createElement('h3');
  heading.textContent = 'Notebooks';
  const intro = document.createElement('p');
  intro.textContent = 'Longer private writing, separate from quick Notes. Keep project thinking, plans and reference material together in this save slot.';
  container.append(heading, intro);
  const selected = activeComputerNotebookId ? notebooks.find(item => item.id === activeComputerNotebookId) : undefined;
  if (activeComputerNotebookId && !selected) activeComputerNotebookId = '';
  if (selected) {
    const title = document.createElement('input');
    title.className = 'computer-notes-title';
    title.maxLength = MAX_NOTEBOOK_TITLE_LENGTH;
    title.value = selected.title;
    title.setAttribute('aria-label', 'Notebook title');
    const body = document.createElement('textarea');
    body.className = 'computer-notes-editor';
    body.maxLength = MAX_NOTEBOOK_BODY_LENGTH;
    body.rows = 14;
    body.value = selected.body;
    body.placeholder = 'Write a longer thought, plan or reference…';
    body.setAttribute('aria-label', 'Notebook content');
    const actions = document.createElement('div');
    actions.className = 'computer-notes-actions';
    const saveButton = document.createElement('button');
    saveButton.type = 'button';
    saveButton.textContent = 'SAVE NOTEBOOK';
    saveButton.addEventListener('click', () => {
      const result = saveComputerNotebooks(state.flags, notebooks.map(item =>
        item.id === selected.id ? { ...item, title: title.value, body: body.value, updatedAt: Date.now() } : item
      ));
      if (!result.saved) { toast('Check the notebook title and saved-content limit.'); return; }
      state.flags = result.flags;
      state.history.push('Computer — Updated notebook: ' + title.value.trim() + '.');
      recordJournalEntry('personal', 'Updated a computer notebook', 'A private notebook was saved on the computer.');
      save(true);
      renderComputerApp();
      toast('Notebook saved.');
    });
    const back = document.createElement('button');
    back.type = 'button';
    back.textContent = 'ALL NOTEBOOKS';
    back.addEventListener('click', () => { activeComputerNotebookId = ''; renderComputerApp(); });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'DELETE NOTEBOOK';
    remove.addEventListener('click', () => {
      if (!window.confirm('Delete this notebook? This cannot be undone.')) return;
      state.flags = deleteComputerNotebook(state.flags, selected.id);
      state.history.push('Computer — Deleted a private notebook.');
      recordJournalEntry('personal', 'Deleted a computer notebook', 'A private notebook was removed from the computer.');
      activeComputerNotebookId = '';
      save(true);
      renderComputerApp();
      toast('Notebook deleted.');
    });
    actions.append(saveButton, back, remove);
    container.append(title, body, actions);
    return;
  }
  const toolbar = document.createElement('div');
  toolbar.className = 'computer-notebook-toolbar';
  const create = document.createElement('button');
  create.type = 'button';
  create.textContent = 'NEW NOTEBOOK';
  create.disabled = notebooks.length >= MAX_COMPUTER_NOTEBOOKS;
  create.addEventListener('click', () => {
    const now = Date.now();
    let id = 'notebook-' + now.toString(36);
    let suffix = 1;
    while (notebooks.some(item => item.id === id)) id = 'notebook-' + now.toString(36) + '-' + suffix++;
    const result = saveComputerNotebooks(state.flags, [...notebooks, { id, title: 'Untitled notebook', body: '', updatedAt: now }]);
    if (!result.saved) { toast('The notebook collection has reached its storage limit.'); return; }
    state.flags = result.flags;
    activeComputerNotebookId = id;
    state.history.push('Computer — Created a private notebook.');
    save(true);
    renderComputerApp();
    toast('Notebook created.');
  });
  const count = document.createElement('small');
  count.className = 'computer-notes-status';
  count.textContent = notebooks.length + ' OF ' + MAX_COMPUTER_NOTEBOOKS + ' NOTEBOOKS';
  toolbar.append(create, count);
  container.append(toolbar);
  if (!notebooks.length) {
    const empty = document.createElement('p');
    empty.className = 'computer-workspace-empty';
    empty.textContent = 'No notebooks yet. Create one for longer ideas, plans or reference notes.';
    container.append(empty);
    return;
  }
  for (const notebook of notebooks) {
    const card = document.createElement('article');
    card.className = 'computer-content-card';
    const name = document.createElement('strong');
    name.textContent = notebook.title;
    const preview = document.createElement('p');
    preview.textContent = notebook.body.slice(0, 180) || 'No writing yet.';
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = 'OPEN NOTEBOOK';
    open.addEventListener('click', () => { activeComputerNotebookId = notebook.id; renderComputerApp(); });
    card.append(name, preview, open);
    container.append(card);
  }
}

function renderComputerSpreadsheets(container: HTMLElement): void {
  const sheets = getSpreadsheets(state.flags);
  const heading = document.createElement('h3');
  heading.textContent = 'Spreadsheets';
  const intro = document.createElement('p');
  intro.textContent = 'A private offline workspace for simple tables, plans and calculations. Formulas recalculate from saved cell values.';
  container.append(heading, intro);
  const selected = activeSpreadsheetId ? sheets.find(item => item.id === activeSpreadsheetId) : undefined;
  if (activeSpreadsheetId && !selected) activeSpreadsheetId = '';
  if (!selected) {
    const toolbar = document.createElement('div');
    toolbar.className = 'computer-sheets-toolbar';
    const titleInput = document.createElement('input');
    titleInput.maxLength = MAX_SHEET_TITLE;
    titleInput.placeholder = 'New workbook name';
    titleInput.setAttribute('aria-label', 'New workbook name');
    const create = document.createElement('button');
    create.type = 'button';
    create.textContent = 'NEW WORKBOOK';
    create.disabled = sheets.length >= MAX_SPREADSHEETS;
    create.addEventListener('click', () => {
      const now = Date.now();
      const workbook: Spreadsheet = { id: createSpreadsheetId(now), title: (titleInput.value.trim() || 'Untitled spreadsheet').slice(0, MAX_SHEET_TITLE), updatedAt: now, cells: {} };
      const result = saveSpreadsheets(state.flags, [...sheets, workbook]);
      if (!result.saved) { toast('Could not create workbook.'); return; }
      state.flags = result.flags;
      activeSpreadsheetId = workbook.id;
      selectedSpreadsheetCell = 'A1';
      state.history.push('Computer — Created spreadsheet: ' + workbook.title + '.');
      recordJournalEntry('personal', 'Created a spreadsheet', 'A private workbook was created on the computer.');
      save(true);
      renderComputerApp();
      toast('Workbook created.');
    });
    toolbar.append(titleInput, create);
    container.append(toolbar);
    const list = document.createElement('div');
    list.className = 'computer-sheets-list';
    if (!sheets.length) {
      const empty = document.createElement('p');
      empty.className = 'computer-workspace-empty';
      empty.textContent = 'No workbooks yet. Create one for a budget, plan, list or set of calculations.';
      list.append(empty);
    }
    for (const workbook of sheets) {
      const card = document.createElement('article');
      card.className = 'computer-sheets-card';
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'computer-sheets-open';
      const name = document.createElement('strong');
      name.textContent = workbook.title;
      const meta = document.createElement('small');
      meta.textContent = Object.keys(workbook.cells).length + ' filled cells';
      open.append(name, meta);
      open.addEventListener('click', () => { activeSpreadsheetId = workbook.id; selectedSpreadsheetCell = 'A1'; renderComputerApp(); });
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'computer-sheets-delete';
      remove.textContent = 'DELETE';
      remove.addEventListener('click', () => {
        if (!window.confirm('Delete “' + workbook.title + '”? This cannot be undone.')) return;
        const result = saveSpreadsheets(state.flags, sheets.filter(item => item.id !== workbook.id));
        if (!result.saved) return;
        state.flags = result.flags;
        state.history.push('Computer — Deleted spreadsheet: ' + workbook.title + '.');
        recordJournalEntry('personal', 'Deleted a spreadsheet', 'A private workbook was removed from the computer.');
        save(true);
        renderComputerApp();
      });
      card.append(open, remove);
      list.append(card);
    }
    container.append(list);
    return;
  }
  const bar = document.createElement('div');
  bar.className = 'computer-sheets-workbook-bar';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'ALL WORKBOOKS';
  back.addEventListener('click', () => { activeSpreadsheetId = ''; renderComputerApp(); });
  const rename = document.createElement('input');
  rename.maxLength = MAX_SHEET_TITLE;
  rename.value = selected.title;
  rename.setAttribute('aria-label', 'Workbook title');
  const renameButton = document.createElement('button');
  renameButton.type = 'button';
  renameButton.textContent = 'RENAME';
  renameButton.addEventListener('click', () => {
    const title = rename.value.trim();
    if (!title) { toast('Give this workbook a title.'); rename.focus(); return; }
    const result = saveSpreadsheets(state.flags, sheets.map(item => item.id === selected.id ? { ...item, title, updatedAt: Date.now() } : item));
    if (!result.saved) { toast('Could not rename workbook.'); return; }
    state.flags = result.flags;
    state.history.push('Computer — Renamed spreadsheet: ' + title + '.');
    save(true);
    renderComputerApp();
  });
  bar.append(back, rename, renameButton);
  container.append(bar);
  const formulaBar = document.createElement('div');
  formulaBar.className = 'computer-sheets-formula-bar';
  const cellName = document.createElement('strong');
  cellName.textContent = selectedSpreadsheetCell;
  const editor = document.createElement('input');
  editor.maxLength = MAX_CELL_INPUT;
  editor.value = selected.cells[selectedSpreadsheetCell] ?? '';
  editor.placeholder = 'Value or formula, e.g. =SUM(A1:A4)';
  editor.setAttribute('aria-label', 'Selected cell value or formula');
  const apply = document.createElement('button');
  apply.type = 'button';
  apply.textContent = 'SAVE CELL';
  const applyValue = (): void => {
    const cells = { ...selected.cells };
    if (editor.value === '') delete cells[selectedSpreadsheetCell];
    else cells[selectedSpreadsheetCell] = editor.value;
    const result = saveSpreadsheets(state.flags, sheets.map(item => item.id === selected.id ? { ...item, cells, updatedAt: Date.now() } : item));
    if (!result.saved) { toast('Cell could not be saved. Check the workbook storage limit.'); return; }
    state.flags = result.flags;
    state.history.push('Computer — Edited spreadsheet: ' + selected.title + '.');
    save(true);
    renderComputerApp();
  };
  apply.addEventListener('click', applyValue);
  editor.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); applyValue(); } });
  formulaBar.append(cellName, editor, apply);
  container.append(formulaBar);
  const wrap = document.createElement('div');
  wrap.className = 'computer-sheets-grid-wrap';
  const grid = document.createElement('table');
  grid.className = 'computer-sheets-grid';
  grid.setAttribute('aria-label', 'Spreadsheet grid');
  const head = document.createElement('thead');
  const headRow = document.createElement('tr');
  const corner = document.createElement('th');
  headRow.append(corner);
  for (let col = 0; col < SHEET_COLUMNS; col++) {
    const th = document.createElement('th');
    th.textContent = columnLabel(col);
    headRow.append(th);
  }
  head.append(headRow);
  grid.append(head);
  const body = document.createElement('tbody');
  for (let row = 1; row <= SHEET_ROWS; row++) {
    const tr = document.createElement('tr');
    const rowHeader = document.createElement('th');
    rowHeader.textContent = String(row);
    tr.append(rowHeader);
    for (let col = 0; col < SHEET_COLUMNS; col++) {
      const cell = columnLabel(col) + row;
      const td = document.createElement('td');
      const button = document.createElement('button');
      const display = getCellDisplay(selected, cell);
      button.type = 'button';
      button.className = 'computer-sheets-cell' + (cell === selectedSpreadsheetCell ? ' is-selected' : '') + (display.startsWith('#') ? ' has-error' : '');
      button.textContent = display || ' ';
      button.title = cell + ': ' + (selected.cells[cell] ?? 'empty');
      button.addEventListener('click', () => { selectedSpreadsheetCell = cell; renderComputerApp(); });
      td.append(button);
      tr.append(td);
    }
    body.append(tr);
  }
  grid.append(body);
  wrap.append(grid);
  container.append(wrap);
  const help = document.createElement('p');
  help.className = 'computer-sheets-help';
  help.textContent = 'Select a cell, enter text or a formula, then save it. Supports arithmetic, parentheses, cell references and SUM, AVERAGE, MIN, MAX and COUNT ranges.';
  container.append(help);
}

function renderComputerFiles(container: HTMLElement): void {
  const heading = document.createElement('h3');
  heading.textContent = 'Local files';
  const intro = document.createElement('p');
  intro.textContent = 'Documents stored on this computer. Story files appear as you meet people; your own documents stay private and editable.';
  container.append(heading, intro);
  const userFiles = getComputerUserFiles(state.flags);
  const folders = ['All files', ...new Set(userFiles.map(file => file.folder ?? 'Unfiled'))];
  const folderBar = document.createElement('nav');
  folderBar.className = 'computer-folder-bar';
  folderBar.setAttribute('aria-label', 'Personal file folders');
  for (const folder of folders) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = folder;
    button.className = activeComputerFolder === folder ? 'is-current' : '';
    button.setAttribute('aria-pressed', String(activeComputerFolder === folder));
    button.addEventListener('click', () => { activeComputerFolder = folder; renderComputerApp(); });
    folderBar.append(button);
  }
  container.append(folderBar);
  if (activeComputerFileId !== null) {
    renderComputerUserFileEditor(container, userFiles);
    return;
  }
  if (activeComputerFolder !== 'All files') {
    const folderActions = document.createElement('div');
    folderActions.className = 'computer-notes-actions';
    const renameInput = document.createElement('input');
    renameInput.type = 'text';
    renameInput.maxLength = 32;
    renameInput.value = activeComputerFolder;
    renameInput.setAttribute('aria-label', 'Rename selected folder');
    const rename = document.createElement('button');
    rename.type = 'button';
    rename.textContent = 'RENAME FOLDER';
    rename.disabled = activeComputerFolder === 'Unfiled';
    rename.addEventListener('click', () => {
      const name = renameInput.value.trim();
      if (!name) { toast('Folder name cannot be empty.'); return; }
      if (userFiles.some(file => (file.folder ?? 'Unfiled') === activeComputerFolder) && userFiles.some(file => (file.folder ?? 'Unfiled') === name) && name !== activeComputerFolder) {
        toast('A folder with that name already exists.'); return;
      }
      const updated = userFiles.map(file => (file.folder ?? 'Unfiled') === activeComputerFolder ? { ...file, folder: name } : file);
      state.flags = replaceComputerUserFiles(state.flags, updated);
      activeComputerFolder = name;
      save(true); renderComputerApp(); toast('Folder renamed.');
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'DELETE FOLDER';
    remove.disabled = activeComputerFolder === 'Unfiled';
    remove.addEventListener('click', () => {
      const updated = userFiles.map(file => (file.folder ?? 'Unfiled') === activeComputerFolder ? { ...file, folder: 'Unfiled' } : file);
      state.flags = replaceComputerUserFiles(state.flags, updated);
      activeComputerFolder = 'All files';
      save(true); renderComputerApp(); toast('Folder deleted. Its files were moved to Unfiled.');
    });
    folderActions.append(renameInput, rename, remove);
    container.append(folderActions);
  }
  const create = document.createElement('button');
  create.type = 'button';
  create.textContent = 'NEW FILE';
  create.disabled = userFiles.length >= MAX_COMPUTER_USER_FILES;
  create.addEventListener('click', () => {
    activeComputerFileId = 'new';
    renderComputerApp();
  });
  container.append(create);
  for (const file of COMPUTER_FILES.filter(item => !item.requiresFlag || state.flags.includes(item.requiresFlag))) {
    const card = document.createElement('article');
    card.className = 'computer-content-card';
    const title = document.createElement('strong');
    title.textContent = file.name;
    const kind = document.createElement('small');
    kind.textContent = file.kind;
    const detail = document.createElement('p');
    detail.textContent = file.description;
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = 'OPEN FILE';
    open.addEventListener('click', () => renderComputerFile(container, file));
    card.append(title, kind, detail, open);
    container.append(card);
  }
  const inbound = getComputerHandoffs(state.flags).filter(item => item.direction === 'to-computer');
  if (inbound.length) {
    const inboundHeading = document.createElement('h4');
    inboundHeading.textContent = 'From your phone';
    container.append(inboundHeading);
    for (const handoff of inbound) {
      const card = document.createElement('article');
      card.className = 'computer-content-card';
      const title = document.createElement('strong'); title.textContent = handoff.title;
      const preview = document.createElement('p'); preview.textContent = handoff.body.slice(0, 180);
      const importButton = document.createElement('button'); importButton.type = 'button'; importButton.textContent = 'SAVE AS FILE';
      importButton.disabled = userFiles.length >= MAX_COMPUTER_USER_FILES;
      importButton.addEventListener('click', () => {
        const nextFiles = [...getComputerUserFiles(state.flags), { id: 'file-' + Date.now().toString(36), name: handoff.title.slice(0, MAX_COMPUTER_USER_FILE_NAME_LENGTH), content: handoff.body.slice(0, MAX_COMPUTER_USER_FILE_CONTENT_LENGTH), folder: 'Unfiled', updatedAt: Date.now() }];
        if (nextFiles.length > MAX_COMPUTER_USER_FILES) { toast('Your personal file collection is full.'); return; }
        state.flags = replaceComputerUserFiles(state.flags, nextFiles);
        state.flags = removeComputerHandoff(state.flags, handoff.id);
        save(true); renderComputerApp(); toast('Saved from your phone.');
      });
      card.append(title, preview, importButton); container.append(card);
    }
  }
  for (const file of userFiles.filter(item => activeComputerFolder === 'All files' || (item.folder ?? 'Unfiled') === activeComputerFolder)) {
    const card = document.createElement('article');
    card.className = 'computer-content-card';
    const title = document.createElement('strong');
    title.textContent = file.name;
    const kind = document.createElement('small');
    kind.textContent = 'PERSONAL DOCUMENT · ' + (file.folder ?? 'Unfiled');
    const preview = document.createElement('p');
    preview.textContent = file.content.slice(0, 180) + (file.content.length > 180 ? '…' : '');
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.textContent = 'OPEN / EDIT';
    edit.addEventListener('click', () => {
      activeComputerFileId = file.id;
      renderComputerApp();
    });
    const share = document.createElement('button');
    share.type = 'button';
    share.textContent = 'SEND TO PHONE';
    share.addEventListener('click', () => {
      const next = addComputerHandoff(state.flags, 'to-phone', file.name, file.content, 'computer-' + Date.now().toString(36), Date.now());
      if (!next) { toast('Shared space is full. Remove an old item from the phone first.'); return; }
      state.flags = next;
      save(true);
      toast('File sent to your phone.');
    });
    card.append(title, kind, preview, edit, share);
    container.append(card);
  }
}

function renderComputerUserFileEditor(container: HTMLElement, files: ComputerUserFile[]): void {
  const isNew = activeComputerFileId === 'new';
  const existing = isNew ? undefined : files.find(file => file.id === activeComputerFileId);
  if (!isNew && !existing) {
    activeComputerFileId = null;
    renderComputerFiles(container);
    return;
  }
  const editorTitle = document.createElement('h4');
  editorTitle.textContent = existing ? 'Edit personal document' : 'Create personal document';
  const name = document.createElement('input');
  name.type = 'text';
  name.className = 'computer-file-name';
  name.maxLength = MAX_COMPUTER_USER_FILE_NAME_LENGTH;
  name.placeholder = 'File name';
  name.value = existing?.name ?? '';
  const folderInput = document.createElement('input');
  folderInput.type = 'text';
  folderInput.maxLength = 32;
  folderInput.placeholder = 'Folder name (e.g. Projects)';
  folderInput.value = existing?.folder ?? (activeComputerFolder === 'All files' ? 'Unfiled' : activeComputerFolder);
  folderInput.setAttribute('aria-label', 'Folder name');
  const editor = document.createElement('textarea');
  editor.className = 'computer-file-editor';
  editor.maxLength = MAX_COMPUTER_USER_FILE_CONTENT_LENGTH;
  editor.rows = 12;
  editor.placeholder = 'Write your document…';
  editor.value = existing?.content ?? '';
  const actions = document.createElement('div');
  actions.className = 'computer-notes-actions';
  const saveButton = document.createElement('button');
  saveButton.type = 'button';
  saveButton.textContent = 'SAVE FILE';
  saveButton.addEventListener('click', () => {
    const fileName = name.value.trim();
    const content = editor.value.trim();
    if (!fileName) { toast('Give this file a name first.'); name.focus(); return; }
    if (!content) { toast('Write something before saving.'); editor.focus(); return; }
    const now = Date.now();
    let id = existing?.id ?? 'file-' + now.toString(36);
    let suffix = 1;
    while (!existing && files.some(file => file.id === id)) id = 'file-' + now.toString(36) + '-' + suffix++;
    const folder = folderInput.value.trim() || 'Unfiled';
    const folderNames = new Set(files.filter(file => file.id !== existing?.id).map(file => file.folder ?? 'Unfiled'));
    folderNames.add(folder);
    if (folderNames.size > 12) { toast('You can use up to 12 folders.'); folderInput.focus(); return; }
    const updated: ComputerUserFile = { id, name: fileName, content, folder, updatedAt: now };
    const next = existing
      ? files.map(file => file.id === existing.id ? updated : file)
      : [...files, updated];
    if (!existing && next.length > MAX_COMPUTER_USER_FILES) { toast('This folder is full.'); return; }
    state.flags = replaceComputerUserFiles(state.flags, next);
    activeComputerFolder = folder;
    state.history.push(existing ? 'Computer — Updated a personal file.' : 'Computer — Created a personal file.');
    recordJournalEntry('personal', existing ? 'Updated a computer file' : 'Created a computer file', 'A private document was saved on the computer.');
    save(true);
    activeComputerFileId = null;
    renderComputerApp();
    toast('File saved on the computer.');
  });
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK TO FILES';
  back.addEventListener('click', () => {
    activeComputerFileId = null;
    renderComputerApp();
  });
  actions.append(saveButton, back);
  if (existing) {
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'DELETE FILE';
    deleteButton.addEventListener('click', () => {
      state.flags = replaceComputerUserFiles(state.flags, files.filter(file => file.id !== existing.id));
      activeComputerFolder = 'All files';
      state.history.push('Computer — Deleted a personal file.');
      recordJournalEntry('personal', 'Deleted a computer file', 'A private document was removed from the computer.');
      save(true);
      activeComputerFileId = null;
      renderComputerApp();
      toast('File deleted.');
    });
    actions.append(deleteButton);
  }
  container.append(editorTitle, name, folderInput, editor, actions);
}
function renderComputerFile(container: HTMLElement, file: typeof COMPUTER_FILES[number]): void {
  container.innerHTML = '';
  const heading = document.createElement('h3');
  heading.textContent = file.name;
  const detail = document.createElement('p');
  detail.textContent = file.description;
  const body = document.createElement('pre');
  body.className = 'computer-file-content';
  body.textContent = file.content;
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'BACK TO FILES';
  back.addEventListener('click', () => renderComputerFiles(container));
  const viewedFlag = 'computer-file-viewed:' + file.id;
  if (!state.flags.includes(viewedFlag)) {
    state.flags.push(viewedFlag);
    state.history.push('Computer — Opened ' + file.name + '.');
    recordJournalEntry('personal', file.name, file.description);
    save(true);
  }
  container.append(heading, detail, body, back);
}

function openPersonalActivity(event: PersonalActivityEvent, advanceTime = true): void {
  $('#personal-activity-title').textContent = event.title;
  const isFamilyCall = event.id === 'family-call';
  const isIncomingAppaCall = event.id === 'c2-72-call-from-appa';
  const isPhoneCall = isFamilyCall || isIncomingAppaCall;
  const phoneCallSession = isPhoneCall ? getPhoneCallSession(state.flags) : null;
  if (isPhoneCall && !phoneCallSession) {
    toast('There is no active call to open. Start it from the Calls app.');
    return;
  }
  if (isIncomingAppaCall && (phoneCallSession?.direction !== 'incoming' || phoneCallSession.sourceEventId !== 'c2-72-call-from-appa')) {
    toast('This incoming call is no longer available.');
    return;
  }
  const incomingRinging = isIncomingAppaCall && phoneCallSession?.phase === 'ringing';
  const isPrivateTime = event.id === 'private-time';
  const privateSummary = isPrivateTime
    ? getPrivateTimeSummary(state.flags, state.world.dayIndex * 4 + state.world.periodIndex)
    : null;
  const privateLastSession = privateSummary?.lastSessionPeriod;
  const displayedLastSession = privateLastSession === null || privateLastSession === undefined ? null : Math.max(0, privateLastSession - 1);
  const privateLastSessionLabel = displayedLastSession === null
    ? 'Never'
    : 'Week ' + (Math.floor(displayedLastSession / 28) + 1) + ' · ' + WORLD_DAYS[Math.floor(displayedLastSession / 4) % 7] + ' · ' + ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'][displayedLastSession % 4];
  const activityText = incomingRinging
    ? 'Appa is calling. Answer or decline.'
    : isPrivateTime && privateSummary
      ? 'PRIVATE ROUTINE SUMMARY\nLast session: ' + privateLastSessionLabel
        + '\nTotal sessions: ' + privateSummary.totalSessions
        + '\nSessions in the last 7 days: ' + privateSummary.sessionsLast7Days
        + '\nSessions in the last 30 days: ' + privateSummary.sessionsLast30Days
        + '\nRoutine familiarity: Level ' + privateSummary.level
        + '\nReadiness estimate: ' + privateSummary.readinessPercent + '% · ' + privateSummary.readinessLabel
        + '\n\nThis is a fictional in-game estimate, not a real-world health measure.\n\n'
        + event.text
      : event.text;
  $('#personal-activity-context').textContent = isIncomingAppaCall
    ? 'PHONE · INCOMING CALL'
    : isFamilyCall ? 'PHONE · FAMILY CALL' : isPrivateTime ? 'CANDY · PRIVATE ROUTINE' : 'CANDY · PERSONAL TIME';
  const callPresentation = $('#family-call-presentation');
  callPresentation.hidden = !isPhoneCall;
  callPresentation.querySelector('#family-call-hangup')?.remove();
  if (isPhoneCall && phoneCallSession) {
    const isVideoCall = isFamilyCall && event.title.startsWith('A video call with ');
    const contactName = isIncomingAppaCall ? 'Appa' : event.title.replace(/^A (?:video )?call with /, '');
    $('#family-call-avatar').textContent = contactName === 'Amma' ? 'A' : contactName === 'Appa' ? 'R' : contactName === 'Akka' ? 'N' : 'AR';
    $('#family-call-mode').textContent = isVideoCall ? 'ILLUSTRATED VIDEO CALL' : 'VOICE CALL';
    $('#family-call-contact').textContent = contactName;
    $('#family-call-status').textContent = incomingRinging
      ? 'INCOMING CALL'
      : isIncomingAppaCall
        ? 'CONNECTED · STORY CALL'
        : isVideoCall ? 'CONNECTED · INVITATION-BASED STORY SCENE' : 'CONNECTED · FAMILY CONVERSATION';
    $('#family-call-note').textContent = incomingRinging
      ? 'Appa is calling during the existing Thursday-evening story window. Answer or decline. This is an authored in-game event, not a live device call.'
      : isIncomingAppaCall
        ? 'An authored family call. Close this panel to resume; HANG UP marks the one-time call as missed.'
        : isVideoCall
          ? 'An authored illustrated scene. No live camera feed or microphone connection. Close this panel to resume the same call.'
          : 'An authored family conversation. No live audio connection. Close this panel to resume the same call.';
    const canHangUp = isFamilyCall
      ? !phoneCallSession.selectedChoiceFlag
      : isIncomingAppaCall && phoneCallSession.phase !== 'ringing';
    if (canHangUp) {
      const hangup = document.createElement('button');
      hangup.type = 'button';
      hangup.id = 'family-call-hangup';
      hangup.className = 'choice-button family-call-hangup';
      hangup.textContent = 'HANG UP';
      hangup.addEventListener('click', () => {
        if (!getPhoneCallSession(state.flags)) return;
        state.flags = isIncomingAppaCall
          ? [...endPhoneCall(state.flags), 'c2-72-missed']
          : endPhoneCall(state.flags);
        save(true);
        $('#personal-activity-modal').hidden = true;
        if (state.mode === 'free-roam') renderDailyLife();
        else updatePhoneBadge();
        if (activePhoneTab === 'calls') renderPhoneCalls();
      });
      callPresentation.append(hangup);
    }
  }
  $('#personal-activity-text').textContent = activityText;
  const choices = $('#personal-activity-choices');
  choices.innerHTML = '';
  const availableChoices = event.id === 'cook-something'
    ? event.choices.filter(choice => getAvailableCookingChoiceFlags(state.economy.inventory).includes(choice.flag))
    : event.choices;

  const showChoiceOutcome = (choice: PersonalActivityEvent['choices'][number]): void => {
    choices.innerHTML = '';
    $('#personal-activity-text').textContent = event.text + '\n\n' + choice.response;
    const continueButton = document.createElement('button');
    continueButton.type = 'button';
    continueButton.className = 'choice-button';
    continueButton.textContent = isPhoneCall ? 'END CALL' : 'CONTINUE';
    continueButton.addEventListener('click', () => {
      if (isPhoneCall && !getPhoneCallSession(state.flags)) return;
      if (event.id === 'private-time') {
        recordPrivateTimeSession(state.flags, state.world.dayIndex * 4 + state.world.periodIndex + 1);
      } else {
        if (event.id === 'cook-something') {
          const cooked = prepareCookingChoice(state.economy, choice.flag);
          if (!cooked.ok) {
            toast(cooked.reason === 'insufficient-ingredients' ? 'Those ingredients are no longer available. Nothing was used and no time passed.' : 'That meal could not be prepared.');
            $('#personal-activity-modal').hidden = true;
            if (state.mode === 'free-roam') renderDailyLife();
            return;
          }
          state.economy = cooked.economy;
          const ingredients = cooked.recipe.ingredients.map(item => item.name + ' × ' + item.quantity).join(', ');
          state.history.push('Kitchen — prepared ' + cooked.recipe.name + ' using ' + ingredients + '.');
        }
        const journalTitle = event.id === 'family-call'
          ? getFamilyCallJournalTitle(choice.flag, event.title.startsWith('A video call with ') ? 'video' : 'voice') ?? event.title
          : event.title;
        state.history.push('Candy — ' + event.title + ': ' + event.text);
        state.history.push('You chose: ' + choice.label);
        state.history.push(choice.response);
        applyPersonalActivityCompletionFlags(state.flags, event, choice);
        recordJournalEntry(event.category ?? (event.completeFlag ? 'festival' : 'personal'), journalTitle, choice.response, event.category === 'festival' || (!event.category && event.completeFlag) ? 'festival:' + event.completeFlag : undefined);
      }
      if (isPhoneCall) state.flags = endPhoneCall(state.flags);
      if (state.mode === 'free-roam' && advanceTime) advanceWorldTimeWithinNeighbourHomeVisit();
      $('#personal-activity-modal').hidden = true;
      save(true);
      if (state.mode === 'free-roam') renderDailyLife();
      else updatePhoneBadge();
      if (activePhoneTab === 'calls') renderPhoneCalls();
    });
    choices.append(continueButton);
  };

  if (incomingRinging) {
    const answer = document.createElement('button');
    answer.type = 'button';
    answer.className = 'choice-button';
    answer.textContent = 'ANSWER';
    answer.addEventListener('click', () => {
      const answeredFlags = answerPhoneCall(state.flags);
      if (!answeredFlags) {
        toast('This incoming call can no longer be answered.');
        return;
      }
      state.flags = answeredFlags;
      save(true);
      openPersonalActivity(event, false);
    });
    const decline = document.createElement('button');
    decline.type = 'button';
    decline.className = 'choice-button';
    decline.textContent = 'DECLINE';
    decline.addEventListener('click', () => {
      if (!getPhoneCallSession(state.flags)) return;
      state.flags = [...endPhoneCall(state.flags), 'c2-72-missed'];
      save(true);
      $('#personal-activity-modal').hidden = true;
      if (state.mode === 'free-roam') renderDailyLife();
      else updatePhoneBadge();
      if (activePhoneTab === 'calls') renderPhoneCalls();
    });
    choices.append(answer, decline);
  } else {
    const resumedChoice = phoneCallSession?.selectedChoiceIndex === undefined
      ? undefined
      : availableChoices[phoneCallSession.selectedChoiceIndex];
    if (phoneCallSession?.selectedChoiceFlag) {
      if (!resumedChoice || resumedChoice.flag !== phoneCallSession.selectedChoiceFlag) {
        state.flags = endPhoneCall(state.flags);
        save(true);
        $('#personal-activity-modal').hidden = true;
        toast('The saved call could not be resumed, so it was ended without a completed-call record.');
        if (activePhoneTab === 'calls') renderPhoneCalls();
        return;
      }
      showChoiceOutcome(resumedChoice);
    } else {
      for (const choice of availableChoices) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'choice-button';
        button.textContent = choice.label;
        button.addEventListener('click', () => {
          if (isPhoneCall && !getPhoneCallSession(state.flags)) return;
          const journalTitle = event.id === 'family-call'
            ? getFamilyCallJournalTitle(choice.flag, event.title.startsWith('A video call with ') ? 'video' : 'voice') ?? event.title
            : event.title;
          if (isFamilyCall) {
            const familyArc = getFamilyCallArcEvent(choice.flag, state.flags, state.world.week);
            if (familyArc) {
              state.flags = endPhoneCall(state.flags);
              state.history.push('Candy — ' + event.title);
              state.history.push('You chose: ' + choice.label);
              state.history.push(choice.response);
              if (event.completeFlag && !state.flags.includes(event.completeFlag)) state.flags.push(event.completeFlag);
              recordJournalEntry('personal', journalTitle, choice.response);
              save(true);
              $('#personal-activity-modal').hidden = true;
              openCharacterArc(familyArc);
              return;
            }
          }
          if (isPhoneCall) {
            const selectedFlags = selectPhoneCallResponse(state.flags, choice.flag, availableChoices.indexOf(choice));
            if (!selectedFlags) {
              toast('That response is no longer available in this call.');
              return;
            }
            state.flags = selectedFlags;
            save(true);
            if (isFamilyCall) callPresentation.querySelector('#family-call-hangup')?.remove();
          }
          showChoiceOutcome(choice);
        });
        choices.append(button);
      }
    }
  }
  if (event.id === 'cook-something' && availableChoices.length === 0) {
    $('#personal-activity-text').textContent = activityText + '\n\nThere are not enough ingredients in your bag for one of today’s simple meals. Pick up eggs and bread, semolina with curry leaves and green chillies, or spinach and tomatoes from Ravi Stores or the market and come back. Nothing is spent and no time passes while you check.';
    const emptyNote = document.createElement('p');
    emptyNote.className = 'cooking-empty-note';
    emptyNote.textContent = 'Your pantry is short of ingredients. You can leave now and return whenever you like.';
    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'choice-button';
    closeButton.textContent = 'BACK TO THE DAY';
    closeButton.addEventListener('click', () => { $('#personal-activity-modal').hidden = true; });
    choices.append(emptyNote, closeButton);
  }
  $('#personal-activity-modal').hidden = false;
}

function openCharacterArc(event: CharacterArcEvent): void {
  $('#character-arc-speaker').textContent = event.speaker.toUpperCase() + ' · A PERSONAL STORY';
  $('#character-arc-title').textContent = event.title;
  $('#character-arc-text').textContent = event.text;
  const choices = $('#character-arc-choices');
  choices.innerHTML = '';
  for (const choice of event.choices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice-button';
    button.textContent = choice.label;
    button.addEventListener('click', () => {
      choices.innerHTML = '';
      $('#character-arc-text').textContent = event.text + '\n\n' + event.speaker + ': ' + choice.response;
      const continueButton = document.createElement('button');
      continueButton.type = 'button';
      continueButton.className = 'choice-button';
      continueButton.textContent = 'CONTINUE';
      continueButton.addEventListener('click', () => {
        state.history.push(event.speaker + ' — ' + event.title + ': ' + event.text);
        state.history.push('You chose: ' + choice.label);
        state.history.push(event.speaker + ': ' + choice.response);
        recordJournalEntry('people', event.speaker + ' · ' + event.title, choice.response, 'arc:' + event.id);
        applyChoiceEffects(state, choice.effects);
        if (!state.flags.includes(event.completeFlag)) state.flags.push(event.completeFlag);
        const preserveWindowForKabirRecovery =
          event.id === 'kabir-first-meeting' &&
          state.flags.includes('c2-20-missed') &&
          state.world.dayIndex === 19 &&
          state.world.periodIndex === 1;
        if (event.id === 'ananya-ch1-w5-close') {
          const outcomeFlag = 'ananya-ch1-outcome-' + (event.ending ?? 'cordial');
          for (const flag of ['ananya-ch1-complete', outcomeFlag]) {
            if (!state.flags.includes(flag)) state.flags.push(flag);
          }
          const outcomeMemory = 'Ananya Chapter One outcome: ' + (event.ending ?? 'cordial') + '. Key choices are preserved in the chapter flags.';
          if (!state.memories.ananya.includes(outcomeMemory)) state.memories.ananya.push(outcomeMemory);
        }
        if (state.mode === 'free-roam' && event.advancesTime !== false && !preserveWindowForKabirRecovery) advanceWorldTimeWithinNeighbourHomeVisit();
        $('#character-arc-modal').hidden = true;
        save(true);
        if (state.mode === 'free-roam') renderDailyLife();
        else updatePhoneBadge();
        if (activeNeighbourVisit) renderNeighbourHomeExploration();
        else if (!$('#home-exploration-modal').hidden) renderHomeExploration();
      });
      choices.append(continueButton);
    });
    choices.append(button);
  }
  $('#character-arc-modal').hidden = false;
}

function spendTimeWithPerson(person: VisiblePerson): void {
  const day = currentWorldDay(state.world);
  const period = currentWorldPeriod(state.world);
  const flag = 'daily-social:' + state.world.week + ':' + state.world.dayIndex + ':' + state.world.periodIndex + ':' + person.id;
  if (state.flags.includes(flag) || person.status !== 'around' || person.locationId !== state.world.locationId) return;
  const exchanges: Record<string, string> = {
    ananya: 'Ananya pauses between tasks. You exchange a few ordinary updates; she is friendly, but clearly has the rest of her day to manage.',
    meera: 'Meera shows you a detail she noticed nearby, then checks the time before heading back to her work.',
    devika: 'Devika gives you a brief update about her day. She is cordial, though she does not let a quick break become an open-ended conversation.'
  };
  state.flags.push(flag);
  const exchange = getDailySocialExchange(person.id, day, period, state.world.dayIndex, state.world.periodIndex, state.flags)
    ?? exchanges[person.id]
    ?? 'You exchange a few friendly words before getting on with the day.';
  const earlierRoutine = getLatestPublicResidentActivity(
    state.residentActivities,
    person.id,
    state.world.dayIndex,
    period
  );
  const earlierPlace = earlierRoutine
    ? townLocations.find(location => location.id === earlierRoutine.locationId)?.name
    : undefined;
  const routineNote = earlierRoutine && earlierPlace
    ? 'Earlier today, you noticed ' + person.name + ' at ' + earlierPlace + ': ' + earlierRoutine.activity
    : '';
  state.history.push(day + ' · ' + period + ' — ' + person.name + ': ' + exchange);
  recordJournalEntry('people', 'A little time with ' + person.name, exchange + (routineNote ? '\n' + routineNote : ''));
  advanceWorldTimeWithinNeighbourHomeVisit();
  save(true);
  if (!$('#home-exploration-modal').hidden) renderHomeExploration();
  else renderDailyLife();
}

function showDailyLife(): void {
  $('#title-screen').hidden = true;
  $('#dialogue-wrap').hidden = true;
  $('#daily-life-screen').hidden = false;
  $('#explore-button').hidden = false;
  renderDailyLife();
}

function ensureCutsceneOverlay(): HTMLElement {
  let overlay = document.getElementById('cutscene-overlay');
  if (overlay) return overlay;
  overlay = document.createElement('div');
  overlay.id = 'cutscene-overlay';
  overlay.className = 'cutscene-overlay';
  overlay.hidden = true;
  const frame = document.createElement('div');
  frame.className = 'cutscene-frame';
  const kicker = document.createElement('span');
  kicker.id = 'cutscene-kicker';
  kicker.className = 'cutscene-kicker';
  kicker.textContent = 'THE NEIGHBOURS · ARRIVAL';
  const caption = document.createElement('p');
  caption.id = 'cutscene-caption';
  caption.className = 'cutscene-caption';
  const skip = document.createElement('button');
  skip.type = 'button';
  skip.id = 'cutscene-skip';
  skip.className = 'cutscene-skip';
  skip.textContent = 'SKIP  →';
  skip.addEventListener('click', () => activeCutscene?.skip());
  frame.append(kicker, caption, skip);
  overlay.append(frame);
  document.body.append(overlay);
  return overlay;
}

function startArrivalCutscene(): void {
  if (state.beatId !== 'arrival' || state.flags.includes('arrival-cutscene-seen') || activeCutscene) return;
  const overlay = ensureCutsceneOverlay();
  const caption = overlay.querySelector<HTMLElement>('#cutscene-caption');
  if (!caption) return;
  overlay.hidden = false;
  const period = (story[state.beatId].period || 'morning').toLowerCase();
  const playback = playCutscene(ARRIVAL_CUTSCENE, {
    render: cutsceneState => {
      if (cutsceneState.background) {
        $('#scene-art').className = 'scene-art scene-' + cutsceneState.background + ' time-' + period + ' effect-' + (cutsceneState.ambient || 'none') + ' cutscene-scene';
      }
      const captionText = cutsceneState.captions[cutsceneState.captions.length - 1] ?? '';
      caption.textContent = captionText;
      overlay.classList.toggle('has-caption', captionText.length > 0);
    }
  }, EMPTY_CUTSCENE_STATE);
  activeCutscene = playback;
  void playback.done.then(finalState => {
    for (const flag of finalState.flags) {
      if (!state.flags.includes(flag)) state.flags.push(flag);
    }
    overlay.hidden = true;
    overlay.classList.remove('has-caption');
    activeCutscene = null;
    save(true);
    render();
  });
}

function startAnanyaFirstMeetingCutscene(): void {
  if (state.beatId !== 'tuesday-ananya-open' || state.flags.includes('ananya-first-meeting-cutscene-seen') || activeCutscene) return;
  const overlay = ensureCutsceneOverlay();
  const caption = overlay.querySelector<HTMLElement>('#cutscene-caption');
  const kicker = overlay.querySelector<HTMLElement>('#cutscene-kicker');
  if (!caption || !kicker) return;
  kicker.textContent = 'FIRST MEETING · ANANYA';
  overlay.hidden = false;
  const playback = playCutscene(ANANYA_FIRST_MEETING_CUTSCENE, {
    render: cutsceneState => {
      if (cutsceneState.background) {
        $('#scene-art').className = 'scene-art scene-' + cutsceneState.background + ' time-morning effect-' + (cutsceneState.ambient || 'none') + ' cutscene-scene';
      }
      const actor = cutsceneState.characters.ananya;
      if (actor) {
        const character = $('#character');
        character.hidden = !actor.visible;
        character.dataset.expression = actor.expression;
        character.dataset.pose = actor.pose;
        character.style.left = actor.x + '%';
        character.style.bottom = actor.y + '%';
        character.classList.add('cutscene-character');
      }
      const captionText = cutsceneState.captions[cutsceneState.captions.length - 1] ?? '';
      caption.textContent = captionText;
      overlay.classList.toggle('has-caption', captionText.length > 0);
    },
    animate: step => new Promise(resolve => {
      const character = $('#character');
      character.style.transition = 'left ' + step.durationMs + 'ms cubic-bezier(.2,.75,.25,1), bottom ' + step.durationMs + 'ms ease-out';
      character.style.left = step.x + '%';
      character.style.bottom = step.y + '%';
      window.setTimeout(resolve, step.durationMs);
    }),
    cancelAnimations: () => {
      $('#character').style.transition = 'none';
    }
  }, EMPTY_CUTSCENE_STATE);
  activeCutscene = playback;
  void playback.done.then(finalState => {
    for (const flag of finalState.flags) {
      if (!state.flags.includes(flag)) state.flags.push(flag);
    }
    overlay.hidden = true;
    overlay.classList.remove('has-caption');
    kicker.textContent = 'THE NEIGHBOURS · ARRIVAL';
    const character = $('#character');
    character.style.transition = '';
    character.style.left = '';
    character.style.bottom = '';
    character.classList.remove('cutscene-character');
    activeCutscene = null;
    save(true);
    render();
  });
}

function render(): void {
  const beat = story[state.beatId];
  let enteredFlags = false;
  for (const flag of beat.enterFlags ?? []) {
    if (!state.flags.includes(flag)) { state.flags.push(flag); enteredFlags = true; }
  }
  if (enteredFlags) save(true);
  $('#scene-art').className = 'scene-art scene-' + beat.background + ' time-' + (beat.period || 'morning').toLowerCase().replace(/\\s+/g, '-') + ' effect-' + (beat.effect || 'none') + ' scene-enter';
  renderSceneInteractions();
  $('#chapter-tag').textContent = 'CHAPTER 01' + (beat.day ? ' · ' + beat.day : '') + (beat.period ? ' · ' + beat.period : '');
  $('#speaker').textContent = beat.speaker;
  $('#scene-period').textContent = beat.day ? beat.day + ' · ' + (beat.period || '') : (beat.period || '');
  const dialogue = $('#dialogue');
  dialogue.style.fontSize = 'calc(1rem * ' + textScale + ')';
  startDialogueText(beat.text, state.beatId);
  const character = $('#character');
  const availableChoices = getAvailableChoices(beat.choices, state);
  // Candy is always represented through first-person narration, never as an on-screen avatar.
  character.hidden = beat.speaker === 'Narration' || beat.speaker === 'Candy';
  if (character.hidden) {
    stopPortraitBlink?.();
    stopPortraitBlink = null;
    activeBlinkCharacter = null;
  }
  if (!character.hidden) {
    const presentation = characterPresentations[state.beatId] ?? {};
    character.dataset.expression = presentation.expression ?? 'neutral';
    character.dataset.pose = presentation.pose ?? 'standing';
    character.dataset.speaker = beat.speaker.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    character.dataset.state = availableChoices.length > 0 ? 'listening' : 'speaking';
    $('#character-name').textContent = beat.speaker;
    const activePerson = characters.find(person => beat.speaker.toLowerCase().includes(person.key));
    const portraitImage = $('#character-portrait') as HTMLImageElement;
    portraitImage.hidden = !activePerson;
    portraitImage.alt = activePerson ? activePerson.name + ' portrait' : '';
    $('#portrait-initial').hidden = !!activePerson;
    $('#portrait-initial').textContent = beat.speaker.charAt(0);
    if (activePerson) {
      portraitImage.src = portraitAssets[activePerson.key];
      if (activeBlinkCharacter !== activePerson.key) {
        stopPortraitBlink?.();
        const portraitFrame = $('.portrait-placeholder');
        applyPortraitMotion(portraitFrame, activePerson.key);
        stopPortraitBlink = startNaturalBlink(portraitFrame);
        activeBlinkCharacter = activePerson.key;
      }
    } else {
      stopPortraitBlink?.();
      stopPortraitBlink = null;
      activeBlinkCharacter = null;
    }
    character.classList.toggle('has-portrait', !!activePerson);
  }
  const panel = document.querySelector<HTMLElement>('.dialogue-panel');
  const choices = $('#choices');
  choices.innerHTML = '';
  choices.hidden = isTyping;
  updateDialogueControls();
  $('#explore-button').hidden = state.mode !== 'free-roam';
  for (const choice of availableChoices) {
    const button = document.createElement('button');
    button.className = 'choice-button';
    button.textContent = choice.label;
    button.addEventListener('click', () => {
      state.history.push(beat.speaker + ': ' + beat.text);
      state.history.push('You chose: ' + choice.label);
      recordJournalEntry('story', beat.speaker === 'Narration' ? 'A story moment' : 'A conversation with ' + beat.speaker, choice.label + ' — ' + beat.text.slice(0, 360), 'story:' + state.beatId);
      applyChoiceEffects(state, choice.effects);
      state.beatId = choice.next;
      save(true);
      render();
    });
    choices.append(button);
  }
  animateSceneEntrance(character.hidden ? null : character, panel, dialogue, choices);
  startArrivalCutscene();
  startAnanyaFirstMeetingCutscene();
  $('#progress').textContent = 'AUTOSAVE ON · ' + activeSlotId.toUpperCase();
  updatePhoneBadge();
}
function begin(resume: boolean): void {
  if (!resume) {
    state = freshState();
    activeNeighbourVisit = null;
  }
  neighbourHomeActionFeedback = null;
  selectedHomeHotspot = null;
  $('#home-exploration-modal').hidden = true;
  $('#title-screen').hidden = true;
  if (state.mode === 'free-roam') {
    showDailyLife();
    if (activeNeighbourVisit) {
      renderHomeExploration();
      $('#home-exploration-modal').hidden = false;
    }
    return;
  }
  $('#daily-life-screen').hidden = true;
  $('#dialogue-wrap').hidden = false;
  render();
}
function advance(): void {
  clearAutoSkipTimer();
  if (isTyping) {
    finishDialogueText();
    return;
  }
  const beat = story[state.beatId];
  if (!beat.next) { toast('You have reached the end of this opening scene.'); return; }
  state.history.push(beat.speaker + ': ' + beat.text);
  recordJournalEntry('story', beat.speaker === 'Narration' ? 'A story moment' : 'A conversation with ' + beat.speaker, beat.text.slice(0, 520), 'story:' + state.beatId);
  state.beatId = beat.next;
  save(true);
  render();
}
$('#start-button').addEventListener('click', () => openSaveSlots('new'));
$('#save-slots-button').addEventListener('click', () => openSaveSlots('load'));
$('#menu-save-slots-button').addEventListener('click', () => {
  $('#menu-modal').hidden = true;
  openSaveSlots('save');
});
$('#menu-calendar-button').addEventListener('click', () => {
  $('#menu-modal').hidden = true;
  openCalendar();
});
$('#menu-journal-button').addEventListener('click', () => {
  $('#menu-modal').hidden = true;
  openJournal();
});
$('#title-settings-button').addEventListener('click', () => { $('#settings-modal').hidden = false; });
$('#credits-button').addEventListener('click', () => { $('#credits-modal').hidden = false; });
$('#menu-button').addEventListener('click', () => {
  if (!$('#dialogue-wrap').hidden || !$('#daily-life-screen').hidden) {
    if (isTyping) finishDialogueText();
    $('#menu-modal').hidden = false;
  }
});
$('#resume-button').addEventListener('click', () => { $('#menu-modal').hidden = true; });
$('#menu-save-button').addEventListener('click', () => save());
$('#menu-settings-button').addEventListener('click', () => { $('#menu-modal').hidden = true; $('#settings-modal').hidden = false; });
$('#return-title-button').addEventListener('click', () => {
  save(true);
  $('#menu-modal').hidden = true;
  $('#dialogue-wrap').hidden = true;
  $('#daily-life-screen').hidden = true;
  $('#explore-button').hidden = true;
  $('#title-screen').hidden = false;
  $('#continue-button').hidden = false;
  $('#progress').textContent = 'AUTOSAVE ON · ' + activeSlotId.toUpperCase();
});
$('#continue-button').addEventListener('click', () => begin(true));
$('#next-button').addEventListener('click', advance);
$('#start-free-roam').addEventListener('click', () => {
  if (state.beatId !== 'sunday-end') return;
  if (!state.world.started) {
    state.world = { ...DEFAULT_WORLD_STATE, dayIndex: 7, week: 2, started: true };
    state.history.push('The first week ends. A new week begins, and the neighbourhood is yours to explore at your own pace.');
  }
  state.mode = 'free-roam';
  save(true);
  showDailyLife();
});
$('#explore-button').addEventListener('click', () => { clearAutoSkipTimer(); showDailyLife(); });
$('#daily-wait-button').addEventListener('click', () => {
  const oldDay = currentWorldDay(state.world);
  const oldPeriod = currentWorldPeriod(state.world);
  advanceWorldTimeWithinNeighbourHomeVisit();
  state.history.push('Waited through ' + oldPeriod.toLowerCase() + ' on ' + oldDay.toLowerCase() + '.');
  recordJournalEntry('activity', 'A quiet stretch of time', 'Candy waited through ' + oldPeriod.toLowerCase() + ' on ' + oldDay.toLowerCase() + '.');
  save(true);
  renderDailyLife();
});
$('#daily-return-story').addEventListener('click', () => {
  state.mode = 'story';
  save(true);
  $('#daily-life-screen').hidden = true;
  $('#dialogue-wrap').hidden = false;
  render();
});
$('#calendar-button').addEventListener('click', openCalendar);
$('#journal-button').addEventListener('click', openJournal);
$('#calendar-prev').addEventListener('click', () => {
  calendarMonthOffset -= 1;
  const current = getCurrentGameDate();
  selectedCalendarDate = new Date(current.getFullYear(), current.getMonth() + calendarMonthOffset, 1);
  renderCalendar();
});
$('#calendar-next').addEventListener('click', () => {
  calendarMonthOffset += 1;
  const current = getCurrentGameDate();
  selectedCalendarDate = new Date(current.getFullYear(), current.getMonth() + calendarMonthOffset, 1);
  renderCalendar();
});
$('#journal-filter').addEventListener('change', renderJournal);
$('#map-button').addEventListener('click', () => { clearAutoSkipTimer(); selectedMapLocation = currentLocationId(); renderTownMap(); $('#town-map-modal').hidden = false; });
$('#town-life-button').addEventListener('click', () => { clearAutoSkipTimer(); renderTownLife(); $('#town-life-modal').hidden = false; });
$('#visit-location-button').addEventListener('click', () => {
  const selectedOpenArea = townLocations.find(location => location.id === selectedMapLocation && location.access === 'open-area');
  if (selectedOpenArea) {
    if (state.mode !== 'free-roam') return;
    if (selectedOpenArea.id !== currentLocationId()) {
      state.world = travelToPlace(state.world, selectedOpenArea.id);
      save(true);
      $('#town-map-modal').hidden = true;
      renderDailyLife();
    } else {
      $('#town-map-modal').hidden = true;
    }
    return;
  }
  const selectedNeighbourHome = neighbourHomeAtLocation(selectedMapLocation);
  if (selectedNeighbourHome) { enterNeighbourHome(selectedNeighbourHome); return; }
  if (selectedMapLocation === 'boutique') {
    if (!state.flags.includes('visited-boutique')) { toast('You have not discovered the boutique yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('boutique', currentWorldPeriod(state.world))) { toast('The Premium Boutique is closed right now.'); return; }
      recordPublicPlaceMapEntry('boutique');
      state.world = travelToPlace(state.world, 'boutique');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    renderBoutique();
    $('#boutique-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'boathouse') {
    if (!state.flags.includes('visited-boathouse')) { toast('You have not discovered the lakeside boathouse yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('boathouse', currentWorldPeriod(state.world))) { toast('The boathouse is closed right now.'); return; }
      recordPublicPlaceMapEntry('boathouse');
      state.world = travelToPlace(state.world, 'boathouse');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    $('#boathouse-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'barber-shop') {
    if (!state.flags.includes('visited-barber-shop')) { toast('You have not discovered the barber shop yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('barber-shop', currentWorldPeriod(state.world))) { toast('The barber shop is closed right now.'); return; }
      recordPublicPlaceMapEntry('barber-shop');
      state.world = travelToPlace(state.world, 'barber-shop');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    renderBarberShop();
    $('#barber-shop-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'mall') {
    if (!state.flags.includes('visited-mall')) { toast('You have not discovered Greenway Mall yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('mall', currentWorldPeriod(state.world))) { toast('Greenway Mall is closed right now.'); return; }
      recordPublicPlaceMapEntry('mall');
      state.world = travelToPlace(state.world, 'mall');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    $('#mall-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'clothing-store') {
    if (!state.flags.includes('visited-clothing-store')) { toast('You have not discovered Mitra Garments yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('clothing-store', currentWorldPeriod(state.world))) { toast('Mitra Garments is closed right now.'); return; }
      recordPublicPlaceMapEntry('clothing-store');
      state.world = travelToPlace(state.world, 'clothing-store');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    renderClothingStore();
    $('#clothing-store-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'cafe') {
    if (!state.flags.includes('visited-cafe')) { toast('You have not visited the café yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('cafe', currentWorldPeriod(state.world))) { toast('The Corner Café is closed right now.'); return; }
      recordPublicPlaceMapEntry('cafe');
      state.world = travelToPlace(state.world, 'cafe');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    renderCafe();
    $('#cafe-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'market') {
    if (!state.flags.includes('visited-market')) { toast('You have not visited the market yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('market', currentWorldPeriod(state.world))) { toast('The morning market is closed right now.'); return; }
      recordPublicPlaceMapEntry('market');
      state.world = travelToPlace(state.world, 'market');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    renderMarket();
    $('#market-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'pharmacy') {
    if (!state.flags.includes('visited-pharmacy')) { toast('You have not visited the pharmacy yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('pharmacy', currentWorldPeriod(state.world))) { toast('Sahana Pharmacy is closed right now.'); return; }
      recordPublicPlaceMapEntry('pharmacy');
      state.world = travelToPlace(state.world, 'pharmacy');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    renderPharmacy();
    $('#pharmacy-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'bakery') {
    if (!state.flags.includes('visited-bakery')) { toast('You have not visited the bakery yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('bakery', currentWorldPeriod(state.world))) { toast('Kavya’s Bakery is closed right now.'); return; }
      recordPublicPlaceMapEntry('bakery');
      state.world = travelToPlace(state.world, 'bakery');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    renderBakery();
    $('#bakery-modal').hidden = false;
    return;
  }
  if (selectedMapLocation === 'tea') {
    if (!state.flags.includes('visited-tea-stall')) { toast('You have not stopped here yet.'); return; }
    if (state.mode === 'free-roam') {
      if (!isPublicPlaceOpen('tea', currentWorldPeriod(state.world))) { toast('The tea stall is closed right now.'); return; }
      recordPublicPlaceMapEntry('tea');
      state.world = travelToPlace(state.world, 'tea');
      save(true);
      renderDailyLife();
    }
    $('#town-map-modal').hidden = true;
    $('#tea-stall-modal').hidden = false;
    renderTeaStallRegulars();
    renderTeaStallWallet();
    renderTeaStallSeatAction();
    $('#tea-stall-detail').textContent = PUBLIC_PLACE_ARRIVAL_DETAILS.tea.returning;
    return;
  }
  const canVisitStore = state.flags.includes('visited-provision') || state.beatId === 'tuesday-shop' || state.history.some(line => line.startsWith('Shopkeeper:'));
  if (!canVisitStore) { toast('You have not met Ravi uncle yet.'); return; }
  const firstStoreMapVisit = !state.flags.includes('visited-provision');
  if (state.mode === 'free-roam') {
    if (!isPublicPlaceOpen('provision', currentWorldPeriod(state.world))) { toast('Ravi Stores is closed right now.'); return; }
    recordPublicPlaceMapEntry('provision');
    state.world = travelToPlace(state.world, 'provision');
    save(true);
    renderDailyLife();
  }
  $('#town-map-modal').hidden = true;
  $('#store-modal').hidden = false;
  selectedStoreItem = null;
  $('#store-buy-button').hidden = true;
  renderStoreEconomy();
  $('#store-detail-text').textContent = PUBLIC_PLACE_ARRIVAL_DETAILS.provision[firstStoreMapVisit ? 'first' : 'returning'];
});
function renderTeaStallRegulars(): void {
  const day = currentWorldDay(state.world);
  const period = currentWorldPeriod(state.world);
  const host = $('#tea-stall-regulars-live');
  host.innerHTML = '';
  const regulars = peopleAt(day, period, 'tea', state.flags, state.world.dayIndex);
  if (!regulars.length) {
    const empty = document.createElement('p');
    empty.textContent = 'The regular table is between visits. The owner keeps the kettle going while the junction carries on outside.';
    host.append(empty);
    return;
  }
  for (const person of regulars) {
    const card = document.createElement('article');
    card.className = 'tea-stall-regular-person';
    const heading = document.createElement('div');
    heading.className = 'tea-stall-regular-heading';
    const name = document.createElement('strong');
    name.textContent = person.name;
    const status = document.createElement('small');
    status.textContent = person.status === 'around' ? 'HERE NOW' : 'BUSY';
    heading.append(name, status);
    const activity = document.createElement('p');
    activity.textContent = person.activity;
    card.append(heading, activity);
    if (state.mode === 'free-roam' && person.status === 'around') {
      const flag = 'daily-social:' + state.world.week + ':' + state.world.dayIndex + ':' + state.world.periodIndex + ':' + person.id;
      const talk = document.createElement('button');
      talk.type = 'button';
      talk.textContent = state.flags.includes(flag) ? 'ALREADY CAUGHT UP' : 'TALK FOR A WHILE';
      talk.disabled = state.flags.includes(flag);
      talk.addEventListener('click', () => spendTimeWithTeaRegular(person));
      card.append(talk);
    }
    host.append(card);
  }
}

function spendTimeWithTeaRegular(person: VisiblePerson): void {
  const day = currentWorldDay(state.world);
  const period = currentWorldPeriod(state.world);
  const flag = 'daily-social:' + state.world.week + ':' + state.world.dayIndex + ':' + state.world.periodIndex + ':' + person.id;
  const present = peopleAt(day, period, 'tea', state.flags, state.world.dayIndex)
    .some(candidate => candidate.id === person.id && candidate.status === 'around');
  if (state.mode !== 'free-roam' || person.locationId !== 'tea' || !present || state.flags.includes(flag)) return;
  state.flags.push(flag);
  const exchange = getDailySocialExchange(person.id, day, period, state.world.dayIndex, state.world.periodIndex, state.flags)
    ?? 'You exchange a few friendly words before the next customer steps up to the counter.';
  state.history.push(day + ' · ' + period + ' — ' + person.name + ': ' + exchange);
  recordJournalEntry('people', 'A little time with ' + person.name, exchange);
  advanceWorldTimeWithinNeighbourHomeVisit();
  save(true);
  renderDailyLife();
  renderTeaStallRegulars();
  renderTeaStallSeatAction();
}

function renderTeaStallWallet(): void {
  $('#tea-stall-wallet').textContent = '₹' + state.economy.wallet.toLocaleString('en-IN');
  document.querySelectorAll<HTMLButtonElement>('[data-tea-order]').forEach(button => {
    const price = Number(button.dataset.price);
    const remaining = getTeaStallStockRemaining(state.flags, state.world.dayIndex, button.dataset.teaOrder ?? '');
    const stockLabel = button.querySelector('span');
    if (stockLabel) stockLabel.textContent = remaining > 0 ? '₹' + price + ' · ' + remaining + ' left' : 'SOLD OUT TODAY';
    button.disabled = remaining <= 0 || !Number.isSafeInteger(price) || state.economy.wallet < price;
  });
}

function renderTeaStallSeatAction(): void {
  const button = $<HTMLButtonElement>('[data-tea-talk="seat"]');
  const usedToday = state.flags.includes('tea-stall-seat:' + state.world.dayIndex);
  button.disabled = state.mode === 'free-roam' && usedToday;
  button.textContent = state.mode === 'free-roam' && usedToday
    ? 'YOU HAVE SPENT TIME HERE TODAY'
    : 'TAKE THE WINDOW SEAT · SPEND A PERIOD';
}
document.querySelectorAll<HTMLButtonElement>('[data-tea-order]').forEach(button => button.addEventListener('click', () => {
  const menu: Record<string, { id: string; name: string; price: number }> = {
    tea: { id: 'tea', name: 'Ginger tea', price: 15 },
    coffee: { id: 'coffee', name: 'Filter coffee', price: 20 },
    bajji: { id: 'bajji', name: 'Onion bajji', price: 25 }
  };
  const item = menu[button.dataset.teaOrder ?? ''];
  if (!item || Number(button.dataset.price) !== item.price) return;
  const stock = recordTeaStallPurchase([...state.flags], state.world.dayIndex, item.id, 1);
  if (!stock.ok) {
    toast(stock.reason === 'sold-out' ? 'That item has sold out for today.' : 'That order is unavailable.');
    renderTeaStallWallet();
    return;
  }
  const result = recordExpense(state.economy, item.price, item.name + ' at the tea stall');
  if (!result.ok) {
    toast(result.reason === 'insufficient-funds' ? 'Not enough cash for that.' : 'That order is unavailable.');
    renderTeaStallWallet();
    return;
  }
  state.economy = result.state;
  state.flags = stock.flags;
  state.history.push('Tea stall — ' + item.name + ' for ₹' + item.price + '. Wallet: ₹' + state.economy.wallet + '.');
  recordJournalEntry('activity', 'Tea stall · ' + item.name, 'Bought ' + item.name + ' for ₹' + item.price + '. Wallet remaining: ₹' + state.economy.wallet + '.');
  $('#tea-stall-detail').textContent = item.name + ' arrives warm, with a little curl of steam. The owner gives a quick nod before turning to the next customer.';
  save(true);
  renderTeaStallWallet();
  toast(item.name + ' · ₹' + item.price);
}));
document.querySelectorAll<HTMLButtonElement>('[data-tea-talk]').forEach(button => button.addEventListener('click', () => {
  const details: Record<string, string> = {
    regulars: '“ನಿನ್ನೆ ಕೂಡ ಇದೇ ಹೇಳಿದ್ದೆ!” one man says. His friend taps the newspaper. “At least the pothole has a name now. Everybody knows it.” The owner shakes his head, smiling, and keeps pouring tea.',
    owner: '“ಇವತ್ತು onion bajji ಚೆನ್ನಾಗಿದೆ. Rain ಬಂದರೆ ಇನ್ನೂ ಚೆನ್ನಾಗಿರುತ್ತೆ.” He lifts the lid from a steel container; the smell of fried curry leaves and onion drifts across the counter.',
    seat: 'You take the window seat and settle in for a little while. A newspaper rustles nearby, the kettle gives its familiar hiss, and a cool breeze slips beneath the awning.'
  };
  const action = button.dataset.teaTalk ?? '';
  const detail = details[action];
  if (!detail) return;
  $('#tea-stall-detail').textContent = detail;
  if (action === 'seat' && state.mode === 'free-roam') {
    const dailySeatFlag = 'tea-stall-seat:' + state.world.dayIndex;
    if (state.flags.includes(dailySeatFlag)) {
      toast('You have already spent a little while here today.');
      renderTeaStallSeatAction();
      return;
    }
    state.flags.push(dailySeatFlag);
    state.history.push('Tea stall — ' + detail);
    recordJournalEntry('activity', 'A little while at the tea stall', detail);
    advanceWorldTimeWithinNeighbourHomeVisit();
    save(true);
    renderDailyLife();
    renderTeaStallRegulars();
    renderTeaStallSeatAction();
    return;
  }
  const flag = 'tea-stall-interaction:' + action;
  if (!state.flags.includes(flag)) {
    state.flags.push(flag);
    state.history.push('Tea stall — ' + detail);
    recordJournalEntry('activity', 'A moment at the tea stall', detail);
    save(true);
  }
}));
document.querySelectorAll<HTMLButtonElement>('[data-store-action]').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.storeAction ?? '';
  const details: Record<string, {title:string; detail:string}> = {
    'parle-g': {title:'Parle-G biscuits · ₹10',detail:'The familiar yellow packet sits in a glass jar near the counter. The edges of the stack are perfectly aligned. Ravi uncle keeps the small packets within easy reach of children.'},
    'good-day': {title:'Good Day cookies · ₹20',detail:'A row of buttery cookies is visible through the packet window. A few packets are tucked behind the front row, probably to keep the display looking full.'},
    'mixture': {title:'Spicy mixture · ₹15',detail:'A large transparent jar holds a crunchy mixture of sev, peanuts and fried curry leaves. The lid has a handwritten label, and the smell is faintly peppery.'},
    'soap': {title:'Bathing soap · ₹28',detail:'The soaps are stacked by brand and fragrance. Their cardboard boxes have softened slightly in the coastal humidity.'},
    'tea-powder': {title:'Tea powder · ₹65',detail:'A few familiar tea brands share one shelf. Ravi uncle has written the prices in blue pen on small strips of white card.'},
    'notebook': {title:'Ruled notebook · ₹35',detail:'The notebooks have plain covers in blue, green and maroon. Their pages are ruled in pale blue, with a red margin.'},
    'eggs': {title:'Eggs · half-dozen · ₹45',detail:'A small carton of six eggs sits in a cool tray behind the counter. Ravi uncle keeps the cartons shaded and checks them before putting them out.'},
    'bread': {title:'Fresh bread loaf · ₹35',detail:'A soft loaf is wrapped in clear paper, with the day’s delivery marked on a small sticker. It is good for toast or a quick sandwich.'},
    'rava': {title:'Semolina · 500 g · ₹40',detail:'A sealed half-kilo packet of fine semolina, kept with the dry pantry staples for a simple upma or breakfast.'},
    'talk-ravi': {title:'A familiar greeting',detail:'“ಏನ್ ಸಮಾಚಾರ, ಮಗಾ? How is Ajja and Ajji? ಬಹಳ ದಿನ ಆಯ್ತು ನಿಮ್ಮನ್ನ ನೋಡಿದ್ದು.” Ravi uncle smiles, then reaches for a packet someone has asked him to weigh. “Take your time. ಏನಾದ್ರೂ ಬೇಕಿದ್ರೆ ಹೇಳು.”'}
  };
  const item = details[action];
  if (!item) return;
  const catalogueItem = raviStoreItems.find(candidate => candidate.id === action);
  selectedStoreItem = catalogueItem?.id ?? null;
  const buyButton = $<HTMLButtonElement>('#store-buy-button');
  buyButton.hidden = !catalogueItem;
  if (catalogueItem) {
    buyButton.textContent = 'BUY FOR ₹' + catalogueItem.price;
    buyButton.disabled = state.economy.wallet < catalogueItem.price || getRaviStoreStockRemaining(state.flags, state.world.dayIndex, catalogueItem.id) <= 0;
  }
  const visitCount = getPublicPlaceVisitCount('provision', state.flags);
  const returnLine = action === 'talk-ravi' ? takePublicPlaceReturnCallback('provision', 'provision-ravi', [
    'Ravi uncle looks up with a smile. “ಏನ್ ಸಮಾಚಾರ? Back again, ah? Take your time; I’ve moved the notebooks closer to the counter.”',
    '“ಇಲ್ಲಿ ಎಲ್ಲ ಗೊತ್ತಾಯ್ತು ಅನ್ಸುತ್ತೆ,” Ravi uncle says, turning the weighing scale. “If you can’t find something, just ask.”'
  ]) : null;
  const detail = action === 'talk-ravi' && visitCount >= 2
    ? returnLine ?? 'Ravi uncle gives you a familiar nod and turns back to the weighing scale.'
    : item.detail;
  const flag = 'store-inspected:' + action;
  let changed = false;
  if (!state.flags.includes(flag)) {
    state.flags.push(flag);
    changed = true;
    if (!returnLine) {
      state.history.push('Ravi Stores — ' + item.title + ': ' + detail);
      recordJournalEntry('activity', item.title, detail);
    }
  }
  if (returnLine) {
    state.history.push('Ravi Stores — ' + returnLine);
    recordJournalEntry('people', 'A familiar word with Ravi', returnLine);
    changed = true;
  }
  if (changed) save(true);
  $('#store-detail-text').textContent = detail;
  renderRaviStoreStockStatus();
  document.querySelectorAll<HTMLButtonElement>('[data-store-action]').forEach(control => control.classList.toggle('is-inspected', control === button));
}));
$('#store-buy-button').addEventListener('click', () => {
  if (!selectedStoreItem) return;
  const dayIndex = state.world.dayIndex;
  const stock = recordRaviStorePurchase([...state.flags], dayIndex, selectedStoreItem, 1);
  if (!stock.ok) {
    toast(stock.reason === 'sold-out' ? 'That item is sold out for today.' : 'That stock request is invalid.');
    renderRaviStoreStockStatus();
    return;
  }
  const result = purchaseStoreItem(state.economy, selectedStoreItem);
  if (!result.ok) {
    toast(result.reason === 'insufficient-funds' ? 'Not enough cash for that.' : 'That item cannot be purchased.');
    return;
  }
  state.economy = result.state;
  state.flags = stock.flags;
  const item = raviStoreItems.find(candidate => candidate.id === selectedStoreItem)!;
  state.history.push('Ravi Stores — Bought ' + item.name + ' for ₹' + item.price + '. Wallet: ₹' + state.economy.wallet + '.');
  recordJournalEntry('activity', 'Bought ' + item.name, 'Paid ₹' + item.price + '. Wallet remaining: ₹' + state.economy.wallet + '.');
  save(true);
  renderStoreEconomy();
  toast(item.name + ' added to your bag.');
});
$('#market-ask-vendor').addEventListener('click', askMarketVendor);
$('#cafe-talk-button').addEventListener('click', talkToNikhil);
$('#cafe-collect-button').addEventListener('click', finishCafeOrder);
$('#bakery-talk-button').addEventListener('click', talkToKavya);
$('#bakery-collect-button').addEventListener('click', finishBakeryOrder);
document.querySelectorAll<HTMLButtonElement>('[data-pharmacy-question]').forEach(button => button.addEventListener('click', () => answerPharmacyQuestion(button.dataset.pharmacyQuestion ?? '')));
$('#phone-button').addEventListener('click', openPhone);
$('#inventory-button').addEventListener('click', () => { clearAutoSkipTimer(); renderInventory(); $('#inventory-modal').hidden = false; });
$('#history-button').addEventListener('click', () => {
  clearAutoSkipTimer();
  const content = $('#history-content');
  content.innerHTML = '';
  state.history.forEach((line) => { const p = document.createElement('p'); p.textContent = line; content.append(p); });
  $('#history-modal').hidden = false;
});
$('#people-button').addEventListener('click', () => { clearAutoSkipTimer(); renderPeople(); $('#people-modal').hidden = false; });
$('#text-size').addEventListener('change', (event) => {
  textScale = Number((event.target as HTMLSelectElement).value);
  $('#dialogue').style.fontSize = 'calc(1rem * ' + textScale + ')';
  saveUserSettings();
});
$('#text-speed').addEventListener('change', (event) => {
  textSpeed = (event.target as HTMLSelectElement).value as TextSpeed;
  saveUserSettings();
  if (textSpeed === 'instant' && isTyping) finishDialogueText();
});
$('#skip-read-text').addEventListener('change', (event) => {
  skipReadText = (event.target as HTMLInputElement).checked;
  if (!skipReadText) clearAutoSkipTimer();
  saveUserSettings();
});
document.querySelectorAll<HTMLButtonElement>('[data-close]').forEach((button) => button.addEventListener('click', () => {
  if (button.dataset.close === 'wardrobe-modal') { closeWardrobe(); return; }
  if (button.dataset.close === 'home-exploration-modal' && activeNeighbourVisit) leaveNeighbourHomeVisit();
  $('#' + button.dataset.close).hidden = true;
  if (button.dataset.close === 'interaction-modal') restoreInspectionTarget();
}));
document.querySelectorAll<HTMLElement>('.modal').forEach((modal) => modal.addEventListener('click', (event) => {
  if (event.target !== modal) return;
  if (modal.id === 'wardrobe-modal') { closeWardrobe(); return; }
  if (modal.id === 'home-exploration-modal' && activeNeighbourVisit) leaveNeighbourHomeVisit();
  modal.hidden = true;
  if (modal.id === 'interaction-modal') restoreInspectionTarget();
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && activeCutscene) { activeCutscene.skip(); return; }
  if (event.key === 'Escape') {
    const openModals = [...document.querySelectorAll<HTMLElement>('.modal:not([hidden])')];
    const openModal = openModals[openModals.length - 1];
    if (openModal) {
      if (openModal.id === 'wardrobe-modal') closeWardrobe();
      else {
        if (openModal.id === 'home-exploration-modal' && activeNeighbourVisit) leaveNeighbourHomeVisit();
        openModal.hidden = true;
        if (openModal.id === 'interaction-modal') restoreInspectionTarget();
      }
    }
    else if (!$('#dialogue-wrap').hidden || !$('#daily-life-screen').hidden) {
      if (isTyping) finishDialogueText();
      $('#menu-modal').hidden = false;
    }
  }
});
function setupMenuCharacterStages(): void {
  const characterKeys = ['ananya', 'meera', 'devika'] as const;
  for (const stage of document.querySelectorAll<HTMLElement>('[data-menu-character-stage]')) {
    for (const card of stage.querySelectorAll<HTMLElement>('[data-menu-character]')) {
      const key = card.dataset.menuCharacter;
      if (!key || !characterKeys.includes(key as typeof characterKeys[number])) continue;
      const characterKey = key as typeof characterKeys[number];
      const image = card.querySelector<HTMLImageElement>('img');
      const frame = card.querySelector<HTMLElement>('.title-character-frame');
      if (!image || !frame) continue;
      image.src = portraitAssets[characterKey];
      image.alt = '';
      applyPortraitMotion(frame, characterKey);
      const stopBlink = startNaturalBlink(frame);
      menuCharacterBlinkStops.push(stopBlink);
    }
  }
}
const menuCharacterBlinkStops: Array<() => void> = [];
setupMenuCharacterStages();

loadUserSettings();
if (load()) $('#continue-button').hidden = false;

if (import.meta.env.DEV) {
  installDevDrawer({
    enterSandbox: () => {
      if (devSandboxActive || !$('#title-screen').hidden || activeCutscene || isTyping) return false;
      clearAutoSkipTimer();
      devOriginalState = JSON.parse(JSON.stringify(state)) as SaveData;
      devOriginalNeighbourVisit = activeNeighbourVisit;
      state = JSON.parse(JSON.stringify(state)) as SaveData;
      activeNeighbourVisit = null;
      devSandboxActive = true;
      $('#title-screen').hidden = true;
      $('#home-exploration-modal').hidden = true;
      if (state.mode === 'free-roam') showDailyLife();
      else {
        $('#daily-life-screen').hidden = true;
        $('#dialogue-wrap').hidden = false;
        render();
      }
      return true;
    },
    leaveSandbox: () => {
      if (!devSandboxActive || !devOriginalState) return;
      activeCutscene?.skip();
      clearAutoSkipTimer();
      if (isTyping) finishDialogueText();
      state = devOriginalState;
      activeNeighbourVisit = devOriginalNeighbourVisit;
      devOriginalState = null;
      devOriginalNeighbourVisit = null;
      if (state.mode === 'free-roam') {
        showDailyLife();
        if (activeNeighbourVisit) {
          renderHomeExploration();
          $('#home-exploration-modal').hidden = false;
        }
      } else {
        $('#daily-life-screen').hidden = true;
        $('#dialogue-wrap').hidden = false;
        render();
      }
      devSandboxActive = false;
    },
    getSnapshot: () => ({
      mode: state.mode,
      sceneId: state.beatId,
      sceneIds: Object.keys(story),
      dayIndex: state.world.dayIndex,
      week: state.world.week,
      periodIndex: state.world.periodIndex,
      day: currentWorldDay(state.world),
      period: currentWorldPeriod(state.world),
      flags: [...state.flags],
      relationships: JSON.parse(JSON.stringify(state.relationships)) as Record<string, Record<string, number>>
    }),
    jumpToScene: (sceneId) => {
      if (!story[sceneId] || !devSandboxActive) return false;
      state.mode = 'story';
      state.beatId = sceneId;
      activeNeighbourVisit = null;
      $('#title-screen').hidden = true;
      $('#daily-life-screen').hidden = true;
      $('#dialogue-wrap').hidden = false;
      render();
      return true;
    },
    setWorldTime: (dayIndex, periodIndex) => {
      if (!devSandboxActive) return;
      const safeDayIndex = Math.max(0, Math.min(365, Math.floor(Number.isFinite(dayIndex) ? dayIndex : 0)));
      state.mode = 'free-roam';
      state.world = {
        ...state.world,
        dayIndex: safeDayIndex,
        week: Math.floor(safeDayIndex / 7) + 1,
        periodIndex: Math.max(0, Math.min(3, Math.floor(Number.isFinite(periodIndex) ? periodIndex : 0))),
        locationId: 'home',
        started: true
      };
      activeNeighbourVisit = null;
      showDailyLife();
    },
    setRelationship: (character, stat, value) => {
      if (!devSandboxActive || !state.relationships[character as CharacterKey]) return;
      state.relationships[character as CharacterKey][stat as keyof RelationshipStats] = Math.max(0, Math.min(10, Number.isFinite(value) ? value : 0));
      if (state.mode === 'story') render();
    },
    setFlag: (flag, enabled) => {
      if (!devSandboxActive || !flag.trim()) return;
      const normalized = flag.trim();
      state.flags = enabled
        ? [...new Set([...state.flags, normalized])]
        : state.flags.filter(item => item !== normalized);
      if (state.mode === 'story') render();
      else renderDailyLife();
    }
  });
}


const startBootReadiness = (): void => {
  const bootScreen = document.getElementById('boot-screen');
  const progress = bootScreen?.querySelector<HTMLElement>('.boot-progress-track');
  const fill = bootScreen?.querySelector<HTMLElement>('#boot-progress-fill');
  const status = bootScreen?.querySelector<HTMLElement>('#boot-progress-status');
  if (!bootScreen || !progress || !fill || !status) {
    window.setTimeout(() => bootScreen?.classList.add('is-ready'), 420);
    return;
  }

  const essentialImages = Array.from(
    bootScreen.querySelectorAll<HTMLImageElement>(
      '.boot-coastal-art, .boot-game-logo, .boot-character-stage img'
    )
  );
  const settled = new Set<HTMLImageElement>();
  let failed = 0;
  const total = essentialImages.length;

  const settle = (image: HTMLImageElement, didFail = false): void => {
    if (settled.has(image)) return;
    settled.add(image);
    if (didFail) failed += 1;

    const readyCount = settled.size;
    progress.setAttribute('aria-valuemax', String(total));
    progress.setAttribute('aria-valuenow', String(readyCount));
    fill.style.width = `${total ? (readyCount / total) * 100 : 100}%`;
    status.textContent = `Preparing artwork · ${readyCount}/${total}`;

    if (readyCount === total) {
      status.textContent = failed
        ? 'Opening with available artwork'
        : 'Ready';
      window.setTimeout(() => bootScreen.classList.add('is-ready'), 420);
    }
  };

  if (total === 0) {
    status.textContent = 'Ready';
    window.setTimeout(() => bootScreen.classList.add('is-ready'), 420);
    return;
  }

  for (const image of essentialImages) {
    if (image.complete) {
      settle(image, image.naturalWidth === 0);
      continue;
    }
    image.addEventListener('load', () => settle(image), { once: true });
    image.addEventListener('error', () => settle(image, true), { once: true });
    window.setTimeout(() => settle(image, true), 9000);
  }
};
startBootReadiness();
