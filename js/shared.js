// === MODULE: SHARED ===
import { DOG_SHOW_AKC_BREEDS_2026 } from "./akc-breed-names.js?v=20260830-scalable-page-loading-v77";

globalThis.SNUGGLE_STAY_AKC_BREEDS = [...DOG_SHOW_AKC_BREEDS_2026];

const __snuggleStayModuleSource = `// === MODULE: SHARED ===
var SUPABASE_URL = "https://vwvkzniygessvwifrwvn.supabase.co";
var SUPABASE_ANON_KEY = "sb_publishable_IeKmeCMalVYUnYQUe3gEew_NdjAzmAQ";
var MEDIA_BUCKET = "kennel-media";
var MEDIA_UPLOADS_ARE_PRIVATE = true;
var MAX_MEDIA_UPLOAD_MB = 50;
var MAX_MEDIA_UPLOAD_BYTES = MAX_MEDIA_UPLOAD_MB * 1024 * 1024;
var MAX_IMAGE_SOURCE_UPLOAD_MB = 25;
var MAX_IMAGE_SOURCE_UPLOAD_BYTES = MAX_IMAGE_SOURCE_UPLOAD_MB * 1024 * 1024;
var MAX_DOCUMENT_UPLOAD_MB = 10;
var MAX_DOCUMENT_UPLOAD_BYTES = MAX_DOCUMENT_UPLOAD_MB * 1024 * 1024;
var IMAGE_UPLOAD_TYPES = ["image/jpeg", "image/png", "image/webp"];
var VIDEO_UPLOAD_TYPES = ["video/mp4", "video/quicktime", "video/webm", "video/x-m4v"];
var CUSTOMER_UPDATE_MEDIA_TYPES = [...IMAGE_UPLOAD_TYPES, ...VIDEO_UPLOAD_TYPES];
var CUSTOMER_UPDATE_MEDIA_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".mp4", ".mov", ".webm", ".m4v"];
var VACCINATION_UPLOAD_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
var DOG_DOCUMENT_UPLOAD_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
var COMPRESSIBLE_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
var COMPRESSIBLE_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
var IMAGE_OPTIMIZATION_OUTPUT_TYPE = "image/jpeg";
var IMAGE_OPTIMIZATION_QUALITY_STEP = 0.04;
var IMAGE_OPTIMIZATION_PRESETS = {
  profilePhoto: {
    maxLongEdge: 900,
    initialQuality: 0.82,
    minQuality: 0.70,
    targetBytes: 600 * 1024,
    suffix: "profile",
  },
  documentScan: {
    maxLongEdge: 2400,
    initialQuality: 0.86,
    minQuality: 0.74,
    targetBytes: 1.5 * 1024 * 1024,
    suffix: "document",
  },
  generalPhoto: {
    maxLongEdge: 1600,
    initialQuality: 0.80,
    minQuality: 0.68,
    targetBytes: 1024 * 1024,
    suffix: "photo",
  },
};
var APP_PRODUCTION_URL = "https://kennel.centraltexashusky.com/";
var APP_WIX_EMBED_URL = "https://www.centraltexashusky.com/kennel-tracker";
var APP_AUTH_REDIRECT_URL = APP_PRODUCTION_URL;
var TASK_TEMPLATE_RECORD_TYPE = "dailyTaskTemplate";
var TASK_TEMPLATE_RECORD_ID = "daily-task-template";

var $ = (selector) => document.querySelector(selector);
var $$ = (selector) => [...document.querySelectorAll(selector)];
function cssEscapeValue(value = "") {
  const text = String(value || "");
  if (globalThis.CSS?.escape) return CSS.escape(text);
  return text.replace(/["\\\\]/g, "\\\\$&");
}

var CUDDLE_STAY_THEME_KEY = "cuddleStayTheme";

function normalizeCuddleStayTheme(value) {
  // A single light workspace is now the product default, including legacy profiles.
  return "light";
}

function optionalCuddleStayTheme(value) {
  const normalized = String(value || "").trim().toLowerCase();
  return normalized === "dark" || normalized === "light" ? "light" : "";
}

function rememberCuddleStayTheme(theme) {
  const normalizedTheme = normalizeCuddleStayTheme(theme);
  try {
    localStorage.setItem(CUDDLE_STAY_THEME_KEY, normalizedTheme);
  } catch (error) {
    // Storage can be blocked; keep the selected theme for this session.
  }
  return normalizedTheme;
}

function themePreferenceFromUserProfile(profile = {}) {
  profile = profile || {};
  return optionalCuddleStayTheme(
    profile.themePreference
      || profile.preferences?.theme
      || profile.uiPreferences?.theme
      || profile.theme,
  );
}

function currentUserThemePreference() {
  if (!currentUser?.email || currentUser.authProvider === "admin-impersonation") return "";
  return themePreferenceFromUserProfile(savedUserFor(currentUser) || currentUser);
}

function localCuddleStayTheme() {
  try {
    return normalizeCuddleStayTheme(localStorage.getItem(CUDDLE_STAY_THEME_KEY));
  } catch (error) {
    return "light";
  }
}

function getSavedCuddleStayTheme() {
  return currentUserThemePreference() || localCuddleStayTheme();
}

function activeCuddleStayTheme() {
  return normalizeCuddleStayTheme(document.documentElement.dataset.theme || getSavedCuddleStayTheme());
}

function updateThemeMenuState(theme = activeCuddleStayTheme()) {
  const normalizedTheme = normalizeCuddleStayTheme(theme);
  $$("[data-theme-option]").forEach((button) => {
    const active = normalizeCuddleStayTheme(button.dataset.themeOption) === normalizedTheme;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function applyCuddleStayTheme(theme) {
  const normalizedTheme = normalizeCuddleStayTheme(theme);
  document.documentElement.dataset.theme = normalizedTheme;
  updateThemeMenuState(normalizedTheme);
}

function applyCurrentUserThemePreference() {
  const profileTheme = currentUserThemePreference();
  if (!profileTheme) return "";
  rememberCuddleStayTheme(profileTheme);
  applyCuddleStayTheme(profileTheme);
  if (currentUser) {
    currentUser.themePreference = profileTheme;
    currentUser.preferences = { ...(currentUser.preferences || {}), theme: profileTheme };
    currentUser.uiPreferences = { ...(currentUser.uiPreferences || {}), theme: profileTheme };
  }
  return profileTheme;
}

function saveCurrentUserThemePreference(theme, options = {}) {
  // Retained for older callers. Appearance must not trigger a profile write.
  return null;
}

function saveCuddleStayTheme(theme) {
  const normalizedTheme = normalizeCuddleStayTheme(theme);
  rememberCuddleStayTheme(normalizedTheme);
  applyCuddleStayTheme(normalizedTheme);
  saveCurrentUserThemePreference(normalizedTheme);
}

function handleThemeOptionClick(button = null) {
  if (!button?.dataset?.themeOption || button.disabled) return false;
  saveCuddleStayTheme(button.dataset.themeOption);
  return true;
}

var form = $("#kennelForm");
var modeLabel = $("#modeLabel");
var daySelect = $("#dayOfWeek");
var mondaySection = $("#mondaySection");
var tuesdaySection = $("#tuesdaySection");
var helperName = $("#helperName");
var helperEmail = $("#helperEmail");
var helperKey = $("#helperKey");
var loginStatus = $("#loginStatus");
var loginHelp = $("#loginHelp");
var syncNowButton = $("#syncNowButton");
var clearLocalCacheButton = $("#clearLocalCacheButton");
var headerUserName = $("#headerUserName");
var headerLogoutButton = $("#headerLogoutButton");
var syncIntervalId = null;
var realtimeChannel = null;
var realtimeRenderTimer = null;
var realtimePendingTypes = new Set();
var realtimeReconnectTimer = null;
var remoteLoadInProgress = false;
var lastRemoteRecordsSignature = null;
var deferredRemoteRenderTimer = null;
var lastUserScrollAt = 0;
var lastRemoteTaskCompletionSignature = "";
var currentUser = null;
var impersonationSession = null;
var supabaseClient = null;
var recordCache = {};
var recordRevision = {};
var remoteTypesFullyLoadedInMemory = new Set();
var localStorageQuotaCleanupAttempted = false;
var memoryOnlyRecordCacheWarnings = new Set();
var boardingDogConsolidationCache = { signature: "", result: [] };
var remoteLoadPromise = null;
var remoteLoadActiveTypes = new Set();
var remoteLoadQueuedTypes = new Set();
var remoteLoadQueuedRender = false;
var remoteLoadQueuedPageId = "";
var lastRemoteRecordsSignatureByRequest = new Map();
var lastRemoteRecordFetchModesByType = new Map();
var scheduledCareTaskRemoteWindowStart = "";
var scheduledCareTaskRemoteWindowEnd = "";
var scheduledCareTaskWindowRequestSequence = 0;
var boardingDogFullHistoryLoaded = false;
var boardingDogRemoteTotalCount = 0;
var boardingDogHistoryLoadPromise = null;
var boardingDogHistorySearchTimer = null;
var boardingRosterCounts = {};
var boardingRosterCountsLoadedAt = 0;
var boardingRosterCountLoadPromise = null;
var boardingRosterRequestedFilter = "";
var boardingRosterLoadingFilter = "";
var boardingRosterLoadedFilter = "";
var boardingRosterRemoteRowCount = 0;
var boardingRosterRemoteTotalRows = 0;
var BOARDING_ROSTER_REMOTE_PAGE_SIZE = 120;
var BOARDING_ROSTER_COUNTS_CACHE_TTL_MS = 30000;
var remoteLoadRequestSequence = 0;
var activePageRemoteLoadTimer = null;
var deferredPageRemoteLoadTimer = null;
var deferredPageRemoteLoadRequestId = 0;
var activePageRemoteLoadLastKey = "";
var activePageRemoteLoadLastAt = 0;
var activePageRemoteLoadFinishedAtByKey = new Map();
var dailyTaskCompletionCountByDate = new Map();
var dashboardTimelineRequestedDate = "";
var appHistoryNavigationInProgress = false;
var appSurfaceHistoryStack = [];
var activePageLoadingTargets = new Set();
var pageActivityProgressState = new Map();
var dailyTaskCompletionSyncAvailable = true;
var notificationReadSyncAvailable = true;
var renderDebounceTimer = null;
var renderDebounceOptions = null;
var detailDialogContext = null;
var pendingCustomerBooking = null;
var customerBookingSubmitInProgress = false;
var pendingBoardingCheckIn = null;
var activeClockIn = JSON.parse(localStorage.getItem("cth-active-clock-in") || "null") || "";
var localTestMode = false;
var dailyTaskTab = "morning";
var dailyTaskTabPointerDrag = null;
var suppressDailyTaskTabClick = false;
var dashboardAlertFilter = "All";
var dashboardShowAllAlerts = false;
var timesheetTab = "clock";
var timesheetFilterStart = "";
var timesheetFilterEnd = "";
var scheduleWeekDate = todayDate();
var operationCalendarMonth = todayDate().slice(0, 7);
var settingsUserTab = "admin";
var settingsUserSort = { key: "name", direction: "asc" };
var servicePricingFilter = "all";
var kennelBuildingTab = "Shed";
var boardingDogRosterFilter = "Active dogs";
var boardingDogPriorityFilter = "";
var boardingViewMode = "list";
var showRemainingTasksOnly = true;
var selectedDogPhotos = { owned: null, boarding: null, customer: null };
var ownedDogCareFilter = "All";

function ownedDogIsArchived(dog = {}) {
  return Boolean(dog?.ownedArchive?.archivedAt);
}

function activeOwnedDogRecords() {
  return readRecords("ownedDog").filter((dog) => !dog.removed && !ownedDogIsArchived(dog));
}
var pendingStructuredCareLogs = [];
var mediaZoomLevel = 1;
var activeServiceInfoIcon = null;
var serviceInfoTooltipEl = null;
var signedMediaUrlCache = new Map();
var profilePhotoBlobUrlCache = new Map();
var profilePhotoCacheWritePromises = new Map();
var profilePhotoHydrationTimers = new WeakMap();
var PROFILE_PHOTO_HYDRATION_CONCURRENCY = 4;
var PROFILE_PHOTO_FAILURE_TTL_MS = 120000;
var profilePhotoHydrationObserver = null;
var profilePhotoHydrationQueue = [];
var profilePhotoHydrationQueued = new WeakSet();
var profilePhotoHydrationActive = 0;
var profilePhotoFailureCache = new Map();
var customerProfileSyncInProgress = false;
var authSessionSyncPromise = null;
var authSessionSyncStartedAt = 0;
var suppressAuthSyncUntil = 0;
var taskTemplateSyncTimer = null;
var applyingRemoteTaskConfig = false;
var DERIVED_DOG_MODEL_RECORD_TYPES = new Set([
  "dog", "userDogAccess", "boardingReservation", "reservationService", "dogVaccination", "dogInternalNote",
  "dogActivityLog", "reservationCustomerUpdate", "dogClaimRequest", "legacyDogLink",
]);
var REMOTE_RENDER_SCROLL_IDLE_MS = 1200;
var REMOTE_LOAD_STALE_MS = 15000;
var REMOTE_TYPE_LOAD_TIMEOUT_MS = 7000;
var AUTH_BOOT_TIMEOUT_MS = 8000;
var AUTH_SYNC_STALE_MS = 15000;
var APP_RESUME_DEBOUNCE_MS = 900;
var APP_RESUME_REMOTE_REFRESH_MS = 30000;
var ACTIVE_PAGE_REMOTE_LOAD_THROTTLE_MS = 6000;
var ACTIVE_PAGE_REMOTE_CACHE_TTL_MS = 60000;
var DEFERRED_PAGE_REMOTE_LOAD_DELAY_MS = 700;
var NOTIFICATION_BACKGROUND_LOAD_DELAY_MS = 1500;
var NOTIFICATION_BACKGROUND_LOAD_THROTTLE_MS = 60000;
var BACKGROUND_SYNC_INTERVAL_MS = 120000;
var SYNC_META_STORAGE_KEY = "cth-sync-meta-v1";
var SYNC_DELTA_OVERLAP_MS = 2000;
var SYNC_FRESH_LABEL_REFRESH_MS = 60000;
var remoteLoadStartedAt = 0;
var lastRemoteLoadFinishedAt = 0;
var lastSuccessfulRemoteLoadFinishedAt = 0;
var lastRemoteRecordFetchFailedTypes = new Set();
var notificationBackgroundLoadTimer = null;
var lastNotificationBackgroundLoadAt = 0;
var syncFreshnessTimer = null;
var pendingHiddenTabRemoteRender = false;
var appInitialized = false;
var appResumeTimer = null;
var lastAppResumeAt = 0;
var autoSyncIdentityKey = "";
var showReadNotifications = false;
var visibleReadNotificationCount = 4;
var MAX_READ_NOTIFICATIONS = 10;
var NOTIFICATION_RETENTION_DAYS = 3;
var PROFILE_PHOTO_CACHE_NAME = "cth-profile-photo-cache-v2";
var PROFILE_PHOTO_CACHE_META_KEY = "cth-profile-photo-cache-meta-v2";
var PROFILE_PHOTO_CACHE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
var PROFILE_PHOTO_CACHE_MAX_ITEMS = 160;
var SIGNED_MEDIA_URL_STORAGE_KEY = "cth-signed-media-url-cache-v2";
var SIGNED_MEDIA_URL_CACHE_MAX_ITEMS = 240;
var PROFILE_PHOTO_FULL_VARIANT = "full";
var PROFILE_PHOTO_THUMBNAIL_VARIANT = "profileThumb";

function isRemoteLoadRequired() {
  if (!lastRemoteLoadFinishedAt) return true;
  return Date.now() - lastRemoteLoadFinishedAt > APP_RESUME_REMOTE_REFRESH_MS;
}

var careDefaults = {
  exerciseFrequencyDays: 0,
  trainingFrequencyDays: 0,
  bathIntervalDays: 0,
  heatCycleLengthDays: 183,
  heatExpectedSoonDays: 21,
  heatInHeatDays: 21,
};

var bathCareDefaultNote = "Ultimate shampoo, nailed trimed, paws trimmed, and ears cleaned";
var heatCareDefaultNote = "something important about the heat.";
var medicalCareDefaultNote = "injury to leg, fighting with others...";
var medicalCarePlaceholder = "injury to leg, fighting with others...";
var autoCareNotes = new Set([bathCareDefaultNote, heatCareDefaultNote, medicalCareDefaultNote, ""]);
var taskShiftLabels = {
  morning: "Morning",
  pm: "Evening",
  weekly: "Monday",
  tuesday: "Tuesday",
  monthly: "Monthly",
};
var defaultTaskTabMeta = [
  { id: "morning", label: "Morning", system: true },
  { id: "pm", label: "Evening", system: true },
  { id: "weekly", label: "Mondays", system: true },
  { id: "tuesday", label: "Tuesdays", system: true },
  { id: "monthly", label: "Monthly", system: true },
];
var mobilePrimaryPageIds = ["dashboardPage", "dailyPage", "ourDogsPage", "boardingDogsPage", "customerPage", "customerRequestsPage", "customerUpdatesPage", "customerFilesPage"];
var mobilePrimaryPageSet = new Set(mobilePrimaryPageIds);
var mobileMoreMenuItems = [
  { pageId: "pedigreePage", label: "Pedigree Research", roles: ["helper", "staff", "admin"] },
  { pageId: "emergencyPage", label: "Emergency Procedures", roles: ["helper", "staff", "admin"] },
  { pageId: "timesheetPage", label: "Timesheet", roles: ["helper", "staff", "admin"] },
  { pageId: "taskSchedulerPage", label: "Task Scheduling", roles: ["helper", "staff", "admin"] },
  { pageId: "requestsPage", label: "Requests & Maintenance", roles: ["helper", "staff", "admin"] },
  { pageId: "financialsPage", label: "Financials", roles: ["admin"] },
  { pageId: "settingsSetupPage", label: "Setup", roles: ["admin"] },
  { pageId: "settingsUsersPage", label: "Users", roles: ["admin"] },
  { pageId: "settingsKennelLocationsPage", label: "Kennel Locations", roles: ["admin"] },
  { pageId: "settingsHoursPage", label: "Hours of Operation", roles: ["admin"] },
  { pageId: "servicesPage", label: "Services & Pricing", roles: ["admin"] },
  { pageId: "settingsAlertsPage", label: "Alerts", roles: ["admin"] },
  { pageId: "settingsAuditLogPage", label: "Audit Log", roles: ["admin"] },
];
var settingsPageIds = new Set(["settingsSetupPage", "settingsUsersPage", "settingsKennelLocationsPage", "settingsHoursPage", "servicesPage", "settingsAlertsPage", "settingsAuditLogPage"]);
var operationWeekdays = [
  { key: "monday", label: "Monday", shortLabel: "Mon", dayIndex: 1 },
  { key: "tuesday", label: "Tuesday", shortLabel: "Tue", dayIndex: 2 },
  { key: "wednesday", label: "Wednesday", shortLabel: "Wed", dayIndex: 3 },
  { key: "thursday", label: "Thursday", shortLabel: "Thu", dayIndex: 4 },
  { key: "friday", label: "Friday", shortLabel: "Fri", dayIndex: 5 },
  { key: "saturday", label: "Saturday", shortLabel: "Sat", dayIndex: 6 },
  { key: "sunday", label: "Sunday", shortLabel: "Sun", dayIndex: 0 },
];
var defaultOperationOpenTime = "09:00";
var defaultOperationCloseTime = "21:00";

var alertTypeDefinitions = [
  { key: "customerBoardingRequestCreated", label: "New customer boarding request", group: "Customer" },
  { key: "customerBoardingRequestUpdated", label: "Customer boarding request update", group: "Customer" },
  { key: "boardingCustomerRequestApproved", label: "Customer request approved", group: "Customer" },
  { key: "boardingCustomerRequestDeclined", label: "Customer request declined", group: "Customer" },
  { key: "boardingCustomerRequestCancelled", label: "Customer request cancelled by staff", group: "Customer" },
  { key: "boardingCustomerRequestUpdatedByStaff", label: "Customer request updated by staff", group: "Customer" },
  { key: "customerApprovedStayCancelled", label: "Customer cancelled approved stay", group: "Customer" },
  { key: "customerDogFileUploaded", label: "Customer uploaded dog file", group: "Customer" },
  { key: "customerStayUpdateSent", label: "Customer stay update sent", group: "Customer" },
  { key: "dogShowInvoiceSent", label: "Dog show invoice sent", group: "Dog Shows" },
  { key: "careLogAdminAlertCreated", label: "Medical/behavior care alert", group: "Operations" },
  { key: "kennelRequestCreated", label: "New staff request", group: "Operations" },
  { key: "maintenanceCreated", label: "New maintenance item", group: "Operations" },
  { key: "urgentKennelRequestCreated", label: "Urgent kennel request", group: "Operations" },
  { key: "urgentMaintenanceCreated", label: "Urgent maintenance request", group: "Operations" },
  { key: "timeOffRequested", label: "Staff time off request", group: "Staff" },
  { key: "timeOffRevised", label: "Staff revised time off request", group: "Staff" },
  { key: "timeOffCancelled", label: "Staff cancelled time off request", group: "Staff" },
  { key: "timeOffReviewed", label: "Time off approval/denial", group: "Staff" },
  { key: "schedulePublished", label: "Schedule published", group: "Schedule" },
  { key: "scheduleChangedAfterPublish", label: "Schedule changed after publish", group: "Schedule" },
  { key: "dogShowClosingSoon", label: "Dog show entry closing soon", group: "Dog Shows" },
  { key: "urgentStaffAlertSent", label: "Urgent staff broadcast", group: "Manual" },
  { key: "urgentCustomerAlertSent", label: "Urgent customer broadcast", group: "Manual" },
];
var adminDefaultAlertTypes = new Set([
  "customerBoardingRequestCreated",
  "customerBoardingRequestUpdated",
  "customerApprovedStayCancelled",
  "customerDogFileUploaded",
  "careLogAdminAlertCreated",
  "kennelRequestCreated",
  "maintenanceCreated",
  "urgentKennelRequestCreated",
  "urgentMaintenanceCreated",
  "timeOffRequested",
  "timeOffRevised",
  "timeOffCancelled",
  "schedulePublished",
  "scheduleChangedAfterPublish",
  "dogShowClosingSoon",
  "urgentStaffAlertSent",
  "urgentCustomerAlertSent",
]);
var staffDefaultAlertTypes = new Set(["customerApprovedStayCancelled", "timeOffReviewed", "schedulePublished", "scheduleChangedAfterPublish", "urgentStaffAlertSent"]);

var boardingLifecycleStatuses = ["Pending", "Approved", "Checked In", "In Kennel", "Ready For Pickup", "Checked Out", "Cancelled"];
var activeBoardingStayStatuses = ["Checked In", "In Kennel", "Ready For Pickup"];
var boardingStatusTransitions = {
  Pending: ["Approved", "Cancelled"],
  Approved: ["Checked In", "Cancelled"],
  "Checked In": ["Approved", "In Kennel"],
  "In Kennel": ["Approved", "Checked In", "Ready For Pickup"],
  "Ready For Pickup": ["In Kennel", "Checked Out"],
  "Checked Out": [],
  Cancelled: [],
};

var defaultDailyTasks = {
  morning: [
    "Dogs let out safely",
    "Kennel cleaning completed after dogs were let out",
    "Food preparation started",
    "Training completed during 9 AM to 10 AM food prep window",
    "Treadmill exercise completed for selected dogs",
    "Morning feeding completed around 10 AM",
    "All dogs ate normally",
    "Dogs returned to kennel safely",
    "Electric scooter exercise completed for selected dogs",
    "Baths completed as needed",
    "Yard poop cleaned",
    "Holes filled",
    "Kennel areas reset before leaving",
    "Social media photo or video taken",
  ],
  pm: [
    "5 PM to 6 PM dogs let out safely",
    "PM social/play time completed",
    "PM training completed as needed",
    "PM treadmill exercise completed as needed",
    "PM scooter exercise completed as needed",
    "PM baths completed as needed",
    "PM yard poop cleaned",
    "PM kennels cleaned as needed",
    "Kennel organized/reset as needed",
    "PM holes filled as needed",
    "Second feeding completed for selected dogs",
    "Dog medication given as needed",
  ],
};

var defaultManagedTasks = {
  weekly: [
    "Monday thorough kennel clean completed",
    "Dog Mansion main AC filter cleaned",
    "Dog Shed mini-split AC filter cleaned",
    "Dog Shed window AC filter cleaned",
    "Self-filling water bowls cleaned",
    "Grooming table towels changed out",
    "Gates, latches, fencing, and yard safety checked",
    "Weekly bath plan reviewed",
    "Weekly exercise/training priorities reviewed",
  ],
  tuesday: ["Trash removed for Wednesday pickup"],
  monthly: [
    "Floors thoroughly cleaned",
    "Walls and panels cleaned",
    "Kennel surfaces cleaned",
    "AC/filter area checked after cleaning",
    "Dog Mansion attic AC filter replaced as needed",
    "AC drain line treated with bleach or vinegar, never mixed",
    "Drains and low areas checked",
    "Drying and ventilation completed",
    "Repair or safety issues noted",
  ],
};

var stateKeys = {
  ownedDog: "cth-ownedDog-records",
  boardingDog: "cth-boardingDog-records",
  request: "cth-request-records",
  maintenance: "cth-maintenance-records",
  timesheet: "cth-timesheet-records",
  service: "cth-service-records",
  dailyTask: "cth-dailyTask-records",
  dailyTaskCompletion: "cth-dailyTaskCompletion-records",
  careLog: "cth-careLog-records",
  scheduledCareTask: "cth-scheduledCareTask-records",
  showEvent: "cth-showEvent-records",
  showEntry: "cth-showEntry-records",
  showDayTask: "cth-showDayTask-records",
  showCareLog: "cth-showCareLog-records",
  showResult: "cth-showResult-records",
  showInvoice: "cth-showInvoice-records",
  financialTransaction: "cth-financialTransaction-records",
  customerDog: "cth-customerDog-records",
  dog: "cth-dog-records",
  userDogAccess: "cth-userDogAccess-records",
  boardingReservation: "cth-boardingReservation-records",
  reservationService: "cth-reservationService-records",
  dogVaccination: "cth-dogVaccination-records",
  dogInternalNote: "cth-dogInternalNote-records",
  dogActivityLog: "cth-dogActivityLog-records",
  reservationCustomerUpdate: "cth-reservationCustomerUpdate-records",
  dogClaimRequest: "cth-dogClaimRequest-records",
  legacyDogLink: "cth-legacyDogLink-records",
  boardingAgreement: "cth-boardingAgreement-records",
  settingsUser: "cth-settingsUser-records",
  appConfig: "cth-appConfig-records",
  emergencyPlan: "cth-emergencyPlan-records",
  cfoNote: "cth-cfoNote-records",
  calendarNote: "cth-calendarNote-records",
  kennelLocation: "cth-kennelLocation-records",
  kennelBuilding: "cth-kennelBuilding-records",
  operationHours: "cth-operationHours-records",
  operationDateOverride: "cth-operationDateOverride-records",
  auditLog: "cth-auditLog-records",
  staffSchedule: "cth-staffSchedule-records",
  timeOffRequest: "cth-timeOffRequest-records",
  kennelHoliday: "cth-kennelHoliday-records",
  scheduleTemplate: "cth-scheduleTemplate-records",
  schedulePublish: "cth-schedulePublish-records",
  notificationLog: "cth-notificationLog-records",
  notificationRead: "cth-notificationRead-records",
  notificationPreference: "cth-notificationPreference-records",
  taskConfig: "cth-daily-task-config",
  tableConfig: "cth-table-column-config",
  tableSort: "cth-table-sort-config",
  boardingRequestStatusFilter: "cth-boarding-request-status-filter",
  boardingRequestsDetailsOpen: "cth-boarding-requests-details-open",
  session: "cth-current-session",
  impersonation: "cth-impersonation-session",
  authThrottle: "cth-auth-throttle",
  lastPage: "cth-last-page-id",
};

var BOARDING_MAX_DOGS_PER_CRATE = 2;
var BOARDING_MAX_DOGS_PER_REQUEST = 4;
var TASK_COMPLETION_LOOKBACK_DAYS = 120;

var defaultServices = [
  { serviceName: "Companion Puppy Placement Template", category: "Puppy placement", basePrice: "", unit: "per puppy", depositAmount: "", defaultDuration: "", flags: ["Template", "Admin only"], pricingNotes: "Template only. Admin must enter a price and mark Active before this item can be used." },
  { serviceName: "Older Puppy Hold Deposit Template", category: "Deposit", basePrice: "", unit: "flat deposit", depositAmount: "", defaultDuration: "3-7 day hold", flags: ["Template", "Admin only"], pricingNotes: "Template only. Admin must enter a price and mark Active before this item can be used." },
  { serviceName: "Private Yard Rental Template", category: "Private yard rental", basePrice: "", unit: "per dog/hour", depositAmount: "", defaultDuration: "60 minutes", flags: ["Template", "Owner bookable later", "Vaccine proof required"], pricingNotes: "Template only. Admin must enter a price and mark Active before this item can be used." },
  { serviceName: "Husky De-shed Template", category: "Grooming", basePrice: "", unit: "per service", depositAmount: "", defaultDuration: "60-90 minutes", flags: ["Template"], pricingNotes: "Template only. Admin must enter a price and mark Active before this item can be used." },
  { serviceName: "Treadmill Exercise Template", category: "Exercise", basePrice: "", unit: "per session", depositAmount: "", defaultDuration: "30 minutes", flags: ["Template"], pricingNotes: "Template only. Admin must enter a price and mark Active before this item can be used." },
];

var defaultCfoNotes = [
  { title: "Older puppy pricing", note: "Current $2,500 pricing should show clear proof of value: training, health records, temperament, AKC status, and included support." },
  { title: "Deposit guardrail", note: "Review deposits above $500 or 20% of purchase price before using them publicly." },
  { title: "Private yard rental", note: "Start around $10-$12 per dog/hour; test premium $15-$20 blocks when shade, water, privacy, and photo-friendly features are ready." },
];

var defaultKennelLocations = [
  { building: "Mansion", name: "Mansion 1", active: "on" },
  { building: "Mansion", name: "Mansion 2", active: "on" },
  { building: "Mansion", name: "Mansion 3", active: "on" },
  { building: "Shed", name: "Shed 1", active: "on" },
  { building: "Shed", name: "Shed 2", active: "on" },
  { building: "Shed", name: "Shed 3", active: "on" },
];

var tableColumns = {
  ownedDog: [
    { key: "callName", label: "Call Name", value: (record) => record.callName || "" },
    { key: "sex", label: "Sex", value: (record) => record.sex || "" },
    { key: "careStatus", label: "Care Status", value: (record) => ownedDogCareSummary(record) },
    { key: "specialCare", label: "Medical / Care Alert", value: (record) => ownedDogCareAlertNotes(record) },
    { key: "dateOfBirth", label: "DOB", value: (record) => record.dateOfBirth || "" },
    { key: "rabiesDate", label: "Rabies", value: (record) => record.rabiesDate || "" },
    { key: "lastBath", label: "Last Bath", value: (record) => record.lastBath || "" },
    { key: "nextBath", label: "Next Bath", value: (record) => record.nextBath || "" },
    { key: "nextCare", label: "Next Care", value: (record) => ownedWorkspaceNextCare(record) },
    { key: "foodAmount", label: "Food", value: (record) => record.foodAmount || "" },
  ],
  boardingDog: [
    { key: "dogName", label: "Dog", value: (record) => record.dogName || "" },
    { key: "ownerName", label: "Owner", value: (record) => record.ownerName || "" },
    { key: "boardingStatus", label: "Status", value: (record) => boardingDisplayStatus(record) },
    { key: "breedDescription", label: "Breed", value: (record) => record.breedDescription || "" },
    { key: "ownerPhone", label: "Phone", value: (record) => record.ownerPhone || "" },
    { key: "emergencyPhone", label: "Emergency", value: (record) => [record.emergencyName, record.emergencyPhone].filter(Boolean).join(" ") },
    { key: "requiredUpdate", label: "Required Update", value: (record) => (record.flags || []).includes("Required update from owner") ? "Yes" : "No" },
  ],
  service: [
    { key: "serviceName", label: "Service", value: (record) => record.serviceName || "" },
    { key: "category", label: "Category", value: (record) => record.category || "" },
    { key: "basePrice", label: "Price", value: (record) => Number(record.basePrice || 0) },
    { key: "unit", label: "Unit", value: (record) => record.unit || "" },
    { key: "depositAmount", label: "Deposit", value: (record) => Number(record.depositAmount || 0) },
    { key: "taxRate", label: "Tax", value: (record) => Number(record.taxRate || 0) },
    { key: "flags", label: "Flags", value: (record) => normalizedServiceFlags(record.flags).join(", ") },
  ],
};

function uid(prefix) {
  return \`\${prefix}-\${Date.now()}-\${Math.random().toString(16).slice(2)}\`;
}

function localDateKey(value = new Date()) {
  const source = value instanceof Date ? value : new Date(String(value).includes("T") ? value : \`\${value}T12:00:00\`);
  if (Number.isNaN(source.getTime())) return "";
  const year = source.getFullYear();
  const month = String(source.getMonth() + 1).padStart(2, "0");
  const day = String(source.getDate()).padStart(2, "0");
  return \`\${year}-\${month}-\${day}\`;
}

function todayDate() {
  return localDateKey(new Date());
}

function setDefaultDateAndDay() {
  form.elements.date.value = todayDate();
  if ($("#dailyStaffNoteForm")) $("#dailyStaffNoteForm").elements.noteDate.value = todayDate();
  updateDayFromDate();
}

function updateDayFromDate() {
  const sourceDate = form.elements.date.value || todayDate();
  const dayName = new Date(\`\${sourceDate}T12:00:00\`).toLocaleDateString("en-US", { weekday: "long" });
  if ([...daySelect.options].some((option) => option.value === dayName)) {
    daySelect.value = dayName;
  }
}

function addMonths(dateString, monthsToAdd) {
  if (!dateString) return "";
  const date = new Date(\`\${dateString}T12:00:00\`);
  date.setMonth(date.getMonth() + monthsToAdd);
  return date.toISOString().slice(0, 10);
}

function addDays(dateString, daysToAdd) {
  if (!dateString) return "";
  const date = new Date(\`\${dateString}T12:00:00\`);
  date.setDate(date.getDate() + daysToAdd);
  return date.toISOString().slice(0, 10);
}

function dateOnly(value) {
  if (!value) return "";
  return localDateKey(value);
}

function formatDateOnly(value) {
  const cleanDate = dateOnly(value);
  if (!cleanDate) return "";
  const parsed = new Date(\`\${cleanDate}T12:00:00\`);
  if (Number.isNaN(parsed.getTime())) return cleanDate;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function dateOnlyTime(value) {
  const date = dateOnly(value);
  return date ? new Date(\`\${date}T12:00:00\`).getTime() : 0;
}

function daysBetweenDates(start, end) {
  const startTime = dateOnlyTime(start);
  const endTime = dateOnlyTime(end);
  if (!startTime || !endTime) return null;
  return Math.floor((endTime - startTime) / 86400000);
}

function latestLogDate(logs = []) {
  return logs
    .map((log) => dateOnly(log.date || log.completedAt || log.createdAt))
    .filter(Boolean)
    .sort()
    .pop() || "";
}

function arrayValue(value) {
  return Array.isArray(value) ? value : [];
}

function numberFrom(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

function nonNegativeNumberFrom(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : fallback;
}

function ownedDogHeatCycleEstimate(record = {}, referenceDate = todayDate()) {
  const dates = [record.lastHeat, ...arrayValue(record.heatHistory).map((entry) => entry?.date)];
  const starts = record.sex === "Female" ? [...new Set(dates.map((date) => String(date || "").slice(0, 10)).filter((date) => {
    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(date) || date > referenceDate || date.startsWith("0000")) return false;
    const parsed = new Date(date);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
  }))].sort() : [];
  const lastHeat = starts.at(-1) || "";
  const intervals = Math.max(0, starts.length - 1);
  const averageDays = intervals ? (Date.parse(lastHeat) - Date.parse(starts[0])) / 86400000 / intervals : null;
  const cycleLengthDays = averageDays === null ? "" : Math.round(averageDays);
  return { starts, lastHeat, intervals, averageDays, cycleLengthDays, nextHeat: cycleLengthDays ? addDays(lastHeat, cycleLengthDays) : "" };
}

function ownedHeatCycleAverageLabel(heat) {
  if (heat.averageDays === null) return "Needs two recorded heat starts";
  return Number(heat.averageDays.toFixed(1)) + " days across " + heat.intervals + (heat.intervals === 1 ? " interval" : " intervals");
}

function normalizeOwnedDogCare(record = {}) {
  const copy = {
    ...record,
    exerciseLogs: arrayValue(record.exerciseLogs),
    trainingLogs: arrayValue(record.trainingLogs),
    bathHistory: arrayValue(record.bathHistory),
    heatHistory: arrayValue(record.heatHistory),
    careNotesHistory: arrayValue(record.careNotesHistory),
    documents: arrayValue(record.documents),
  };
  copy.exerciseFrequencyDays = nonNegativeNumberFrom(copy.exerciseFrequencyDays, careDefaults.exerciseFrequencyDays);
  copy.trainingFrequencyDays = nonNegativeNumberFrom(copy.trainingFrequencyDays, careDefaults.trainingFrequencyDays);
  copy.bathIntervalDays = nonNegativeNumberFrom(copy.bathIntervalDays, careDefaults.bathIntervalDays);
  copy.rabiesDate = dateOnly(copy.rabiesDate);
  copy.dhppDate = dateOnly(copy.dhppDate);
  copy.bordetellaDate = dateOnly(copy.bordetellaDate);
  copy.heartwormDate = dateOnly(copy.heartwormDate);
  copy.leptospirosisDate = dateOnly(copy.leptospirosisDate);
  copy.nextRabiesDate = dateOnly(copy.nextRabiesDate);
  copy.nextDhppDate = dateOnly(copy.nextDhppDate);
  copy.nextBordetellaDate = dateOnly(copy.nextBordetellaDate);
  copy.nextHeartwormDate = dateOnly(copy.nextHeartwormDate);
  copy.nextLeptospirosisDate = dateOnly(copy.nextLeptospirosisDate);
  copy.lastExerciseDate = dateOnly(copy.lastExerciseDate) || latestLogDate(copy.exerciseLogs);
  copy.lastTrainingDate = dateOnly(copy.lastTrainingDate) || latestLogDate(copy.trainingLogs);
  copy.lastBath = dateOnly(copy.lastBath) || latestLogDate(copy.bathHistory);
  copy.nextBath = dateOnly(copy.nextBath) || nextBathFromFrequency(copy.lastBath, copy.bathIntervalDays);
  const heat = ownedDogHeatCycleEstimate(copy);
  copy.lastHeat = heat.lastHeat;
  copy.heatCycleLengthDays = heat.cycleLengthDays;
  copy.nextHeat = heat.nextHeat;
  return copy;
}

// Extracted to js/daily.js: careDueFromDate


// Extracted to js/daily.js: ownedDogExerciseDue


// Extracted to js/daily.js: ownedDogTrainingDue


// Extracted to js/daily.js: ownedDogBathDue


function nextBathFromFrequency(lastBath = "", intervalDays = 0) {
  return lastBath && Number(intervalDays || 0) > 0 ? addDays(lastBath, intervalDays) : "";
}

// Extracted to js/daily.js: ownedDogHeatStatus


// Extracted to js/daily.js: ownedDogDisplayName


// Extracted to js/daily.js: ownedDogCareSummary


// Extracted to js/daily.js: ownedDogHasCareNote


// Extracted to js/daily.js: ownedDogMatchesCareFilter


// Extracted to js/boarding.js: statusChipHtml


// Extracted to js/settings.js: normalizedServiceFlags


// Extracted to js/settings.js: serviceHasFlag


// Extracted to js/notifications.js: normalizeEmail


// Extracted to js/notifications.js: uniqueEmails


// Extracted to js/settings.js: serviceFlagChipsHtml


// Extracted to js/settings.js: serviceChipsHtml


function isMemberUser(user = currentUser) {
  if (!user) return false;
  const profile = savedUserFor(user) || {};
  return profile.isMember === true || profile.isMember === "on" || profile.isMember === "true" || profile.member === true
    || user.isMember === true || user.isMember === "on" || user.isMember === "true" || user.member === true;
}

var dogSexSpayNeuterOptions = ["Male Intact", "Male Neutered", "Male Unknown", "Female Intact", "Female Spayed", "Female Unknown"];

function canonicalDogSpayNeuterStatus(value = "") {
  const clean = String(value || "").trim();
  if (!clean) return "";
  const exact = dogSexSpayNeuterOptions.find((option) => option.toLowerCase() === clean.toLowerCase());
  if (exact) return exact;
  const normalized = clean.toLowerCase().replace(/[^a-z]+/g, " ").trim();
  if (normalized.includes("female") && normalized.includes("spay")) return "Female Spayed";
  if (normalized.includes("female") && normalized.includes("intact")) return "Female Intact";
  if (normalized.includes("female") && normalized.includes("unknown")) return "Female Unknown";
  if (normalized.includes("male") && normalized.includes("neuter")) return "Male Neutered";
  if (normalized.includes("male") && normalized.includes("intact")) return "Male Intact";
  if (normalized.includes("male") && normalized.includes("unknown")) return "Male Unknown";
  if (normalized === "spayed") return "Female Spayed";
  if (normalized === "neutered") return "Male Neutered";
  return clean;
}

function combinedDogSpayNeuterStatus(recordOrSex = {}, statusValue = "") {
  const record = recordOrSex && typeof recordOrSex === "object" ? recordOrSex : {};
  const sex = String(record.sex || (typeof recordOrSex === "string" ? recordOrSex : "") || "").trim();
  const rawStatus = statusValue || record.spayNeuterStatus || "";
  const canonical = canonicalDogSpayNeuterStatus(rawStatus);
  if (dogSexSpayNeuterOptions.includes(canonical)) return canonical;
  const sexKey = sex.toLowerCase();
  const statusKey = String(rawStatus || canonical || "").toLowerCase();
  if (sexKey.includes("female")) {
    if (statusKey.includes("spay")) return "Female Spayed";
    if (statusKey.includes("intact")) return "Female Intact";
    return "Female Unknown";
  }
  if (sexKey.includes("male")) {
    if (statusKey.includes("neuter")) return "Male Neutered";
    if (statusKey.includes("intact")) return "Male Intact";
    return "Male Unknown";
  }
  return "";
}

function sexFromCombinedDogSpayNeuterStatus(status = "") {
  const combined = combinedDogSpayNeuterStatus({ spayNeuterStatus: status });
  if (combined.startsWith("Female")) return "Female";
  if (combined.startsWith("Male")) return "Male";
  return "";
}

function dogPhotoSexClass(record = {}) {
  const sex = String(record.sex || sexFromCombinedDogSpayNeuterStatus(record.spayNeuterStatus || "") || "").trim().toLowerCase();
  if (sex.includes("female")) return "dog-photo-sex-female";
  if (sex.includes("male")) return "dog-photo-sex-male";
  return "";
}

function syncDogPhotoSexClass(element, record = {}) {
  if (!element) return;
  element.classList.remove("dog-photo-sex-female", "dog-photo-sex-male");
  const className = dogPhotoSexClass(record);
  if (className) element.classList.add(className);
}

// Extracted to js/boarding.js: dogTypeBadgeHtml


// === MODULE: BOARDING ===
// Extracted to js/boarding.js: normalizeBoardingStatus


// Extracted to js/boarding.js: statusClassForBoardingStatus


// Extracted to js/boarding.js: boardingStatusChipHtml


// Extracted to js/customer.js: customerRequestStatusLabel


// Extracted to js/customer.js: customerRequestStatusChipHtml


// Extracted to js/customer.js: customerRequestStayStatusChipHtml


// Extracted to js/boarding.js: boardingStayStatusChipHtml


// Extracted to js/boarding.js: boardingStayRequestCodeChipHtml


// Extracted to js/customer.js: customerStayIdChipHtml


// Extracted to js/boarding.js: boardingStayDataAttrs


// Extracted to js/boarding.js: boardingStayStatusButtonHtml


// Extracted to js/boarding.js: boardingRecordStatusButtonHtml


// Extracted to js/boarding.js: boardingKennelLocationLabel


// Extracted to js/boarding.js: transitionLabel


// Extracted to js/boarding.js: stayTransitionLabel


// Extracted to js/boarding.js: canTransitionBoardingStatus


// Extracted to js/boarding.js: boardingTransitionActions


// Extracted to js/boarding.js: boardingStayTransitionActions


function isFutureDateTime(value, date = new Date()) {
  const target = new Date(value);
  return !Number.isNaN(target.getTime()) && target > date;
}

// Extracted to js/boarding.js: boardingStatusTargetStay


function mergeStayRequestLabels(existing = [], additions = []) {
  return [...new Set([...(existing || []), ...(additions || [])].filter(Boolean))];
}

// Extracted to js/boarding.js: boardingStatusScopedStays


// Extracted to js/boarding.js: boardingSummaryStatusFromStays


// Extracted to js/boarding.js: boardingTransitionIsEarly


// Extracted to js/boarding.js: withBoardingStatusTransition


// Extracted to js/boarding.js: approveBoardingRecord


function stayHasActualDropoffEvidence(stay = {}) {
  return Boolean(stay.actualDropoffAt || stay.actualCheckInAt || stay.checkedInAt || stay.checkIn?.actualDropoffAt || stay.checkIn?.actualCheckInAt || stay.checkIn?.verifiedAt);
}

function stayHasActualPickupEvidence(stay = {}) {
  return Boolean(stay.actualPickupAt || stay.checkedOutAt || stay.checkout?.verifiedAt);
}

function chronologicalBoardingStayStatus(record = {}, stay = {}, status = "") {
  if (["Checked In", "In Kennel", "Ready For Pickup"].includes(status) && isFutureDateTime(stay.dropoffTime) && !stayHasActualDropoffEvidence(stay)) {
    return "Approved";
  }
  if (status === "Checked Out" && isFutureDateTime(stay.pickupTime) && !stayHasActualPickupEvidence(stay)) {
    return stayHasActualDropoffEvidence(stay) ? "Ready For Pickup" : "Approved";
  }
  return status;
}

function inferredBoardingStayStatus(record = {}, stay = {}) {
  if (stay.cancelledAt) return "Cancelled";
  if (stayHasActualPickupEvidence(stay)) return "Checked Out";
  if (stay.readyForPickupAt) return "Ready For Pickup";
  if (stay.kennelLocationId || stay.kennelLocationName || stay.kennelBuilding || stay.kennelAssignedAt) return "In Kennel";
  if (stayHasActualDropoffEvidence(stay)) return "Checked In";
  if (stay.approvedAt) return "Approved";
  const stays = record.stays || [];
  const recordStatus = explicitBoardingStatus(record.boardingStatus || record.status);
  if (stays.length <= 1 && recordStatus) return recordStatus;
  if (record.customerRequest || stay.source === "customer-request" || stay.source === "customer") return "Pending";
  if (record.entrySource === "staff-admin" || !record.entrySource) return "Approved";
  return recordStatus || "Approved";
}

// Extracted to js/boarding.js: boardingStayDisplayStatus


// Extracted to js/boarding.js: boardingPrimaryStay


// Extracted to js/boarding.js: boardingDisplayStatus


// Extracted to js/boarding.js: boardingDogWithStayStatus


function formatDateTime(value) {
  if (!value) return "";
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function isServiceRequestStay(record = {}, stay = {}) {
  return String(stay.stayType || record.stayType || "").trim() === "Service Request";
}

function stayScheduleRangeLabel(record = {}, stay = {}) {
  const dropoff = formatDateTime(stay.dropoffTime || record.dropoffTime);
  const pickup = formatDateTime(stay.pickupTime || record.pickupTime);
  if (isServiceRequestStay(record, stay)) {
    return dropoff ? "Requested time: " + dropoff : "Requested time not scheduled";
  }
  if (dropoff && pickup) return dropoff + " to " + pickup;
  return dropoff || pickup || "No stay time saved";
}

function dateTimeLocalValue(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (number) => String(number).padStart(2, "0");
  return \`\${date.getFullYear()}-\${pad(date.getMonth() + 1)}-\${pad(date.getDate())}T\${pad(date.getHours())}:\${pad(date.getMinutes())}\`;
}

function localDateFromStoredDateTime(value) {
  return dateTimeLocalValue(value).slice(0, 10);
}

function localDateTimeToIso(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString();
}

function localDateFromDateTimeInput(value) {
  return value ? value.slice(0, 10) : todayDate();
}

function hoursBetween(start, end) {
  if (!start || !end) return 0;
  return Math.max(0, (new Date(end) - new Date(start)) / 36e5);
}

function cloneCachedRecord(record) {
  return record && typeof record === "object" ? { ...record } : record;
}

function isQuotaExceededError(error) {
  const name = String(error?.name || "").toLowerCase();
  const message = String(error?.message || "").toLowerCase();
  return (
    error?.code === 22 ||
    error?.code === 1014 ||
    name.includes("quota") ||
    name.includes("ns_error_dom_quota_reached") ||
    message.includes("quota") ||
    message.includes("exceeded")
  );
}

function clearOptionalLocalStorageCaches() {
  try {
    [
      PROFILE_PHOTO_CACHE_META_KEY,
      SIGNED_MEDIA_URL_STORAGE_KEY,
      stateKeys.tableConfig,
      stateKeys.tableSort,
      stateKeys.boardingRequestStatusFilter,
      stateKeys.boardingRequestsDetailsOpen,
      "cth-task-scheduler-color",
      "cth-task-scheduler-view",
    ].filter(Boolean).forEach((key) => localStorage.removeItem(key));

    for (let index = localStorage.length - 1; index >= 0; index -= 1) {
      const key = localStorage.key(index);
      if (!key) continue;
      if (
        key.startsWith("cth-signed-media-") ||
        key.startsWith("cth-profile-photo-cache") ||
        key.startsWith("cth-table-") ||
        key.startsWith("cth-task-scheduler-")
      ) {
        localStorage.removeItem(key);
      }
    }
  } catch (cleanupError) {
    console.warn("Could not clear optional local browser caches.", cleanupError);
  }

  signedMediaUrlCache.clear();
  profilePhotoFailureCache.clear();
  profilePhotoBlobUrlCache.forEach((entry) => {
    if (entry?.url) URL.revokeObjectURL(entry.url);
  });
  profilePhotoBlobUrlCache.clear();

  try {
    if (profilePhotoCacheSupported()) {
      caches.delete(PROFILE_PHOTO_CACHE_NAME).catch((error) => {
        console.warn("Could not clear browser profile photo cache.", error);
      });
    }
  } catch (cacheError) {
    console.warn("Could not inspect browser profile photo cache.", cacheError);
  }
}

function safeLocalStorageSetItem(key, raw, options = {}) {
  if (!key) return false;
  try {
    localStorage.setItem(key, raw);
    return true;
  } catch (error) {
    if (isQuotaExceededError(error) && !localStorageQuotaCleanupAttempted) {
      localStorageQuotaCleanupAttempted = true;
      clearOptionalLocalStorageCaches();
      try {
        localStorage.setItem(key, raw);
        return true;
      } catch (retryError) {
        if (options.quiet !== true) {
          console.warn("Local browser storage is full after cache cleanup.", retryError);
        }
        return false;
      }
    }
    if (options.quiet !== true) {
      console.warn("Local browser storage write failed.", error);
    }
    return false;
  }
}

function normalizeIsoTimestamp(value = "") {
  const time = Date.parse(value || "");
  return Number.isFinite(time) ? new Date(time).toISOString() : "";
}

function readSyncMetaStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SYNC_META_STORAGE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
}

function writeSyncMetaStore(store = {}) {
  const cleanStore = store && typeof store === "object" ? store : {};
  cleanStore.version = 1;
  cleanStore.updatedAt = new Date().toISOString();
  safeLocalStorageSetItem(SYNC_META_STORAGE_KEY, JSON.stringify(cleanStore), { quiet: true });
}

function normalizedSyncIdentity(value = "") {
  if (typeof normalizeEmail === "function") return normalizeEmail(value);
  return String(value || "").trim().toLowerCase();
}

function syncMetaScopeKey() {
  let identity = "";
  try {
    identity = typeof currentDbUserId === "function" ? currentDbUserId() : "";
  } catch (error) {
    identity = "";
  }
  if (!identity && typeof accountSessionKey === "function") identity = accountSessionKey(currentUser || {});
  if (!identity) identity = normalizedSyncIdentity(currentUser?.email || helperEmail?.value || "anonymous");
  const provider = currentUser?.authProvider || "local";
  const role = typeof currentRole === "function" ? currentRole() || "public" : currentUser?.role || "public";
  return [provider, identity || "anonymous", role].join(":");
}

function readSyncMetaForCurrentScope() {
  const store = readSyncMetaStore();
  const scope = syncMetaScopeKey();
  const scoped = store.scopes?.[scope];
  return scoped && typeof scoped === "object" ? { ...scoped } : {};
}

function writeSyncMetaForCurrentScope(scopedMeta = {}) {
  const store = readSyncMetaStore();
  const scope = syncMetaScopeKey();
  store.scopes = store.scopes && typeof store.scopes === "object" ? store.scopes : {};
  store.scopes[scope] = scopedMeta && typeof scopedMeta === "object" ? scopedMeta : {};
  writeSyncMetaStore(store);
}

function clearSyncMetaForCurrentScope() {
  const store = readSyncMetaStore();
  const scope = syncMetaScopeKey();
  if (!store.scopes?.[scope]) return;
  delete store.scopes[scope];
  writeSyncMetaStore(store);
}

function syncMetaForType(type = "") {
  const scopedMeta = readSyncMetaForCurrentScope();
  const meta = scopedMeta[type];
  return meta && typeof meta === "object" ? meta : {};
}

function deltaSinceUpdatedAtForType(type = "", options = {}) {
  if (options.fullRefresh === true || options.delta === false) return "";
  // Production record collections are intentionally memory-only. A delta is
  // safe only after this tab has completed a full load for the record type.
  if (!remoteTypesFullyLoadedInMemory.has(type)) return "";
  const lastRemoteUpdatedAt = normalizeIsoTimestamp(syncMetaForType(type).lastRemoteUpdatedAt || "");
  if (!lastRemoteUpdatedAt) return "";
  return new Date(Math.max(0, Date.parse(lastRemoteUpdatedAt) - SYNC_DELTA_OVERLAP_MS)).toISOString();
}

function newestUpdatedAtFromRows(rows = [], fallback = "") {
  let newestTime = Date.parse(fallback || "");
  arrayValue(rows).forEach((row) => {
    const time = Date.parse(row?.updated_at || row?.updatedAt || "");
    if (Number.isFinite(time) && (!Number.isFinite(newestTime) || time > newestTime)) newestTime = time;
  });
  return Number.isFinite(newestTime) ? new Date(newestTime).toISOString() : "";
}

function updateSyncMetaForLoad(types = [], rows = [], failedTypes = new Set(), options = {}) {
  const scopedMeta = readSyncMetaForCurrentScope();
  const now = new Date().toISOString();
  const rowsByType = {};
  arrayValue(rows).forEach((row) => {
    if (!row?.type) return;
    if (!rowsByType[row.type]) rowsByType[row.type] = [];
    rowsByType[row.type].push(row);
  });
  uniqueRemoteRecordTypes(types).forEach((type) => {
    const previous = scopedMeta[type] && typeof scopedMeta[type] === "object" ? scopedMeta[type] : {};
    if (failedTypes.has(type)) {
      scopedMeta[type] = {
        ...previous,
        lastAttemptAt: now,
        status: "failed",
      };
      return;
    }
    const fetchMode = lastRemoteRecordFetchModesByType.get(type) || (options.delta === false ? "full" : "delta");
    const next = {
      ...previous,
      lastAttemptAt: now,
      lastSuccessfulSyncAt: now,
      lastRemoteUpdatedAt: newestUpdatedAtFromRows(rowsByType[type] || [], previous.lastRemoteUpdatedAt || ""),
      lastFetchMode: fetchMode,
      status: "ok",
    };
    if (fetchMode === "full") next.lastFullSyncAt = now;
    scopedMeta[type] = next;
  });
  writeSyncMetaForCurrentScope(scopedMeta);
}

function syncFreshnessText(timestamp = 0) {
  const time = typeof timestamp === "number" ? timestamp : Date.parse(timestamp || "");
  if (!Number.isFinite(time) || time <= 0) return "Sync pending";
  const elapsedSeconds = Math.max(0, Math.round((Date.now() - time) / 1000));
  if (elapsedSeconds < 15) return "Updated just now";
  if (elapsedSeconds < 60) return "Updated " + elapsedSeconds + " sec ago";
  const elapsedMinutes = Math.round(elapsedSeconds / 60);
  if (elapsedMinutes < 60) return "Updated " + elapsedMinutes + " min ago";
  return "Updated " + formatDateTime(new Date(time).toISOString());
}

function stopSyncFreshnessLabelRefresh() {
  if (!syncFreshnessTimer) return;
  window.clearTimeout(syncFreshnessTimer);
  syncFreshnessTimer = null;
}

function scheduleSyncFreshnessLabelRefresh() {
  stopSyncFreshnessLabelRefresh();
  if (!lastSuccessfulRemoteLoadFinishedAt) return;
  syncFreshnessTimer = window.setTimeout(() => {
    syncFreshnessTimer = null;
    if (!remoteLoadInProgress && helperIsLoggedIn()) {
      modeLabel.textContent = syncFreshnessText(lastSuccessfulRemoteLoadFinishedAt);
      scheduleSyncFreshnessLabelRefresh();
    }
  }, SYNC_FRESH_LABEL_REFRESH_MS);
}

function setSyncBadgeState(status = "", options = {}) {
  if (!modeLabel) return;
  if (status === "refreshing") {
    stopSyncFreshnessLabelRefresh();
    modeLabel.textContent = "Refreshing...";
    return;
  }
  if (status === "synced") {
    const finishedAt = options.finishedAt || lastSuccessfulRemoteLoadFinishedAt || Date.now();
    modeLabel.textContent = syncFreshnessText(finishedAt);
    scheduleSyncFreshnessLabelRefresh();
    return;
  }
  stopSyncFreshnessLabelRefresh();
  if (status === "partial") modeLabel.textContent = "Partial sync";
  else if (status === "failed") modeLabel.textContent = "Load failed";
  else if (status === "live") modeLabel.textContent = lastSuccessfulRemoteLoadFinishedAt ? syncFreshnessText(lastSuccessfulRemoteLoadFinishedAt) : "Live sync active";
}

function readRecords(type) {
  const mark = efficiencyPerfStart(\`readRecords:\${type}\`, { minMs: 4 });
  const key = stateKeys[type];
  const cached = recordCache[type];
  try {
    if (!key) return [];
    if (cached?.memoryOnly && Array.isArray(cached.records)) return cached.records.map(cloneCachedRecord);
    let raw = "[]";
    try {
      raw = localStorage.getItem(key) || "[]";
    } catch (error) {
      if (cached?.records) return cached.records.map(cloneCachedRecord);
      console.warn("Local browser storage read failed.", error);
      return [];
    }
    if (cached?.raw === raw) return cached.records.map(cloneCachedRecord);
    let parsed = [];
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      parsed = [];
    }
    const records = Array.isArray(parsed) ? parsed : [];
    recordCache[type] = { raw, records };
    return records.map(cloneCachedRecord);
  } finally {
    efficiencyPerfEnd(mark);
  }
}

function compactMediaItemsForStorage(items = [], maxInlineMediaLength = 1800000) {
  return items.map((item) => {
    const clean = { ...item };
    if (clean.url || clean.storagePath) delete clean.dataUrl;
    if (clean.dataUrl && clean.dataUrl.length > maxInlineMediaLength) {
      clean.dataUrl = "";
      clean.note = clean.note || "Large media file was logged by filename only.";
    }
    return clean;
  });
}

function compactNotificationSnapshotForStorage(snapshot = {}) {
  const compact = { ...snapshot };
  delete compact.profilePhotoData;
  delete compact.profilePhoto;
  delete compact.mediaItems;
  delete compact.documents;
  delete compact.vaccinationRecords;
  delete compact.requestMedia;
  delete compact.maintenanceMedia;
  delete compact.careLogs;
  delete compact.statusHistory;
  delete compact.flags;
  if (Array.isArray(compact.notificationFileItems)) {
    compact.notificationFileItems = compactMediaItemsForStorage(compact.notificationFileItems.slice(0, 10), 300000);
  }
  if (Array.isArray(compact.customerUpdates)) {
    compact.customerUpdates = compact.customerUpdates.slice(0, 3).map((update) => {
      const clean = { ...update };
      delete clean.mediaItems;
      return clean;
    });
  }
  if (compact.latestCustomerUpdate?.mediaItems) {
    compact.latestCustomerUpdate = { ...compact.latestCustomerUpdate };
    delete compact.latestCustomerUpdate.mediaItems;
  }
  if (Array.isArray(compact.stays)) {
    compact.stays = compact.stays.slice(0, 5).map((stay) => ({
      id: stay.id || "",
      requestCode: stay.requestCode || "",
      status: stay.status || "",
      dropoffTime: stay.dropoffTime || "",
      pickupTime: stay.pickupTime || "",
      kennelLocationName: stay.kennelLocationName || "",
      kennelBuilding: stay.kennelBuilding || "",
    }));
  }
  return compact;
}

function compactNotificationRecordForStorage(record = {}) {
  const clean = { ...record };
  if (clean.sourceSnapshot && typeof clean.sourceSnapshot === "object") {
    clean.sourceSnapshot = compactNotificationSnapshotForStorage(clean.sourceSnapshot);
  }
  return clean;
}

function compactRecordsForStorage(records, type = "") {
  const maxInlineMediaLength = 1800000;
  return records.map((record) => {
    const copy = type === "notificationLog" ? compactNotificationRecordForStorage(record) : { ...record };
    delete copy.profilePhotoData;
    delete copy.profilePhoto;
    if (Array.isArray(copy.mediaItems)) copy.mediaItems = compactMediaItemsForStorage(copy.mediaItems, maxInlineMediaLength);
    if (Array.isArray(copy.documents)) copy.documents = compactMediaItemsForStorage(copy.documents, maxInlineMediaLength);
    if (Array.isArray(copy.vaccinationRecords)) copy.vaccinationRecords = compactMediaItemsForStorage(copy.vaccinationRecords, maxInlineMediaLength);
    if (Array.isArray(copy.customerUpdates)) {
      copy.customerUpdates = copy.customerUpdates.map((update) => ({
        ...update,
        mediaItems: Array.isArray(update.mediaItems) ? compactMediaItemsForStorage(update.mediaItems, maxInlineMediaLength) : update.mediaItems,
      }));
    }
    return copy;
  });
}

function invalidateBoardingDogConsolidationCache() {
  boardingDogConsolidationCache = { signature: "", result: [] };
}

function recordRevisionSignatureFor(types = []) {
  return types.map((type) => \`\${type}:\${recordRevision[type] || 0}\`).join("|");
}

function cloneConsolidatedBoardingDog(record = {}) {
  return {
    ...record,
    sourceRecordIds: arrayValue(record.sourceRecordIds).slice(),
    duplicateProfileIds: arrayValue(record.duplicateProfileIds).slice(),
    stays: arrayValue(record.stays).map((stay) => ({ ...stay })),
    statusHistory: arrayValue(record.statusHistory).map((item) => ({ ...item })),
    documents: arrayValue(record.documents).map((item) => ({ ...item })),
    vaccinationRecords: arrayValue(record.vaccinationRecords).map((item) => ({ ...item })),
    customerUpdates: arrayValue(record.customerUpdates).map((item) => ({ ...item })),
    requestedServices: arrayValue(record.requestedServices).map((item) => ({ ...item })),
    flags: arrayValue(record.flags).slice(),
  };
}

function writeRecords(type, records) {
  const mark = efficiencyPerfStart(\`writeRecords:\${type}\`, { minMs: 8 });
  const compactedRecords = compactRecordsForStorage(records, type);
  try {
    try {
      const productionMemoryOnly = Boolean(supabaseClient && !localTestMode);
      const raw = productionMemoryOnly ? "" : JSON.stringify(compactedRecords);
      let storageSaved = false;
      if (productionMemoryOnly) {
        // Supabase is the durable source of truth. Persisting complete record
        // collections duplicated the database in localStorage and eventually
        // exhausted the browser's small origin quota.
        try {
          localStorage.removeItem(stateKeys[type]);
        } catch (error) {
          console.warn("Could not remove a legacy local record cache.", error);
        }
      } else {
        storageSaved = safeLocalStorageSetItem(stateKeys[type], raw, { quiet: true });
        if (!storageSaved && !memoryOnlyRecordCacheWarnings.has(type)) {
          memoryOnlyRecordCacheWarnings.add(type);
          console.warn(
            "Record cache for " + type + " is using memory only because this device's browser storage is full.",
          );
        }
      }
      recordCache[type] = {
        raw,
        records: compactedRecords.map(cloneCachedRecord),
        memoryOnly: productionMemoryOnly || !storageSaved,
      };
      recordRevision[type] = (recordRevision[type] || 0) + 1;
      if (type === "boardingDog" || type === "customerDog") invalidateBoardingDogConsolidationCache();
      return compactedRecords;
    } catch (error) {
      console.warn("This record could not be cached locally.", error);
      if (isQuotaExceededError(error)) return compactedRecords;
      throw error;
    }
  } finally {
    efficiencyPerfEnd(mark);
  }
}

// Extracted to js/daily.js: taskTemplateId


function defaultTaskList(shift, tasks = []) {
  return tasks.map((text, index) => ({ id: taskTemplateId(shift, text, index), text }));
}

function normalizeTaskList(tasks = [], fallback = []) {
  const source = Array.isArray(tasks) ? tasks : fallback;
  return source
    .map((task, index) => {
      if (typeof task === "string") return { id: taskTemplateId("task", task, index), text: task };
      return { id: task.id || taskTemplateId("task", task.text, index), text: task.text || "" };
    })
    .filter((task) => task.text);
}

function normalizeTaskTabId(label = "") {
  return \`custom-\${String(label || "task-tab").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 42) || "task-tab"}-\${Date.now().toString(36)}\`;
}

function normalizeCustomTaskTabs(tabs = []) {
  if (!Array.isArray(tabs)) return [];
  return tabs
    .map((tab) => ({
      id: String(tab.id || normalizeTaskTabId(tab.label || "Custom")).replace(/[^a-zA-Z0-9_-]/g, "-"),
      label: String(tab.label || "Custom").trim(),
      description: String(tab.description || "").trim(),
      system: false,
    }))
    .filter((tab) => tab.id && tab.label && !defaultTaskTabMeta.some((item) => item.id === tab.id));
}

function normalizeRemovedTaskTabs(tabs = []) {
  if (!Array.isArray(tabs)) return [];
  const removableIds = new Set(defaultTaskTabMeta.map((tab) => tab.id));
  return [...new Set(tabs.map((tab) => String(tab || "").trim()).filter((tab) => removableIds.has(tab)))];
}

function normalizeTaskTabOrder(order = [], tabs = []) {
  if (!Array.isArray(order)) return [];
  const validIds = new Set(tabs.map((tab) => tab.id));
  return [...new Set(order.map((tabId) => String(tabId || "").trim()).filter((tabId) => validIds.has(tabId)))];
}

function normalizeTaskConfig(saved = null) {
  const hasGroup = (group) => saved && Object.prototype.hasOwnProperty.call(saved, group);
  const customTabs = normalizeCustomTaskTabs(saved?._tabs);
  const removedTabs = normalizeRemovedTaskTabs(saved?._removedTabs);
  const availableTabs = [...defaultTaskTabMeta.filter((tab) => !removedTabs.includes(tab.id)), ...customTabs];
  const config = {
    _tabs: customTabs,
    _tabSettings: saved?._tabSettings && typeof saved._tabSettings === "object" ? saved._tabSettings : {},
    _removedTabs: removedTabs,
    _tabOrder: normalizeTaskTabOrder(saved?._tabOrder, availableTabs),
    morning: normalizeTaskList(saved?.morning, hasGroup("morning") ? [] : defaultTaskList("morning", defaultDailyTasks.morning)),
    pm: normalizeTaskList(saved?.pm, hasGroup("pm") ? [] : defaultTaskList("pm", defaultDailyTasks.pm)),
    weekly: normalizeTaskList(saved?.weekly, hasGroup("weekly") ? [] : defaultTaskList("weekly", defaultManagedTasks.weekly)),
    tuesday: normalizeTaskList(saved?.tuesday, hasGroup("tuesday") ? [] : defaultTaskList("tuesday", defaultManagedTasks.tuesday)),
    monthly: normalizeTaskList(saved?.monthly, hasGroup("monthly") ? [] : defaultTaskList("monthly", defaultManagedTasks.monthly)),
  };
  customTabs.forEach((tab) => {
    config[tab.id] = normalizeTaskList(saved?.[tab.id], hasGroup(tab.id) ? [] : []);
  });
  return config;
}

function readTaskConfig() {
  return normalizeTaskConfig(JSON.parse(localStorage.getItem(stateKeys.taskConfig) || "null"));
}

// Extracted to js/daily.js: taskTemplatePayload


async function saveTaskTemplateConfig(config = readTaskConfig()) {
  if (localTestMode || !supabaseClient || currentRole() !== "admin") return null;
  return sendPayload(taskTemplatePayload(config));
}

// Extracted to js/timesheet.js: scheduleTaskTemplateSync


function writeTaskConfig(config, options = {}) {
  const normalized = normalizeTaskConfig(config);
  localStorage.setItem(stateKeys.taskConfig, JSON.stringify(normalized));
  if (options.syncRemote !== false) scheduleTaskTemplateSync(normalized);
}

async function persistTaskConfig(config, options = {}) {
  const normalized = normalizeTaskConfig(config);
  writeTaskConfig(normalized, { syncRemote: false });
  if (options.syncRemote !== false) await saveTaskTemplateConfig(normalized);
  return normalized;
}

function ensureTaskConfig() {
  writeTaskConfig(readTaskConfig(), { syncRemote: false });
}

// Extracted to js/daily.js: taskTemplateRecordFromRows


function applyRemoteTaskTemplate(rows = []) {
  const template = taskTemplateRecordFromRows(rows);
  if (!template) return false;
  applyingRemoteTaskConfig = true;
  writeTaskConfig(normalizeTaskConfig(template.config || template), { syncRemote: false });
  applyingRemoteTaskConfig = false;
  return true;
}

// Extracted to js/settings.js: readTableConfig


// Extracted to js/settings.js: writeTableConfig


// Extracted to js/settings.js: saveCurrentUserTablePreferences


// Extracted to js/settings.js: readTableSort


// Extracted to js/settings.js: writeTableSort


// Extracted to js/settings.js: activeColumns


// Extracted to js/settings.js: renderColumnManager


// Extracted to js/settings.js: setTableSettingsPopoverOpen


// Extracted to js/settings.js: updateTableColumnConfig


// Extracted to js/settings.js: reorderTableColumn


// Extracted to js/settings.js: handleTableHeaderDragStart


// Extracted to js/settings.js: handleTableHeaderDragOver


// Extracted to js/settings.js: handleTableHeaderDrop


// Extracted to js/settings.js: handleTableHeaderDragEnd


// Extracted to js/settings.js: setTableSort


// Extracted to js/settings.js: sortRecordsForTable


// Extracted to js/settings.js: tableHeaderHtml


// === MODULE: AUTH ===
// Extracted to js/auth.js: supabaseReady


function initSupabaseClient() {
  if (!supabaseReady()) {
    modeLabel.textContent = "Setup needed";
    return;
  }
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  });
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      openPasswordRecoveryForm(session?.user?.email || "", { focusPassword: true });
      showDetailDialog("Set New Password", "<p>Enter and confirm a new password to finish password recovery.</p>");
      return;
    }
    if (event === "SIGNED_IN" && session?.user) {
      if (Date.now() < suppressAuthSyncUntil) return;
      if (authSessionSyncPromise) return;
      const incomingEmail = normalizeEmail(session.user.email || "");
      const currentEmail = normalizeEmail(currentUser?.email || "");
      if (incomingEmail && currentEmail === incomingEmail && helperIsLoggedIn() && !isRemoteLoadRequired()) return;
      scheduleProfilePhotoHydrationSweep(900);
      syncAuthenticatedSupabaseUser(session.user, {
        switchAfterLogin: false,
        awaitRemoteLoad: false,
        deferProfileWrite: true,
        render: false,
        initialPageId: rememberedPageForRole(currentRole()),
      }).then(() => {
        scheduleProfilePhotoHydrationSweep(200);
      }).catch((error) => {
        console.warn("Could not sync authenticated user profile.", error);
      });
    }
    if (event === "SIGNED_OUT" && currentUser) {
      clearLocalAppSession({ switchToLogin: true });
    }
  });
}

// Every Cuddle Stay Data API call goes through this explicit schema boundary.
var CUDDLE_STAY_SCHEMA = "cuddle_stay";

function cuddleStayDb(client = supabaseClient, schema = CUDDLE_STAY_SCHEMA) {
  if (!client) return null;
  return typeof client.schema === "function" ? client.schema(schema) : client;
}

async function cuddleStayRequest(requestFactory, client = supabaseClient) {
  return requestFactory(cuddleStayDb(client));
}

async function ensureCuddleStayCustomerMembership() {
  if (!supabaseClient || localTestMode) return;
  const { error } = await cuddleStayRequest((db) => db.rpc("register_customer_membership"));
  if (error) throw error;
}

function recordTypes() {
  return [
    "emergencyPlan",
    "ownedDog", "boardingDog", "request", "maintenance", "timesheet", "service", "dailyTask", "careLog", "scheduledCareTask", "showEvent", "showEntry", "showDayTask", "showCareLog", "showResult", "showInvoice", "financialTransaction", "customerDog",
    "dog", "userDogAccess", "boardingReservation", "reservationService", "dogVaccination", "dogInternalNote", "dogActivityLog", "reservationCustomerUpdate", "dogClaimRequest", "legacyDogLink", "boardingAgreement",
    "settingsUser", "cfoNote", "calendarNote", "kennelLocation", "kennelBuilding", "operationHours", "operationDateOverride", "auditLog", "staffSchedule", "timeOffRequest", "kennelHoliday", "scheduleTemplate", "schedulePublish", "notificationLog", "notificationPreference",
  ];
}

function uniqueRemoteRecordTypes(types = []) {
  const allowed = new Set([...recordTypes(), TASK_TEMPLATE_RECORD_TYPE]);
  return [...new Set(arrayValue(types).filter((type) => allowed.has(type) && !DERIVED_DOG_MODEL_RECORD_TYPES.has(type)))];
}

function remoteRecordTypesForCurrentApp() {
  return uniqueRemoteRecordTypes([...recordTypes(), TASK_TEMPLATE_RECORD_TYPE]);
}

function remoteRecordLoadPlanForPage(pageId = "") {
  const plans = {
    pedigreePage: { critical: ["ownedDog"], deferred: [] },
    emergencyPage: { critical: ["emergencyPlan"], deferred: [] },
    dashboardPage: {
      critical: ["boardingDog", "ownedDog", "request", "maintenance", TASK_TEMPLATE_RECORD_TYPE],
      deferred: ["careLog", "calendarNote", "notificationLog", "notificationPreference"],
    },
    dailyPage: {
      critical: ["dailyTask", "ownedDog", TASK_TEMPLATE_RECORD_TYPE],
      deferred: ["boardingDog", "careLog", "calendarNote"],
    },
    taskSchedulerPage: {
      critical: ["scheduledCareTask", "service", "ownedDog"],
      deferred: ["boardingDog", "customerDog", "dailyTask", "careLog"],
    },
    dogShowPage: {
      critical: ["showEvent", "showEntry"],
      deferred: ["showDayTask", "showCareLog", "showResult", "showInvoice", "ownedDog", "boardingDog", "customerDog", "settingsUser"],
    },
    ourDogsPage: { critical: ["ownedDog"], deferred: ["careLog", "customerDog", "boardingDog"] },
    boardingDogsPage: { critical: [], deferred: [] },
    requestsPage: { critical: ["request", "maintenance"], deferred: [] },
    maintenancePage: { critical: ["maintenance"], deferred: [] },
    timesheetPage: {
      critical: ["timesheet", "staffSchedule", "timeOffRequest", "kennelHoliday", "scheduleTemplate", "schedulePublish", "settingsUser"],
      deferred: [],
    },
    servicesPage: { critical: ["service"], deferred: [] },
    financialsPage: { critical: ["showEvent", "financialTransaction"], deferred: [] },
    settingsUsersPage: { critical: ["settingsUser"], deferred: ["boardingAgreement", "boardingDog"] },
    settingsKennelLocationsPage: { critical: ["kennelLocation", "kennelBuilding"], deferred: [] },
    settingsHoursPage: { critical: ["operationHours", "operationDateOverride"], deferred: [] },
    settingsAlertsPage: { critical: ["notificationPreference", "notificationLog", "ownedDog"], deferred: [] },
    settingsAuditLogPage: { critical: ["auditLog"], deferred: [] },
    customerPage: {
      critical: ["customerDog", "boardingDog", "service"],
      deferred: ["boardingAgreement", "kennelLocation", "kennelBuilding", "operationHours", "operationDateOverride"],
    },
    customerRequestsPage: {
      critical: ["customerDog", "boardingDog", "service"],
      deferred: ["boardingAgreement", "kennelLocation", "kennelBuilding", "operationHours", "operationDateOverride"],
    },
    customerUpdatesPage: { critical: ["boardingDog", "customerDog"], deferred: ["showResult"] },
    customerFilesPage: { critical: ["boardingDog", "customerDog"], deferred: ["boardingAgreement"] },
  };
  const normalizedPageId = normalizePageId(pageId || pageIdFromHash() || activePageId() || "");
  const plan = plans[normalizedPageId] || { critical: [], deferred: [] };
  const critical = uniqueRemoteRecordTypes(plan.critical);
  const criticalSet = new Set(critical);
  return {
    critical,
    deferred: uniqueRemoteRecordTypes(plan.deferred).filter((type) => !criticalSet.has(type)),
  };
}

function remoteRecordTypesForPage(pageId = "") {
  const plan = remoteRecordLoadPlanForPage(pageId);
  return uniqueRemoteRecordTypes([...plan.critical, ...plan.deferred]);
}

function authProfileRemoteTypes() {
  return uniqueRemoteRecordTypes(["settingsUser"]);
}

// === MODULE: SETTINGS ===
// Extracted to js/settings.js: settingsUsers


// Bootstrap: if no admin settingsUser records exist yet, grant access via
// Supabase Studio by inserting a settingsUser record with role: "admin"
// and the admin email. The app will pick it up on next load.
// Extracted to js/notifications.js: getAdminEmails


// Extracted to js/notifications.js: getOwnerAlertEmail


function savedUserFor(account = {}) {
  if (!account) return undefined;
  const email = normalizeEmail(account.email);
  return settingsUsers().find((user) => (user.authId && user.authId === account.key) || (user.alternateAuthIds || []).includes(account.key) || (email && normalizeEmail(user.email) === email));
}

// Extracted to js/auth.js: roleForAccount


// Extracted to js/auth.js: userFromSupabase


function isSupabaseUser() {
  return currentUser?.authProvider === "supabase";
}

function currentDbUserId() {
  return isSupabaseUser() ? currentUser.key : null;
}

var pendingAuthUserForRemoteWrite = null;

var REMOTE_STAFF_WRITE_RECORD_TYPES = new Set([
  "dog",
  "ownedDog",
  "boardingDog",
  "boardingReservation",
  "customerDog",
  "reservationService",
  "request",
  "maintenance",
  "timesheet",
  "dailyTask",
  "careLog",
  "scheduledCareTask",
  "showEvent",
  "showEntry",
  "showDayTask",
  "showCareLog",
  "showResult",
  "showInvoice",
  "calendarNote",
  "dogVaccination",
  "dogInternalNote",
  "dogActivityLog",
  "reservationCustomerUpdate",
  "dogClaimRequest",
  "legacyDogLink",
  "userDogAccess",
  "boardingAgreement",
  "notificationLog",
  "timeOffRequest",
]);

var REMOTE_CUSTOMER_WRITE_RECORD_TYPES = new Set([
  "boardingDog",
  "customerDog",
  "boardingAgreement",
  "request",
  "maintenance",
  "notificationLog",
]);

var REMOTE_ADMIN_CONFIG_RECORD_TYPES = new Set([
  "emergencyPlan",
  "service",
  "cfoNote",
  "kennelLocation",
  "kennelBuilding",
  "operationHours",
  "operationDateOverride",
  "auditLog",
  "notificationPreference",
  "staffSchedule",
  "kennelHoliday",
  "scheduleTemplate",
  "schedulePublish",
  TASK_TEMPLATE_RECORD_TYPE,
]);

function settingsUserPayloadBelongsToCurrentSession(payload = {}) {
  if (!payload || payload.type !== "settingsUser") return false;
  const currentId = pendingAuthUserForRemoteWrite?.key || currentDbUserId();
  const payloadIds = [payload.authId, payload.key, payload.userId, payload.id, ...(payload.alternateAuthIds || [])]
    .filter(Boolean)
    .map((value) => String(value));
  if (currentId && payloadIds.includes(String(currentId))) return true;
  const currentEmail = normalizeEmail(pendingAuthUserForRemoteWrite?.email || currentUser?.email || helperEmail?.value || "");
  const payloadEmail = normalizeEmail(payload.email || payload.ownerEmail || payload.customerEmail || "");
  return Boolean(currentEmail && payloadEmail && currentEmail === payloadEmail);
}

function canWriteRemoteRecord(payload = {}) {
  const type = typeof payload === "string" ? payload : payload?.type || "";
  if (!type) return false;
  if (localTestMode || !supabaseClient) return true;
  const role = currentRole();
  if (role === "admin") return true;
  if (type === "settingsUser") return settingsUserPayloadBelongsToCurrentSession(payload);
  if (isStaffRole(role)) return REMOTE_STAFF_WRITE_RECORD_TYPES.has(type);
  if (role === "customer" || role === "member" || role === "customer | member") return REMOTE_CUSTOMER_WRITE_RECORD_TYPES.has(type);
  return !REMOTE_ADMIN_CONFIG_RECORD_TYPES.has(type);
}

function canWriteRemoteRecordType(type = "") {
  return canWriteRemoteRecord({ type });
}

function remoteWriteHelperEmail(payload = {}) {
  return payload.helperEmail || payload.staffEmail || currentUser?.email || helperEmail?.value || payload.email || "";
}

function remoteWriteUserId(payload = {}) {
  return currentDbUserId() || (payload.type === "settingsUser" ? payload.authId || payload.key || "" : "") || null;
}

var REMOTE_WRITE_IDENTITY_TTL_MS = 30000;
var remoteWriteIdentityCache = { checkedAt: 0, user: null };

function clearRemoteWriteIdentityCache() {
  remoteWriteIdentityCache = { checkedAt: 0, user: null };
}

async function remoteWriteIdentity(payload = {}) {
  let sessionUser = null;
  if (supabaseClient && !localTestMode) {
    const now = Date.now();
    if (remoteWriteIdentityCache.user && now - remoteWriteIdentityCache.checkedAt < REMOTE_WRITE_IDENTITY_TTL_MS) {
      sessionUser = remoteWriteIdentityCache.user;
    } else {
      try {
        const { data } = await supabaseClient.auth.getSession();
        sessionUser = data?.session?.user || null;
        remoteWriteIdentityCache = { checkedAt: now, user: sessionUser };
      } catch (error) {
        console.warn("Could not read Supabase session before remote write.", error);
      }
    }
  }

  const sessionEmail = normalizeEmail(sessionUser?.email || "");
  const appEmail = normalizeEmail(currentUser?.email || "");
  const isAdminImpersonation = typeof isImpersonating === "function" && isImpersonating();
  if (sessionEmail && appEmail && sessionEmail !== appEmail && !isAdminImpersonation) {
    const error = new Error("The browser is signed in to a different account. Sign out and sign back in before saving.");
    error.code = "AUTH_SESSION_MISMATCH";
    throw error;
  }
  if (!sessionUser && currentUser?.authProvider === "supabase") {
    const error = new Error("The saved login session is no longer active. Sign out and sign back in before saving.");
    error.code = "AUTH_SESSION_MISSING";
    throw error;
  }
  return {
    userId: sessionUser?.id || remoteWriteUserId(payload),
    email: sessionUser?.email || remoteWriteHelperEmail(payload),
  };
}

function remoteWriteRow(payload = {}, now = new Date().toISOString(), identity = {}) {
  return {
    id: payload.id,
    type: payload.type,
    payload: payloadForSheet({ ...payload, updatedAt: payload.updatedAt || now }),
    helper_email: identity.email || remoteWriteHelperEmail(payload),
    user_id: identity.userId || remoteWriteUserId(payload),
    submitted_at: payload.submittedAt || now,
    updated_at: payload.updatedAt || now,
  };
}

function remoteSaveErrorMessage(error = {}) {
  if (error?.code === "AUTH_SESSION_MISMATCH" || error?.code === "AUTH_SESSION_MISSING") {
    return error.message;
  }
  if (error?.code === "REMOTE_REQUEST_TIMEOUT" || error?.name === "AbortError" || error?.name === "TimeoutError") {
    return "The save took too long. Check the connection and try again.";
  }
  return error?.message || String(error);
}

function shouldSeedDefaultAdminConfigRecords() {
  return localTestMode || !supabaseClient || currentRole() === "admin";
}

function seedDefaultAdminConfigRecords() {
  if (!shouldSeedDefaultAdminConfigRecords()) return;
  if (typeof seedDefaultServices === "function") seedDefaultServices();
  if (typeof seedDefaultKennelLocations === "function") seedDefaultKennelLocations();
  if (typeof seedDefaultKennelBuildings === "function") seedDefaultKennelBuildings();
  if (typeof seedDefaultOperationHours === "function") seedDefaultOperationHours();
}

// Extracted to js/auth.js: loginWithProvider


// Extracted to js/auth.js: authRedirectUrl


// Extracted to js/auth.js: showAuthRedirectError


function isLocalTestingOrigin() {
  return ["localhost", "127.0.0.1", "::1", ""].includes(window.location.hostname) || window.location.protocol === "file:";
}

function userFromLocalTestLogin(email, role = "admin") {
  const localPart = String(email || "local@test").split("@")[0] || "Local Tester";
  const name = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ") || "Local Tester";
  return {
    name,
    email,
    key: \`local-test-\${email || Date.now()}\`,
    role: ["customer", "helper", "admin"].includes(role) ? role : "admin",
    authProvider: "local-test",
  };
}

function completeLocalTestLogin(email, reason = "", role = "admin") {
  localTestMode = true;
  supabaseClient = null;
  setHelper(userFromLocalTestLogin(email, role), { switchAfterLogin: false });
  modeLabel.textContent = "Local test mode";
  switchPage(rememberedPageForRole(currentRole()));
  showDetailDialog(
    "Local Test Login",
    \`<p>You are signed in locally as a \${escapeHtml(roleLabel(currentRole()).toLowerCase())} for UI testing. Remote Supabase login was not used\${reason ? \`: \${escapeHtml(reason)}\` : "."}</p><p>Changes will stay in this browser's local storage during this test session.</p>\`,
  );
}

// Extracted to js/auth.js: hydrateLoginFromUrl


// Extracted to js/notifications.js: adminEmailList


// Extracted to js/auth.js: activeSupabaseAdminSession


async function edgeFunctionErrorMessage(error, fallback = "The admin password function could not complete.") {
  const response = error?.context;
  if (response?.clone) {
    try {
      const body = await response.clone().json();
      return body.error || body.message || body.msg || JSON.stringify(body);
    } catch {
      try {
        const text = await response.clone().text();
        if (text) return text;
      } catch {
        // Fall through to the Supabase client error message.
      }
    }
  }
  return error?.message || fallback;
}

function readAuthThrottle() {
  return JSON.parse(localStorage.getItem(stateKeys.authThrottle) || "{}") || {};
}

function writeAuthThrottle(data) {
  localStorage.setItem(stateKeys.authThrottle, JSON.stringify(data));
}

function throttleKey(action, email) {
  return \`\${action}:\${String(email || "").toLowerCase()}\`;
}

// Extracted to js/auth.js: authThrottleWait


function markAuthAttempt(action, email) {
  const throttle = readAuthThrottle();
  throttle[throttleKey(action, email)] = Date.now();
  writeAuthThrottle(throttle);
}

function setSubmitState(button, isBusy, busyText = "Working...") {
  if (!button) return;
  if (!button.dataset.defaultText) button.dataset.defaultText = button.textContent;
  button.disabled = isBusy;
  button.textContent = isBusy ? busyText : button.dataset.defaultText;
}

function passwordMatchCheck(targetForm, passwordName, confirmName) {
  const passwordField = targetForm.elements[passwordName];
  const confirmField = targetForm.elements[confirmName];
  return {
    field: confirmField,
    message: "Passwords must match.",
    valid: !passwordField || !confirmField || passwordField.value === confirmField.value,
  };
}

function openPasswordRecoveryForm(email = "", options = {}) {
  const recoveryForm = $("#passwordRecoveryForm");
  recoveryForm.hidden = false;
  if (email) recoveryForm.elements.email.value = email;
  const focusField = options.focusPassword ? recoveryForm.elements.newPassword : recoveryForm.elements.email;
  focusField?.focus();
}

function profileRecordForUser(user) {
  const existing = savedUserFor(user) || {};
  return {
    ...existing,
    type: "settingsUser",
    id: existing.id || uid("settingsUser"),
    submittedAt: existing.submittedAt || new Date().toISOString(),
    name: existing.name || user.name || user.email,
    email: user.email,
    authId: user.key || "",
    role: existing.role || user.role || "customer",
    authProvider: user.authProvider || "supabase",
    removed: false,
  };
}

function profileRecordForLogin(user) {
  const existing = savedUserFor(user) || {};
  const loginAt = new Date().toISOString();
  return {
    ...profileRecordForUser(user),
    previousLoginAt: existing.lastLoginAt || existing.previousLoginAt || "",
    lastLoginAt: loginAt,
    lastLoginEmail: user.email || existing.lastLoginEmail || "",
    lastLoginProvider: user.authProvider || existing.authProvider || "",
    loginCount: Number(existing.loginCount || 0) + 1,
  };
}

function mergeUniqueIds(...groups) {
  return [...new Set(groups.flat().filter(Boolean).map(String))];
}

// Extracted to js/settings.js: settingsUserRoleRank


// Extracted to js/settings.js: canonicalSettingsUser


// Extracted to js/settings.js: mergeSettingsUserRecords


// Extracted to js/customer.js: customerProfilePayload


// Extracted to js/notifications.js: removedSettingsUserForEmail


async function ensureCustomerAccessProfile(source = {}, options = {}) {
  const payload = customerProfilePayload(source);
  if (!payload) return null;
  const activeProfile = savedUserFor({ email: payload.email, key: payload.authId });
  if (!options.allowRemovedRecreate && !activeProfile && removedSettingsUserForEmail(payload.email)) return null;
  const record = upsertRecord("settingsUser", payload);
  await sendPayload(record);
  return record;
}

// Extracted to js/notifications.js: consolidateDuplicateSettingsUsersByEmail


async function syncMissingCustomerAccessProfiles() {
  if (localTestMode || !supabaseClient || customerProfileSyncInProgress) return;
  if (currentRole() !== "admin") return;
  customerProfileSyncInProgress = true;
  try {
    const sources = [];
    readRecords("customerDog")
      .filter((dog) => !dog.removed)
      .forEach((dog) => sources.push({
        email: dog.customerEmail || dog.ownerEmail,
        name: dog.ownerName,
        customerDogId: dog.id,
      }));
    readRecords("boardingDog")
      .filter((record) => !record.removed && (record.customerRequest || record.linkedCustomerDogId || record.ownerEmail))
      .forEach((record) => sources.push({
        email: record.ownerEmail || record.customerEmail,
        name: record.ownerName,
        customerDogId: record.linkedCustomerDogId,
        boardingDogId: record.id,
      }));
    readRecords("boardingDog")
      .filter((record) => !record.removed && record.secondaryOwnerEmail)
      .forEach((record) => sources.push({
        email: record.secondaryOwnerEmail,
        name: record.secondaryOwnerName || record.ownerName,
        boardingDogId: record.id,
      }));
    for (const source of sources) {
      const email = normalizeEmail(source.email);
      if (!email || (!savedUserFor({ email }) && removedSettingsUserForEmail(email))) continue;
      await ensureCustomerAccessProfile(source);
    }
    await consolidateDuplicateSettingsUsersByEmail();
  } finally {
    customerProfileSyncInProgress = false;
  }
}

async function ensureAppUserProfile(user, options = {}) {
  if (!user?.email) return null;
  const record = upsertRecord("settingsUser", profileRecordForLogin(user));
  await sendPayload(record, { quiet: options.quiet === true });
  return record;
}

// Extracted to js/notifications.js: isEmailConfirmationError


function appTimeoutError(label = "Operation") {
  const error = new Error(\`\${label} timed out.\`);
  error.name = "TimeoutError";
  return error;
}

function isTimeoutError(error) {
  return error?.name === "TimeoutError";
}

function withTimeout(promise, timeoutMs, label = "Operation") {
  let timer = null;
  const timeout = new Promise((_, reject) => {
    timer = window.setTimeout(() => reject(appTimeoutError(label)), timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => {
    if (timer) window.clearTimeout(timer);
  });
}

function efficiencyPerfEnabled() {
  try {
    return localStorage.getItem("cth-debug-performance") === "true";
  } catch {
    return false;
  }
}

function efficiencyPerfStart(label = "", options = {}) {
  return {
    label,
    startedAt: performance.now(),
    minMs: Number.isFinite(options.minMs) ? options.minMs : 0,
  };
}

function efficiencyPerfEnd(mark = {}) {
  if (!mark.label || !efficiencyPerfEnabled()) return;
  const elapsed = Math.round((performance.now() - mark.startedAt) * 10) / 10;
  if (mark.minMs && elapsed < mark.minMs) return;
  const details = mark.details ? " " + mark.details : "";
  console.info(\`[efficiency] \${mark.label}: \${elapsed}ms\${details}\`);
}

function appInlineLoaderHtml(label = "Loading") {
  return \`<div class="app-inline-loader" role="status" aria-live="polite"><img src="assets/icons/arkinlight-husky-logo-transparent.png?v=20260606-app-boot-loader-animated-dots" alt="" aria-hidden="true" /><span>\${escapeHtml(label)}<span class="loading-dots" aria-hidden="true">...</span></span></div>\`;
}

function pageActivityProgressEligible(pageId = "") {
  return ["ourDogsPage", "boardingDogsPage", "financialsPage"].includes(normalizePageId(pageId));
}

function pageActivityProgressLabel(pageId = "", phase = "loading") {
  if (normalizePageId(pageId) !== "financialsPage") {
    return {
      loading: "Loading latest dog records",
      preparing: "Preparing latest dog records",
      rendering: "Rendering latest dog records",
      updated: "Updated",
      partial: "Partial sync",
      failed: "Load failed",
    }[phase] || "Loading latest data";
  }
  return {
    loading: "Loading financial records",
    preparing: "Preparing financial records",
    rendering: "Updating financial views",
    updated: "Financials updated",
    partial: "Some financial records could not load",
    failed: "Financial records could not load",
  }[phase] || "Loading financial records";
}

function ensurePageActivityProgress(pageId = "") {
  pageId = normalizePageId(pageId);
  if (!pageActivityProgressEligible(pageId)) return null;
  const page = document.getElementById(pageId);
  if (!page?.classList.contains("page-view")) return null;
  let shell = page.querySelector(":scope > .page-activity-progress");
  if (!shell) {
    page.insertAdjacentHTML(
      "afterbegin",
      '<div class="page-activity-progress" role="status" aria-live="polite" aria-busy="false" hidden>' +
        '<div class="page-activity-progress-copy">' +
          '<span data-page-progress-label>Loading</span>' +
          '<span data-page-progress-percent>0%</span>' +
        '</div>' +
        '<div class="page-activity-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
          '<span data-page-progress-fill></span>' +
        '</div>' +
      '</div>',
    );
    shell = page.querySelector(":scope > .page-activity-progress");
  }
  return shell;
}

function updatePageActivityProgressUi(pageId = "", percent = 0, label = "Working", phase = "active") {
  const shell = ensurePageActivityProgress(pageId);
  if (!shell) return;
  const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
  const labelEl = shell.querySelector("[data-page-progress-label]");
  const percentEl = shell.querySelector("[data-page-progress-percent]");
  const track = shell.querySelector(".page-activity-progress-track");
  const fill = shell.querySelector("[data-page-progress-fill]");
  shell.hidden = false;
  shell.setAttribute("aria-busy", phase === "active" ? "true" : "false");
  shell.classList.toggle("is-active", phase === "active");
  shell.classList.toggle("is-complete", phase === "complete");
  shell.classList.toggle("is-error", phase === "error");
  if (labelEl) labelEl.textContent = label || "Working";
  if (percentEl) percentEl.textContent = safePercent + "%";
  if (track) track.setAttribute("aria-valuenow", String(safePercent));
  if (fill) fill.style.width = safePercent + "%";
}

function clearPageActivityProgressTimers(state = {}) {
  if (state.timer) window.clearInterval(state.timer);
  if (state.hideTimer) window.clearTimeout(state.hideTimer);
  state.timer = null;
  state.hideTimer = null;
}

function startPageActivityProgress(pageId = "", label = "Loading latest data") {
  pageId = normalizePageId(pageId);
  if (!pageActivityProgressEligible(pageId)) return;
  const state = pageActivityProgressState.get(pageId) || {};
  clearPageActivityProgressTimers(state);
  state.percent = Math.max(14, Math.min(72, state.percent || 14));
  state.label = label || "Loading latest data";
  pageActivityProgressState.set(pageId, state);
  updatePageActivityProgressUi(pageId, state.percent, state.label, "active");
  state.timer = window.setInterval(() => {
    const current = pageActivityProgressState.get(pageId);
    if (!current) return;
    const remaining = 90 - (current.percent || 0);
    const step = Math.max(1, Math.round(remaining * 0.18));
    current.percent = Math.min(90, (current.percent || 0) + step);
    updatePageActivityProgressUi(pageId, current.percent, current.label || label, "active");
  }, 220);
}

function setPageActivityProgress(pageId = "", percent = 0, label = "Working") {
  pageId = normalizePageId(pageId);
  if (!pageActivityProgressEligible(pageId)) return;
  const state = pageActivityProgressState.get(pageId) || {};
  clearPageActivityProgressTimers(state);
  state.percent = Math.max(0, Math.min(99, Math.round(Number(percent) || 0)));
  state.label = label || "Working";
  pageActivityProgressState.set(pageId, state);
  updatePageActivityProgressUi(pageId, state.percent, state.label, "active");
}

function settlePageActivityProgress(pageId = "", label = "Updated", phase = "complete") {
  pageId = normalizePageId(pageId);
  if (!pageActivityProgressEligible(pageId)) return;
  const state = pageActivityProgressState.get(pageId) || {};
  clearPageActivityProgressTimers(state);
  state.percent = 100;
  state.label = label || (phase === "error" ? "Load failed" : "Updated");
  pageActivityProgressState.set(pageId, state);
  updatePageActivityProgressUi(pageId, state.percent, state.label, phase);
  state.hideTimer = window.setTimeout(() => {
    const current = pageActivityProgressState.get(pageId);
    if (current !== state) return;
    clearPageActivityProgressTimers(current);
    pageActivityProgressState.delete(pageId);
    const shell = document.getElementById(pageId)?.querySelector(":scope > .page-activity-progress");
    if (shell) {
      shell.hidden = true;
      shell.classList.remove("is-active", "is-complete", "is-error");
    }
  }, phase === "error" ? 1800 : 760);
}

function finishPageActivityProgress(pageId = "", label = "Updated") {
  settlePageActivityProgress(pageId, label, "complete");
}

function failPageActivityProgress(pageId = "", label = "Load failed") {
  settlePageActivityProgress(pageId, label, "error");
}

function setAppPageLoading(pageId = activePageId(), loading = false, label = "Loading") {
  const page = document.getElementById(normalizePageId(pageId) || activePageId());
  if (!page?.classList.contains("page-view")) return;
  const key = page.id;
  if (loading) activePageLoadingTargets.add(key);
  else activePageLoadingTargets.delete(key);
  page.classList.toggle("is-page-loading", activePageLoadingTargets.has(key));
  let loader = page.querySelector(":scope > .app-inline-loader");
  if (activePageLoadingTargets.has(key)) {
    if (!loader) {
      page.insertAdjacentHTML("afterbegin", appInlineLoaderHtml(label));
      loader = page.querySelector(":scope > .app-inline-loader");
    }
    const labelEl = loader?.querySelector("span");
    if (labelEl) labelEl.innerHTML = \`\${escapeHtml(label)}<span class="loading-dots" aria-hidden="true">...</span>\`;
    if (loader) loader.hidden = false;
  } else if (loader) {
    loader.remove();
  }
}

function clearLocalRecordCaches() {
  const types = uniqueRemoteRecordTypes([...recordTypes(), TASK_TEMPLATE_RECORD_TYPE]);
  types.forEach((type) => {
    const key = stateKeys[type];
    if (!key) return;
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(\`Could not clear local \${type} cache.\`, error);
    }
    delete recordCache[type];
    recordRevision[type] = (recordRevision[type] || 0) + 1;
  });
  invalidateBoardingDogConsolidationCache();
  lastRemoteRecordsSignature = null;
  lastRemoteRecordsSignatureByRequest.clear();
  lastRemoteRecordFetchModesByType.clear();
  remoteTypesFullyLoadedInMemory.clear();
  activePageRemoteLoadFinishedAtByKey.clear();
  dailyTaskCompletionCountByDate.clear();
  deferredPageRemoteLoadRequestId += 1;
  scheduledCareTaskRemoteWindowStart = "";
  scheduledCareTaskRemoteWindowEnd = "";
  boardingDogFullHistoryLoaded = false;
  boardingDogRemoteTotalCount = 0;
  lastRemoteLoadFinishedAt = 0;
  lastSuccessfulRemoteLoadFinishedAt = 0;
  clearSyncMetaForCurrentScope();
}

function prepareProductionMemoryRecordCache() {
  if (localTestMode || !supabaseClient) return;
  boardingDogFullHistoryLoaded = false;
  boardingDogRemoteTotalCount = 0;
  uniqueRemoteRecordTypes([...recordTypes(), TASK_TEMPLATE_RECORD_TYPE]).forEach((type) => {
    const key = stateKeys[type];
    if (!key) return;
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn("Could not remove legacy " + type + " browser cache.", error);
    }
    if (recordCache[type]?.records) {
      recordCache[type] = { ...recordCache[type], raw: "", memoryOnly: true };
    }
  });
}

function resetRemoteReadStateForAccountChange() {
  // In-memory collections may have been replaced by a scoped roster load.
  // Never let a previous customer's freshness/signature suppress a new read.
  lastRemoteRecordsSignature = null;
  lastRemoteRecordsSignatureByRequest.clear();
  remoteTypesFullyLoadedInMemory.clear();
  activePageRemoteLoadFinishedAtByKey.clear();
  activePageRemoteLoadLastKey = "";
  activePageRemoteLoadLastAt = 0;
  boardingDogFullHistoryLoaded = false;
  deferredPageRemoteLoadRequestId += 1;
  if (activePageRemoteLoadTimer) window.clearTimeout(activePageRemoteLoadTimer);
  if (deferredPageRemoteLoadTimer) window.clearTimeout(deferredPageRemoteLoadTimer);
  activePageRemoteLoadTimer = null;
  deferredPageRemoteLoadTimer = null;
}

async function clearLocalAppCache() {
  const pageId = activePageId();
  setAppPageLoading(pageId, true, "Clearing local cache");
  try {
    clearLocalRecordCaches();
    clearOptionalLocalStorageCaches();
    localStorageQuotaCleanupAttempted = false;
    memoryOnlyRecordCacheWarnings.clear();
    renderAllRecords({ activeOnly: true });
    if (helperIsLoggedIn() && supabaseClient && !localTestMode) {
      await loadRemoteRecords({ render: true, pageId });
      showToast("Local cache cleared and current page reloaded.");
    } else {
      showToast("Local cache cleared on this device.");
    }
  } catch (error) {
    console.warn("Local cache clear failed.", error);
    showDetailDialog("Cache Not Cleared", \`<p>The local cache could not be cleared: \${escapeHtml(error.message || String(error))}</p>\`);
  } finally {
    setAppPageLoading(pageId, false);
  }
}

// Extracted to js/auth.js: cachedSupabaseSessionUser


function shellUserFromSupabaseSession(supabaseUser) {
  const baseUser = userFromSupabase(supabaseUser);
  if (!baseUser) return null;
  const cachedUser = cachedSupabaseSessionUser(supabaseUser);
  const merged = cachedUser ? { ...baseUser, ...cachedUser, key: baseUser.key, authId: baseUser.key, authProvider: "supabase" } : baseUser;
  return {
    ...merged,
    role: roleForAccount(merged) || merged.role || baseUser.role || "customer",
    name: merged.name || baseUser.name,
    email: merged.email || baseUser.email,
  };
}

function recoverStaleAuthSync(reason = "") {
  if (!authSessionSyncPromise || !authSessionSyncStartedAt) return false;
  if (Date.now() - authSessionSyncStartedAt < AUTH_SYNC_STALE_MS) return false;
  console.warn(\`Recovering stale auth sync\${reason ? \` after \${reason}\` : ""}.\`);
  authSessionSyncPromise = null;
  authSessionSyncStartedAt = 0;
  return true;
}

async function syncAuthenticatedSupabaseUser(supabaseUser, options = {}) {
  const user = userFromSupabase(supabaseUser);
  if (!user) return null;
  recoverStaleAuthSync("new auth sync request");
  if (authSessionSyncPromise) return authSessionSyncPromise;
  authSessionSyncStartedAt = Date.now();
  pendingAuthUserForRemoteWrite = user;
  authSessionSyncPromise = (async () => {
    await ensureCuddleStayCustomerMembership().catch((error) => {
      console.warn("Could not confirm Cuddle Stay organization membership.", error);
    });
    const previousRole = currentRole();
    const initialPageId = normalizePageId(options.initialPageId || pageIdFromHash() || rememberedPageForRole(user.role));
    const remoteLoad = loadRemoteRecords({
      types: options.remoteTypes || authProfileRemoteTypes(),
      render: false,
      showLoader: false,
      quiet: true,
      pageId: initialPageId,
    });
    await remoteLoad;
    const refreshedUser = { ...user, role: roleForAccount(user) || user.role || "customer" };
    let profile = savedUserFor(refreshedUser) || null;
    const confirmProfile = async () => {
      try {
        return await ensureAppUserProfile(refreshedUser, { quiet: true });
      } catch (error) {
        console.warn("Could not confirm signed-in user profile.", error);
        return savedUserFor(refreshedUser) || null;
      }
    };
    if (options.deferProfileWrite === true) {
      confirmProfile().catch((error) => console.warn("Could not confirm restored user profile.", error));
    } else {
      profile = await confirmProfile() || profile;
    }
    const profileThemePreference = themePreferenceFromUserProfile(profile);
    const sessionThemePreference = profileThemePreference || localCuddleStayTheme();
    const syncedUser = {
      ...refreshedUser,
      role: profile?.role || roleForAccount(refreshedUser) || refreshedUser.role || "customer",
      name: profile?.name || refreshedUser.name,
      previousLoginAt: profile?.previousLoginAt || refreshedUser.previousLoginAt || "",
      lastLoginAt: profile?.lastLoginAt || refreshedUser.lastLoginAt || "",
      missedBoardingNotesReadAt: profile?.missedBoardingNotesReadAt || refreshedUser.missedBoardingNotesReadAt || "",
      themePreference: sessionThemePreference,
      preferences: { ...(profile?.preferences || {}), theme: sessionThemePreference },
      uiPreferences: { ...(profile?.uiPreferences || {}), theme: sessionThemePreference },
    };
    setHelper(syncedUser, { switchAfterLogin: false, render: false });
    if (!profileThemePreference) saveCurrentUserThemePreference(sessionThemePreference, { quiet: true });
    updateNavigationAccess();
    const activeId = activePageId();
    const shouldRepairPage = options.repairPageAfterSync !== false && (!pageAllowed(activeId) || (helperIsLoggedIn() && activeId === "loginPage"));
    if (options.render !== false) {
      scheduleRender({ activeOnly: true });
      scheduleProfilePhotoHydrationSweep(300);
    }
    startAutoSync();
    if (options.switchAfterLogin !== false) switchPage(rememberedPageForRole(syncedUser.role));
    else if (shouldRepairPage) switchPage(defaultPageForRole(syncedUser.role), { history: "replace" });
    else if (previousRole && previousRole !== syncedUser.role) {
      renderActivePageRecords(activeId);
      renderSharedRecords();
      scheduleActivePageRemoteLoad(activeId);
    }
    requirePasswordChangeIfNeeded();
    return syncedUser;
  })();
  try {
    return await authSessionSyncPromise;
  } finally {
    authSessionSyncPromise = null;
    authSessionSyncStartedAt = 0;
    pendingAuthUserForRemoteWrite = null;
  }
}

// Extracted to js/auth.js: loginWithPassword


async function createCustomerLogin(event) {
  event.preventDefault();
  const formEl = event.currentTarget;
  if (!validateForm(formEl, [passwordMatchCheck(formEl, "password", "confirmPassword")])) return;
  if (!supabaseClient) {
    showDetailDialog("Login Setup Needed", "<p>Customer login creation needs the Supabase connection first.</p>");
    return;
  }
  const data = formPayload(formEl);
  const firstName = data.firstName.trim();
  const lastName = data.lastName.trim();
  const email = data.email.trim().toLowerCase();
  const wait = authThrottleWait("signup", email);
  if (wait) {
    showDetailDialog("Please Wait", \`<p>Try again in \${Math.ceil(wait / 1000)} seconds.</p>\`);
    return;
  }
  const button = formEl.querySelector('button[type="submit"]');
  setSubmitState(button, true, "Creating...");
  markAuthAttempt("signup", email);
  suppressAuthSyncUntil = Date.now() + 10000;
  const { data: authData, error } = await supabaseClient.auth.signUp({
    email,
    password: data.password,
    options: {
      emailRedirectTo: authRedirectUrl(),
      data: {
        first_name: firstName,
        last_name: lastName,
        full_name: \`\${firstName} \${lastName}\`.trim(),
        role: "customer",
      },
    },
  });
  setSubmitState(button, false);
  if (error) {
    suppressAuthSyncUntil = 0;
    showDetailDialog(
      "Account Not Created",
      \`<p>\${escapeHtml(error.message)}</p><p>If this email already has an account, use the main sign-in form instead.</p>\`,
    );
    return;
  }
  if (authData.session) {
    await supabaseClient.auth.signOut();
  }
  formEl.reset();
  formEl.hidden = true;
  showDetailDialog(
    "Check Your Email",
    \`<p>A confirmation email was sent to \${escapeHtml(email)}. Confirm the email first, then return here and sign in with your email and password.</p><p>Google sign-in is already authenticated by Google, so it does not use this email confirmation step.</p>\`,
  );
}

async function sendRecoveryCode() {
  const formEl = $("#passwordRecoveryForm");
  if (!supabaseClient) {
    showDetailDialog("Login Setup Needed", "<p>Password recovery needs the Supabase connection first.</p>");
    return;
  }
  const emailField = formEl.elements.email;
  if (!emailField.checkValidity()) {
    formEl.reportValidity();
    return;
  }
  const email = emailField.value.trim().toLowerCase();
  const wait = authThrottleWait("recovery", email);
  if (wait) {
    showDetailDialog("Please Wait", \`<p>Try again in \${Math.ceil(wait / 1000)} seconds.</p>\`);
    return;
  }
  const button = $("#sendRecoveryCodeButton");
  setSubmitState(button, true, "Sending...");
  markAuthAttempt("recovery", email);
  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: authRedirectUrl() });
  setSubmitState(button, false);
  if (error) {
    showDetailDialog("Reset Email Not Sent", \`<p>The password reset email could not be sent: \${escapeHtml(error.message)}</p>\`);
    return;
  }
  showDetailDialog(
    "Reset Email Sent",
    \`<p>A password reset email was sent to \${escapeHtml(email)}. Open the link in that email. It should return to \${escapeHtml(authRedirectUrl())} so the new password can be saved.</p>\`,
  );
}

async function completePasswordRecovery(event) {
  event.preventDefault();
  const formEl = event.currentTarget;
  if (!validateForm(formEl, [passwordMatchCheck(formEl, "newPassword", "confirmNewPassword")])) return;
  if (!supabaseClient) {
    showDetailDialog("Login Setup Needed", "<p>Password recovery needs the Supabase connection first.</p>");
    return;
  }
  const data = formPayload(formEl);
  const email = data.email.trim().toLowerCase();
  const password = data.newPassword;
  if (!password) {
    showDetailDialog("New Password Required", "<p>Enter and confirm a new password.</p>");
    return;
  }
  const { data: sessionData } = await supabaseClient.auth.getSession();
  const sessionEmail = sessionData.session?.user?.email?.toLowerCase();
  if (!sessionData.session || (sessionEmail && sessionEmail !== email)) {
    showDetailDialog(
      "Open Reset Link First",
      \`<p>Use <strong>Send Reset Email</strong>, open the reset link from the email, then return here to save the new password. The reset link must open \${escapeHtml(authRedirectUrl())}.</p>\`,
    );
    return;
  }
  const button = formEl.querySelector('button[type="submit"]');
  setSubmitState(button, true, "Changing...");
  const { data: updateData, error: updateError } = await supabaseClient.auth.updateUser({ password });
  setSubmitState(button, false);
  if (updateError) {
    showDetailDialog("Password Not Changed", \`<p>\${escapeHtml(updateError.message)}</p>\`);
    return;
  }
  const user = userFromSupabase(updateData.user || sessionData.session.user);
  if (user) {
    await ensureAppUserProfile(user);
    setHelper(user);
  }
  formEl.reset();
  formEl.hidden = true;
  showDetailDialog("Password Changed", "<p>Your password was updated. Use the new password for future sign-ins.</p>");
}

function passwordProfileForUser(user = currentUser) {
  if (!user?.email && !user?.key) return null;
  return savedUserFor(user);
}

function passwordChangeRequiredForUser(user = currentUser) {
  const profile = passwordProfileForUser(user);
  return profile?.passwordChangeRequired === true || profile?.passwordChangeRequired === "true";
}

// Extracted to js/auth.js: requirePasswordChangeIfNeeded


async function clearPasswordChangeRequirement() {
  const existing = passwordProfileForUser(currentUser);
  if (!existing) return;
  const updated = upsertRecord("settingsUser", {
    ...existing,
    passwordChangeRequired: false,
    passwordChangedAt: new Date().toISOString(),
    passwordChangedBy: currentUser.email,
  });
  await sendPayload(updated);
  renderSettingsUsers();
}

async function completeForcedPasswordChange(event) {
  event.preventDefault();
  const formEl = event.currentTarget;
  if (!validateForm(formEl, [passwordMatchCheck(formEl, "newPassword", "confirmNewPassword")])) return;
  if (!currentUser?.email || !supabaseClient) return;
  const data = formPayload(formEl);
  const button = formEl.querySelector('button[type="submit"]');
  setSubmitState(button, true, "Changing...");
  const { error: signInError } = await supabaseClient.auth.signInWithPassword({
    email: currentUser.email,
    password: data.currentPassword,
  });
  if (signInError) {
    setSubmitState(button, false);
    setFieldError(formEl.elements.currentPassword, signInError.message || "Current password is incorrect.");
    showToast("Current password is incorrect.");
    return;
  }
  const { error: updateError } = await supabaseClient.auth.updateUser({ password: data.newPassword });
  if (updateError) {
    setSubmitState(button, false);
    setFieldError(formEl.elements.newPassword, updateError.message || "Password could not be changed.");
    showToast("Password could not be changed.");
    return;
  }
  await clearPasswordChangeRequirement();
  setSubmitState(button, false);
  formEl.reset();
  $("#passwordChangeDialog").close();
  showToast("Password changed.");
}

// Extracted to js/auth.js: restoreSupabaseSession


function mergeRecords(type, incomingRecords, options = {}) {
  const byId = {};
  const records = options.replaceLocal ? incomingRecords : [...readRecords(type), ...incomingRecords];
  records.forEach((record) => {
    if (!record?.id) return;
    const existing = byId[record.id];
    if (!existing || new Date(record.updatedAt || record.submittedAt || 0) >= new Date(existing.updatedAt || existing.submittedAt || 0)) {
      byId[record.id] = record;
    }
  });
  writeRecords(
    type,
    Object.values(byId).sort((a, b) => new Date(b.updatedAt || b.submittedAt || 0) - new Date(a.updatedAt || a.submittedAt || 0)),
  );
}

function upsertRecord(type, payload) {
  let records = readRecords(type);
  let record = { ...payload, id: payload.id || uid(type), updatedAt: new Date().toISOString() };
  // Removal must bypass canonical-profile merging. The merge helper intentionally
  // normalizes active profiles with removed=false; running a removal through
  // it would silently keep app access active while the UI reported success.
  if (type === "settingsUser" && !record.removed && normalizeEmail(record.email)) {
    const email = normalizeEmail(record.email);
    const sameEmailUsers = records.filter((item) => !item.removed && normalizeEmail(item.email) === email);
    if (sameEmailUsers.length) {
      const explicitExistingUserEdit = Boolean(record.id && sameEmailUsers.some((item) => item.id === record.id));
      const requestedName = String(record.name || "").trim();
      const requestedRole = record.role || "";
      const requestedMember = record.isMember;
      const requestedHourlyRate = record.hourlyRate;
      record = mergeSettingsUserRecords(sameEmailUsers, record);
      if (explicitExistingUserEdit && Object.prototype.hasOwnProperty.call(payload, "name")) {
        record.name = requestedName;
      }
      if (explicitExistingUserEdit && requestedRole) {
        record.role = requestedRole;
      }
      if (explicitExistingUserEdit && Object.prototype.hasOwnProperty.call(payload, "hourlyRate")) {
        record.hourlyRate = isStaffRole(record.role) ? requestedHourlyRate : "";
      }
      if (explicitExistingUserEdit && Object.prototype.hasOwnProperty.call(payload, "isMember")) {
        record.isMember = requestedMember === true || requestedMember === "true" || requestedMember === "on";
      }
      const mergedAt = new Date().toISOString();
      records = records.map((item) => {
        if (item.id === record.id || item.removed || normalizeEmail(item.email) !== email) return item;
        return {
          ...item,
          removed: true,
          removedAt: item.removedAt || mergedAt,
          removedBy: item.removedBy || currentUser?.email || "system",
          mergedIntoId: record.id,
          updatedAt: mergedAt,
        };
      });
    }
  }
  const index = records.findIndex((item) => item.id === record.id);
  if (index >= 0) records[index] = record;
  else records.unshift(record);
  const storedRecords = writeRecords(type, records);
  return storedRecords.find((item) => item.id === record.id) || record;
}

// Extracted to js/settings.js: addAuditLog


function csvEscape(value) {
  const text = String(value ?? "");
  return /[",\\n]/.test(text) ? \`"\${text.replace(/"/g, '""')}"\` : text;
}

function downloadCsv(filename, rows = []) {
  if (!rows.length) {
    showToast("No records available to export.");
    return;
  }
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(","), ...rows.map((row) => headers.map((header) => csvEscape(row[header])).join(","))].join("\\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function formPayload(targetForm) {
  return Object.fromEntries([...new FormData(targetForm).entries()].filter(([, value]) => !(value instanceof File)));
}

function checkedFrom(targetForm, name) {
  return [...targetForm.querySelectorAll(\`input[name="\${name}"]:checked\`)].map((input) => input.value);
}

function setFormValues(targetForm, record) {
  Object.entries(record).forEach(([key, value]) => {
    const field = formFieldByName(targetForm, key);
    if (!field) return;
    if (field.type === "file") {
      field.value = "";
      return;
    }
    if (field.type === "checkbox") {
      field.checked = value === "Yes" || value === true;
      return;
    }
    field.value = value ?? "";
  });
  syncDogShowRegistrationForm(targetForm, record);
}

function syncDogShowRegistrationForm(targetForm, record = {}) {
  const panel = targetForm?.querySelector('[data-show-registration-panel]');
  if (!panel) return;
  const control = targetForm.querySelector('[name="showRegistrationEnabled"]');
  const enabled = record.showRegistrationEnabled === "Yes";
  if (control) control.value = enabled ? "Yes" : "No";
  panel.hidden = !enabled;
  panel.querySelectorAll('input').forEach((input) => { input.required = false; });
}

function dogShowRegistrationPatch(source = {}, fallback = {}) {
  source = source || {};
  fallback = fallback || {};
  return {
    registeredName: source.registeredName ?? fallback.registeredName ?? "",
    showRegistrationEnabled: source.showRegistrationEnabled ?? fallback.showRegistrationEnabled ?? "No",
  };
}

document.addEventListener("change", (event) => {
  if (event.target.name !== "showRegistrationEnabled") return;
  syncDogShowRegistrationForm(event.target.form, { showRegistrationEnabled: event.target.value });
});

var AKC_OTHER_BREED_VALUE = "__other__";

function normalizedAkcBreedName(value = "") {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/ies$/, "y")
    .replace(/s$/, "");
}

function readableAkcBreedName(value = "") {
  const raw = String(value || "").trim();
  if (raw === "Siberian Huskies") return "Siberian Husky";
  return raw;
}

function akcDogBreedOptions() {
  return [...new Set((globalThis.SNUGGLE_STAY_AKC_BREEDS || [])
    .map(readableAkcBreedName)
    .filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));
}

function syncAkcBreedControl(targetForm, value = undefined) {
  const select = targetForm?.querySelector?.("[data-akc-breed-select]");
  const otherInput = targetForm?.querySelector?.("[data-akc-breed-other]");
  if (!select || !otherInput) return;
  const currentValue = value === undefined ? String(otherInput.value || "") : String(value || "");
  const breeds = akcDogBreedOptions();
  select.replaceChildren();
  select.add(new Option("Select an AKC breed", ""));
  breeds.forEach((breed) => select.add(new Option(breed, breed)));
  select.add(new Option("Other type", AKC_OTHER_BREED_VALUE));
  const normalizedValue = normalizedAkcBreedName(currentValue);
  const knownBreed = breeds.find((breed) => normalizedAkcBreedName(breed) === normalizedValue) || "";
  if (knownBreed) {
    select.value = knownBreed;
    otherInput.value = knownBreed;
    otherInput.hidden = true;
  } else if (currentValue) {
    select.value = AKC_OTHER_BREED_VALUE;
    otherInput.value = currentValue;
    otherInput.hidden = false;
  } else {
    select.value = "";
    otherInput.value = "";
    otherInput.hidden = true;
  }
}

function handleAkcBreedSelection(select) {
  const targetForm = select?.closest?.("form");
  const otherInput = targetForm?.querySelector?.("[data-akc-breed-other]");
  if (!otherInput) return;
  if (select.value === AKC_OTHER_BREED_VALUE) {
    if (akcDogBreedOptions().some((breed) => breed === otherInput.value)) otherInput.value = "";
    otherInput.hidden = false;
    otherInput.focus();
    return;
  }
  otherInput.value = select.value || "";
  otherInput.hidden = true;
}

document.addEventListener("change", (event) => {
  const select = event.target?.closest?.("[data-akc-breed-select]");
  if (select) handleAkcBreedSelection(select);
});

function selectedPhotoFor(kind, input) {
  return input?.files?.[0] || selectedDogPhotos[kind]?.file || null;
}

function isSupportedDogPhoto(file) {
  if (!file) return true;
  const type = (file.type || "").toLowerCase();
  const name = (file.name || "").toLowerCase();
  return COMPRESSIBLE_IMAGE_TYPES.includes(type) || /\\.(jpe?g|png|webp)$/.test(name);
}

function fileMatchesTypes(file, allowedTypes = [], allowedExtensions = []) {
  if (!file || (!allowedTypes.length && !allowedExtensions.length)) return true;
  const type = (file.type || "").toLowerCase();
  const name = (file.name || "").toLowerCase();
  return allowedTypes.some((allowed) => {
    const clean = allowed.toLowerCase();
    return clean.endsWith("/*") ? type.startsWith(clean.slice(0, -1)) : type === clean;
  }) || allowedExtensions.some((extension) => name.endsWith(extension.toLowerCase()));
}

function fileSizeLabel(bytes = 0) {
  const mb = Number(bytes || 0) / (1024 * 1024);
  return (Math.round(mb * 10) / 10) + " MB";
}

function isCompressibleImageFile(file) {
  if (!file) return false;
  const type = String(file.type || "").toLowerCase();
  const name = String(file.name || "").toLowerCase();
  return COMPRESSIBLE_IMAGE_TYPES.includes(type) || COMPRESSIBLE_IMAGE_EXTENSIONS.some((extension) => name.endsWith(extension));
}

function sanitizedUploadBaseName(originalName = "image") {
  const clean = String(originalName || "image").split(/[\\\\/]/).pop().replace(/\\.[^.]*$/, "").replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^_+|_+$/g, "");
  return clean || "image";
}

function optimizedImageFileName(originalName = "image", suffix = "photo") {
  const safeSuffix = String(suffix || "photo").replace(/[^a-zA-Z0-9_-]+/g, "-") || "photo";
  return sanitizedUploadBaseName(originalName) + "-" + safeSuffix + ".jpg";
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    if (!canvas?.toBlob) {
      reject(new Error("This browser cannot prepare image uploads."));
      return;
    }
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The image could not be compressed for upload."));
    }, type, quality);
  });
}

function fileFromBlob(blob, name, type, lastModified) {
  try {
    return new File([blob], name, { type, lastModified });
  } catch (error) {
    blob.name = name;
    blob.lastModified = lastModified;
    return blob;
  }
}

async function decodeImageForCanvas(file) {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        close: () => {
          if (typeof bitmap.close === "function") bitmap.close();
        },
      };
    } catch (error) {
      // Fall back to an HTMLImageElement below for browsers that reject bitmap options.
    }
  }
  if (!globalThis.URL?.createObjectURL) throw new Error("This browser cannot read image uploads.");
  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("The image could not be decoded for upload."));
      img.src = objectUrl;
    });
    return {
      source: image,
      width: image.naturalWidth || image.width,
      height: image.naturalHeight || image.height,
      close: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (error) {
    URL.revokeObjectURL(objectUrl);
    throw error;
  }
}

async function optimizeImageUploadFile(file, presetName = "generalPhoto") {
  const preset = IMAGE_OPTIMIZATION_PRESETS[presetName] || IMAGE_OPTIMIZATION_PRESETS.generalPhoto;
  const decoded = await decodeImageForCanvas(file);
  let canvas = null;
  try {
    const sourceWidth = Number(decoded.width || 0);
    const sourceHeight = Number(decoded.height || 0);
    if (!sourceWidth || !sourceHeight) throw new Error("The image size could not be read.");
    const sourceLongEdge = Math.max(sourceWidth, sourceHeight);
    const scale = Math.min(1, preset.maxLongEdge / sourceLongEdge);
    const width = Math.max(1, Math.round(sourceWidth * scale));
    const height = Math.max(1, Math.round(sourceHeight * scale));
    canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser cannot prepare image uploads.");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(decoded.source, 0, 0, width, height);
    let quality = preset.initialQuality;
    let blob = await canvasToBlob(canvas, IMAGE_OPTIMIZATION_OUTPUT_TYPE, quality);
    while (blob.size > preset.targetBytes && quality > preset.minQuality) {
      quality = Math.max(preset.minQuality, Math.round((quality - IMAGE_OPTIMIZATION_QUALITY_STEP) * 100) / 100);
      blob = await canvasToBlob(canvas, IMAGE_OPTIMIZATION_OUTPUT_TYPE, quality);
    }
    const compressedName = optimizedImageFileName(file.name || "image", preset.suffix);
    const compressedFile = fileFromBlob(blob, compressedName, IMAGE_OPTIMIZATION_OUTPUT_TYPE, Date.now());
    return {
      file: compressedFile,
      optimized: true,
      metadata: {
        originalName: file.name || "",
        originalType: file.type || "",
        originalSize: file.size || 0,
        compressedName,
        compressedType: IMAGE_OPTIMIZATION_OUTPUT_TYPE,
        compressedSize: blob.size || 0,
        sourceWidth,
        sourceHeight,
        width,
        height,
        compressionPreset: presetName,
        compressionQuality: quality,
        optimized: true,
      },
    };
  } finally {
    if (typeof decoded.close === "function") decoded.close();
    if (canvas) {
      canvas.width = 1;
      canvas.height = 1;
    }
  }
}

async function prepareFileForUpload(file, options = {}) {
  if (!file) return { file, optimized: false, metadata: {} };
  if (options.optimizeImages === false || !isCompressibleImageFile(file)) return { file, optimized: false, metadata: {} };
  if ((file.size || 0) > MAX_IMAGE_SOURCE_UPLOAD_BYTES) {
    throw new Error("Image files must be " + MAX_IMAGE_SOURCE_UPLOAD_MB + " MB or smaller before optimization.");
  }
  try {
    return await optimizeImageUploadFile(file, options.imagePreset || "generalPhoto");
  } catch (error) {
    return {
      file,
      optimized: false,
      metadata: {
        originalName: file.name || "",
        originalType: file.type || "",
        originalSize: file.size || 0,
        compressionPreset: options.imagePreset || "generalPhoto",
        optimized: false,
        optimizationError: error.message || "Image optimization failed.",
      },
    };
  }
}

function dogPhotoElements(kind) {
  const map = {
    owned: {
      input: "#ownedDogPhotoInput",
      img: "#ownedDogPhotoPreview",
      caption: "#ownedDogPhotoName",
      initials: "#ownedDogPhotoInitials",
      form: "#ourDogForm",
      nameKey: "callName",
      fallback: "New dog",
    },
    boarding: {
      input: "#boardingDogPhotoInput",
      img: "#boardingDogPhotoPreview",
      caption: "#boardingDogPhotoName",
      initials: "#boardingDogPhotoInitials",
      form: "#boardingDogForm",
      nameKey: "dogName",
      fallback: "New boarding dog",
    },
    customer: {
      input: "#customerDogPhotoInput",
      img: "#customerDogPhotoPreview",
      caption: "#customerDogPhotoName",
      initials: "#customerDogPhotoInitials",
      form: "#customerDogForm",
      nameKey: "dogName",
      fallback: "New dog",
    },
  };
  return map[kind];
}

function resetSelectedDogPhoto(kind, record = {}) {
  const elements = dogPhotoElements(kind);
  if (!elements) return;
  const input = $(elements.input);
  if (input) input.value = "";
  selectedDogPhotos[kind] = null;
  setDogPhoto(kind, record);
}

async function uploadFileToSupabase(file, folder) {
  if (!supabaseClient || !file) return { url: "", error: "No Supabase connection or file selected." };
  const userId = currentDbUserId();
  if (!userId) return { url: "", error: "Sign in before uploading files." };
  const safeName = String(file.name || "upload.bin").replace(/[^a-zA-Z0-9._-]/g, "_");
  const safeFolder = String(folder || "uploads").replace(/[^a-zA-Z0-9/_-]/g, "-").replace(/^\\/+|\\/+$/g, "");
  const path = \`users/\${userId}/\${safeFolder}/\${Date.now()}-\${safeName}\`;
  try {
    const { data, error } = await supabaseClient.storage.from(MEDIA_BUCKET).upload(path, file, {
      upsert: false,
      contentType: file.type || "application/octet-stream",
    });
    if (error) return { url: "", error: error.message, storagePath: "" };
    if (MEDIA_UPLOADS_ARE_PRIVATE) return { url: "", error: "", storagePath: data.path };
    const { data: urlData } = supabaseClient.storage.from(MEDIA_BUCKET).getPublicUrl(data.path);
    return { url: urlData?.publicUrl || "", error: "", storagePath: data.path };
  } catch (error) {
    return { url: "", error: friendlyNetworkError(error), storagePath: "" };
  }
}

async function uploadDogPhotoToSupabase(file, dogId) {
  if (!file) return { url: "", error: "" };
  if (!isSupportedDogPhoto(file)) return { url: "", error: "Only JPG, PNG, or WebP profile photos can be uploaded." };
  if (!supabaseClient) return { url: "", error: "The database connection is not available for photo upload." };
  const safeDogId = String(dogId || uid("dog")).replace(/[^a-z0-9_-]/gi, "-");
  let prepared;
  try {
    prepared = await prepareFileForUpload(file, { imagePreset: "profilePhoto" });
  } catch (error) {
    return { url: "", error: error.message || "The profile photo could not be prepared.", storagePath: "" };
  }
  const uploadFile = prepared.file || file;
  if ((uploadFile.size || 0) > MAX_MEDIA_UPLOAD_BYTES) {
    return { url: "", error: "Profile photos must be " + MAX_MEDIA_UPLOAD_MB + " MB or smaller after optimization.", storagePath: "", mediaMeta: prepared.metadata || {}, optimized: prepared.optimized };
  }
  const { url, error, storagePath } = await uploadFileToSupabase(uploadFile, \`dog-photos/\${safeDogId}\`);
  return { url, error, storagePath, mediaMeta: prepared.metadata || {}, compression: prepared.metadata || {}, optimized: prepared.optimized };
}

async function durableDogPhoto(kind, existing, formData, photoInput, dogId) {
  const file = selectedPhotoFor(kind, photoInput);
  if (file) {
    const { url, error, storagePath, mediaMeta } = await uploadDogPhotoToSupabase(file, dogId);
    if (url || storagePath) return { profilePhotoUrl: url || "", profilePhotoPath: storagePath || "", profilePhotoData: "", profilePhotoMeta: mediaMeta || {}, photoError: "" };
    resetSelectedDogPhoto(kind, {});
    return { profilePhotoUrl: "", profilePhotoPath: "", profilePhotoData: "", photoError: error || "The profile photo could not be uploaded." };
  }
  if (formData.profilePhotoUrl) {
    return { profilePhotoUrl: formData.profilePhotoUrl, profilePhotoPath: formData.profilePhotoPath || existing.profilePhotoPath || "", profilePhotoData: "", profilePhotoMeta: existing.profilePhotoMeta || {}, photoError: "" };
  }
  if (existing.profilePhotoUrl || existing.profilePhotoPath || existing.profilePhotoData) {
    return { profilePhotoUrl: existing.profilePhotoUrl || "", profilePhotoPath: existing.profilePhotoPath || "", profilePhotoData: existing.profilePhotoData || "", profilePhotoMeta: existing.profilePhotoMeta || {}, photoError: "" };
  }
  return { profilePhotoUrl: "", profilePhotoPath: "", profilePhotoData: "", profilePhotoMeta: existing.profilePhotoMeta || {}, photoError: "" };
}

function uploadFailureMediaRecord(file, now, note, metadata = {}) {
  return {
    id: uid("media"),
    name: file?.name || "Upload",
    originalName: file?.name || "",
    type: file?.type || "application/octet-stream",
    originalType: file?.type || "",
    size: file?.size || 0,
    originalSize: file?.size || 0,
    savedAt: now,
    url: "",
    storagePath: "",
    dataUrl: "",
    optimized: false,
    compression: metadata,
    note,
  };
}

async function uploadMediaFiles(input, folder, options = {}) {
  const allowedTypes = options.allowedTypes || [];
  const allowedExtensions = options.allowedExtensions || [];
  const label = options.label || "file";
  const maxBytes = Number(options.maxBytes || MAX_MEDIA_UPLOAD_BYTES);
  const imagePreset = options.imagePreset || "generalPhoto";
  const optimizeImages = options.optimizeImages !== false;
  const files = [...(input?.files || [])];
  if (!files.length) return [];
  const acceptedFiles = files.filter((file) => fileMatchesTypes(file, allowedTypes, allowedExtensions));
  const rejectedCount = files.length - acceptedFiles.length;
  if (rejectedCount) {
    showToast(\`\${rejectedCount} \${label}\${rejectedCount > 1 ? "s were" : " was"} skipped because the file type is not supported.\`);
  }
  if (!acceptedFiles.length) return [];
  const now = new Date().toISOString();
  if (!supabaseClient || !currentDbUserId()) {
    showToast("Sign in to upload files to the database.");
    return [];
  }
  showToast(\`Uploading \${acceptedFiles.length} file\${acceptedFiles.length > 1 ? "s" : ""}...\`);
  const results = await Promise.all(
    acceptedFiles.map(async (file) => {
      let prepared;
      try {
        prepared = await prepareFileForUpload(file, { imagePreset, optimizeImages });
      } catch (error) {
        return uploadFailureMediaRecord(file, now, "Not uploaded. " + (error.message || "The file could not be prepared."));
      }
      const uploadFile = prepared.file || file;
      if ((uploadFile.size || 0) > maxBytes) {
        return uploadFailureMediaRecord(file, now, "Not uploaded. Maximum upload size is " + fileSizeLabel(maxBytes) + ".", prepared.metadata || {});
      }
      const { url, error, storagePath } = await uploadFileToSupabase(uploadFile, folder);
      const optimizationNote = prepared.metadata?.optimizationError ? "Uploaded original. Image optimization skipped: " + prepared.metadata.optimizationError : "";
      return {
        id: uid("media"),
        name: uploadFile.name || file.name,
        originalName: file.name || "",
        type: uploadFile.type || file.type || "application/octet-stream",
        originalType: file.type || "",
        size: uploadFile.size || 0,
        originalSize: file.size || 0,
        savedAt: now,
        url,
        storagePath: storagePath || "",
        dataUrl: "",
        optimized: Boolean(prepared.optimized),
        compression: prepared.metadata || {},
        note: error ? \`Upload failed: \${error}\` : optimizationNote,
      };
    }),
  );
  if (results.some((item) => item.note)) showToast("One or more files could not be uploaded or optimized.");
  return results.filter((item) => item.url || item.storagePath || item.dataUrl || item.note);
}

async function uploadVaccinationFiles(input, dogId) {
  const safeDogId = String(dogId || uid("dog")).replace(/[^a-z0-9_-]/gi, "-");
  return uploadMediaFiles(input, \`vaccination-records/\${safeDogId}\`, {
    allowedTypes: VACCINATION_UPLOAD_TYPES,
    allowedExtensions: [".pdf", ".png", ".jpg", ".jpeg", ".webp"],
    imagePreset: "documentScan",
    maxBytes: MAX_DOCUMENT_UPLOAD_BYTES,
    label: "vaccination record",
  });
}

async function uploadOwnedDogDocumentFiles(input, dogId) {
  const safeDogId = String(dogId || uid("dog")).replace(/[^a-z0-9_-]/gi, "-");
  return uploadMediaFiles(input, \`owned-dog-documents/\${safeDogId}\`, {
    allowedTypes: DOG_DOCUMENT_UPLOAD_TYPES,
    allowedExtensions: [".pdf", ".png", ".jpg", ".jpeg", ".webp", ".doc", ".docx"],
    imagePreset: "documentScan",
    maxBytes: MAX_DOCUMENT_UPLOAD_BYTES,
    label: "dog document",
  });
}

async function uploadBoardingDogDocumentFiles(input, dogId) {
  const safeDogId = String(dogId || uid("dog")).replace(/[^a-z0-9_-]/gi, "-");
  return uploadMediaFiles(input, \`boarding-dog-documents/\${safeDogId}\`, {
    allowedTypes: DOG_DOCUMENT_UPLOAD_TYPES,
    allowedExtensions: [".pdf", ".png", ".jpg", ".jpeg", ".webp", ".doc", ".docx"],
    imagePreset: "documentScan",
    maxBytes: MAX_DOCUMENT_UPLOAD_BYTES,
    label: "boarding dog file",
  });
}

function setDogPhoto(kind, record) {
  const elements = dogPhotoElements(kind);
  if (!elements) return;
  const img = $(elements.img);
  const caption = $(elements.caption);
  const initials = $(elements.initials);
  const name = record[elements.nameKey] || record.showName || "";
  const photo = profilePhotoDirectSource(record);
  const storagePath = profilePhotoStoragePath(record);
  img.dataset.profilePhotoPath = storagePath || "";
  img.dataset.storagePath = storagePath || "";
  img.dataset.sourceRecordId = record.id || "";
  img.dataset.sourceRecordType = record.type || (kind === "owned" ? "ownedDog" : kind === "boarding" ? "boardingDog" : kind === "customer" ? "customerDog" : "");
  img.dataset.src = photo || "";
  if (photo) {
    img.src = photo;
    img.hidden = false;
    initials.hidden = true;
  } else if (storagePath) {
    img.removeAttribute("src");
    img.hidden = true;
    initials.hidden = false;
    hydrateProfilePhotoElement(img, initials);
  } else {
    img.removeAttribute("src");
    img.hidden = true;
    initials.hidden = false;
  }
  initials.textContent = avatarText(name);
  caption.textContent = name || elements.fallback;
  if (kind === "boarding") {
    const owner = record.ownerName || record.ownerEmail || record.customerEmail || "Owner not assigned";
    const displayStatus = boardingDisplayStatus(record);
    const status = record.id ? \` | \${displayStatus}\` : "";
    const location = record.id && displayStatus === "In Kennel" ? \` | \${boardingKennelLocationLabel(record)}\` : "";
    const ownerText = $("#boardingDogHeaderOwner");
    if (ownerText) ownerText.textContent = \`\${owner}\${status}\${location}\`;
  }
}

async function previewSelectedDogPhoto(kind) {
  const elements = dogPhotoElements(kind);
  if (!elements) return;
  const input = $(elements.input);
  const img = $(elements.img);
  const initials = $(elements.initials);
  const file = input.files?.[0];
  if (!file) return;
  if (!isSupportedDogPhoto(file)) {
    resetSelectedDogPhoto(kind, {});
    showDetailDialog("Photo Not Uploaded", "<p>Please choose a JPG, PNG, or WebP file for the dog profile photo.</p>");
    return;
  }
  selectedDogPhotos[kind] = { file, previewDataUrl: "" };
  const objectUrl = URL.createObjectURL(file);
  img.onload = () => URL.revokeObjectURL(objectUrl);
  img.src = objectUrl;
  img.hidden = false;
  initials.hidden = true;
  const formEl = $(elements.form);
  if (formEl?.elements?.profilePhotoUrl) clearFieldError(formEl.elements.profilePhotoUrl);
}

function dogPhotoRecord(kind) {
  if (kind === "owned") return activeOwnedDog();
  if (kind === "boarding") return activeBoardingDog();
  if (kind === "customer") {
    const id = $("#customerDogId")?.value || "";
    return readRecords("customerDog").find((record) => record.id === id) || {};
  }
  return {};
}

function handleDogPhotoClick(kind) {
  const elements = dogPhotoElements(kind);
  if (!elements) return;
  const formEl = $(elements.form);
  const input = $(elements.input);
  const record = dogPhotoRecord(kind) || {};
  const photo = profilePhotoDirectSource(record) || selectedDogPhotos[kind]?.previewDataUrl || $(elements.img)?.src || "";
  const locked = formEl?.classList.contains("is-readonly");
  if (locked && profilePhotoHasSource(record)) {
    openDogProfilePhoto(record, kind === "owned" ? "ownedDog" : kind === "boarding" ? "boardingDog" : "customerDog");
    return;
  }
  if (locked && photo) {
    showMediaDialog(
      photo,
      "image/jpeg",
      \`\${record[elements.nameKey] || record.showName || "Dog"} profile photo\`,
      kind === "owned" && record.id ? { type: "ownedDogPhoto", id: record.id } : null,
    );
    return;
  }
  input?.click();
}

function avatarText(name = "") {
  const clean = name.trim();
  if (!clean) return "Dog";
  return clean
    .split(/\\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

var toastHideTimer = 0;

function popupFeedbackIsError(message = "") {
  return /\b(error|failed?|failure|could not|cannot|can't|not allowed|not found|invalid|missing|required|choose|enter|fix|sign in|admin access|try again|timed out|too long)\b/i.test(String(message || ""));
}

function activePopupFeedbackHost() {
  const popupSelector = [
    "dialog[open]",
    ".boarding-dog-modal:not([hidden])",
    ".owned-dog-modal:not([hidden])",
    ".service-modal:not([hidden])",
    ".customer-dog-modal:not([hidden])",
    ".customer-request-modal:not([hidden])",
  ].join(", ");
  const focusedPopup = document.activeElement?.closest?.(popupSelector);
  if (focusedPopup) return focusedPopup;
  const openDialogs = $$("dialog[open]");
  if (openDialogs.length) return openDialogs[openDialogs.length - 1];
  const openPopups = $$(popupSelector);
  return openPopups[openPopups.length - 1] || null;
}

function clearPopupFeedback(host = null) {
  const feedback = host?.querySelector?.(":scope > .popup-feedback");
  if (!feedback) return;
  window.clearTimeout(Number(feedback.dataset.hideTimer || 0));
  feedback.remove();
}

function showPopupFeedback(message = "") {
  const host = activePopupFeedbackHost();
  if (!host || !message) return null;
  let feedback = host.querySelector(":scope > .popup-feedback");
  if (!feedback) {
    feedback = document.createElement("div");
    feedback.className = "popup-feedback";
    const anchor = host.querySelector(":scope > .dialog-header, :scope > .section-heading");
    if (anchor) anchor.insertAdjacentElement("afterend", feedback);
    else host.prepend(feedback);
    if (host.matches?.("dialog")) {
      host.addEventListener("close", () => clearPopupFeedback(host), { once: true });
    } else {
      const hiddenObserver = new MutationObserver(() => {
        if (!host.hidden) return;
        clearPopupFeedback(host);
        hiddenObserver.disconnect();
      });
      hiddenObserver.observe(host, { attributes: true, attributeFilter: ["hidden"] });
    }
  }
  window.clearTimeout(Number(feedback.dataset.hideTimer || 0));
  const isError = popupFeedbackIsError(message);
  const isDialogOverlay = host.matches?.("dialog");
  feedback.textContent = message;
  feedback.classList.toggle("is-error", isError);
  feedback.classList.toggle("is-dialog-overlay", isDialogOverlay);
  if (isDialogOverlay) feedback.style.top = String(host.scrollTop + 16) + "px";
  else feedback.style.removeProperty("top");
  feedback.setAttribute("role", isError ? "alert" : "status");
  feedback.setAttribute("aria-live", isError ? "assertive" : "polite");
  delete feedback.dataset.hideTimer;
  if (!isError) {
    feedback.dataset.hideTimer = String(window.setTimeout(() => feedback.remove(), 4200));
  }
  return feedback;
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  window.clearTimeout(toastHideTimer);
  toast.textContent = message;
  toast.setAttribute("role", popupFeedbackIsError(message) ? "alert" : "status");
  toast.setAttribute("aria-live", popupFeedbackIsError(message) ? "assertive" : "polite");
  if (typeof toast.showPopover === "function") {
    toast.setAttribute("popover", "manual");
    if (toast.matches(":popover-open")) toast.hidePopover();
    toast.showPopover();
  }
  toast.classList.add("is-visible");
  showPopupFeedback(message);
  toastHideTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    if (typeof toast.hidePopover === "function" && toast.matches(":popover-open")) toast.hidePopover();
  }, 6000);
}

function friendlyNetworkError(error) {
  const raw = String(error?.message || error || "").trim();
  if (!raw) return "Network request failed. Check your connection and try again.";
  if (error?.code === "REMOTE_REQUEST_TIMEOUT" || /aborted|aborterror|timeout|timed out|too long/i.test(raw)) {
    return "The request took too long. Check the connection and try again.";
  }
  if (/failed to fetch|networkerror|load failed|network request failed/i.test(raw)) {
    return "Network request failed. Check your connection, refresh the app, and try again.";
  }
  return raw;
}

function setButtonLoading(button, loading, loadingText = "Saving...") {
  if (!button) return;
  if (loading) {
    if (!button.dataset.originalText) button.dataset.originalText = button.textContent || "";
    button.disabled = true;
    button.classList.add("is-loading");
    button.setAttribute("aria-busy", "true");
    button.textContent = loadingText;
    return;
  }
  button.disabled = false;
  button.classList.remove("is-loading");
  button.removeAttribute("aria-busy");
  if (button.dataset.originalText) {
    button.textContent = button.dataset.originalText;
    delete button.dataset.originalText;
  }
}

async function runPopupOperation(button, loadingText, operation, errorPrefix = "Action could not be completed") {
  setButtonLoading(button, true, loadingText);
  try {
    return await operation();
  } catch (error) {
    console.error(errorPrefix, error);
    showToast(errorPrefix + ": " + friendlyNetworkError(error));
    return null;
  } finally {
    if (button?.isConnected) setButtonLoading(button, false);
  }
}

function setOwnerUpdateSubmitState(formEl, state = "", message = "") {
  if (!formEl) return;
  const saving = state === "saving";
  formEl.dataset.ownerUpdateSubmitting = saving ? "true" : "";
  formEl.setAttribute("aria-busy", saving ? "true" : "false");
  const submitButton = formEl.querySelector("[data-owner-update-submit-button]") || formEl.querySelector('button[type="submit"]');
  setButtonLoading(submitButton, saving, "Saving update...");
  formEl.querySelectorAll("button").forEach((button) => {
    if (button !== submitButton) button.disabled = saving;
  });
  const status = formEl.querySelector("[data-owner-update-submit-status]");
  if (status) {
    status.textContent = message;
    status.className = ["form-submit-status owner-update-submit-status", state ? "is-" + state : ""].filter(Boolean).join(" ");
  }
}

function setOwnedDogSaveStatus(message = "", state = "") {
  const status = $("#ownedDogSaveStatus");
  if (!status) return;
  status.textContent = message;
  status.classList.toggle("is-error", state === "error");
  status.classList.toggle("is-success", state === "success");
  status.classList.toggle("is-saving", state === "saving");
}

function setOwnedDogSubmitting(formEl, submitting, message = "") {
  const saveButton = $("#ownedDogSaveButton");
  formEl.dataset.ownedDogSubmitting = submitting ? "true" : "";
  formEl.setAttribute("aria-busy", submitting ? "true" : "false");
  setButtonLoading(saveButton, submitting, "Saving...");
  if (submitting || message) setOwnedDogSaveStatus(message, submitting ? "saving" : "");
  ["deleteOwnedDogButton", "archiveOwnedDogButton", "cancelOwnedDogEdit"].forEach((id) => {
    const button = $("#" + id);
    if (button) button.disabled = submitting;
  });
}

function setBoardingDogSaveStatus(message = "", state = "") {
  const status = $("#boardingDogSaveStatus");
  if (!status) return;
  status.textContent = message;
  status.classList.toggle("is-error", state === "error");
  status.classList.toggle("is-success", state === "success");
  status.classList.toggle("is-saving", state === "saving");
}

function setBoardingDogSubmitting(formEl, submitting, message = "") {
  const saveButton = $("#boardingDogSaveButton");
  formEl.dataset.boardingDogSubmitting = submitting ? "true" : "";
  formEl.setAttribute("aria-busy", submitting ? "true" : "false");
  setButtonLoading(saveButton, submitting, "Saving...");
  if (submitting || message) setBoardingDogSaveStatus(message, submitting ? "saving" : "");
  ["deleteBoardingDogButton", "cancelBoardingDogEdit", "closeBoardingDogDialogButton"].forEach((id) => {
    const button = $("#" + id);
    if (button) button.disabled = submitting;
  });
}

// Extracted to js/auth.js: setHelper


function stopAutoSync() {
  stopSyncFreshnessLabelRefresh();
  if (syncIntervalId) {
    window.clearInterval(syncIntervalId);
    syncIntervalId = null;
  }
  if (realtimeRenderTimer) {
    window.clearTimeout(realtimeRenderTimer);
    realtimeRenderTimer = null;
  }
  if (realtimeReconnectTimer) {
    window.clearTimeout(realtimeReconnectTimer);
    realtimeReconnectTimer = null;
  }
  realtimePendingTypes.clear();
  autoSyncIdentityKey = "";
  if (realtimeChannel && supabaseClient?.removeChannel) {
    const channel = realtimeChannel;
    realtimeChannel = null;
    const removeResult = supabaseClient.removeChannel(channel);
    if (removeResult?.catch) removeResult.catch((error) => console.warn("Realtime channel cleanup failed.", error));
    return;
  }
  realtimeChannel = null;
}

function autoSyncIdentityForCurrentUser() {
  return currentDbUserId() || normalizeEmail(currentUser?.email || helperEmail?.value || "staff");
}

// Extracted to js/auth.js: clearLocalAppSession


// Extracted to js/settings.js: impersonationUserFromSettings


function isImpersonating() {
  return Boolean(impersonationSession?.admin?.key && currentUser?.authProvider === "admin-impersonation");
}

function startUserImpersonation(user = {}) {
  const adminKey = typeof accountSessionKey === "function"
    ? accountSessionKey(currentUser)
    : (currentUser?.key || currentUser?.authId || currentUser?.id || normalizeEmail(currentUser?.email || ""));
  if (currentRole() !== "admin" || !adminKey) {
    showToast("Only admins can impersonate users.");
    return;
  }
  if (!user?.id) {
    showToast("Save the user before impersonating.");
    return;
  }
  const admin = {
    ...currentUser,
    key: adminKey,
    role: roleForAccount(currentUser) || currentUser.role || "admin",
  };
  const target = impersonationUserFromSettings(user);
  impersonationSession = {
    admin,
    target,
    returnPage: activePageId() || "settingsUsersPage",
    startedAt: new Date().toISOString(),
  };
  safeLocalStorageSetItem(stateKeys.impersonation, JSON.stringify(impersonationSession), { quiet: true });
  $("#detailDialog")?.close();
  setHelper(target, { switchAfterLogin: false, persistSession: false });
  switchPage(defaultPageForRole(target.role));
  showToast(\`Viewing the app as \${target.name || target.email || "selected user"}.\`);
}

function stopUserImpersonation() {
  if (!isImpersonating()) return false;
  const session = impersonationSession;
  impersonationSession = null;
  localStorage.removeItem(stateKeys.impersonation);
  const admin = {
    ...session.admin,
    role: roleForAccount(session.admin) || session.admin?.role || "admin",
  };
  setHelper(admin, { switchAfterLogin: false });
  switchPage(session.returnPage || "settingsUsersPage");
  showToast("Admin session restored.");
  return true;
}

async function clearHelper() {
  if (stopUserImpersonation()) return;
  suppressAuthSyncUntil = Date.now() + 10000;
  const client = supabaseClient;
  clearLocalAppSession({ switchToLogin: true });
  if (client) {
    const { error } = await client.auth.signOut();
    if (error) showToast(\`Logout could not finish with Supabase: \${error.message}\`);
  }
  clearLocalAppSession({ switchToLogin: true });
  suppressAuthSyncUntil = 0;
}

function updateHeaderUser() {
  const impersonating = isImpersonating();
  headerUserName.textContent = impersonating ? \`Impersonating \${currentUser?.name || currentUser?.email || "user"}\` : currentUser?.name || "Not signed in";
  modeLabel.textContent = currentUser ? (impersonating ? \`Admin view as \${roleLabel(currentUser.role)}\` : localTestMode ? "Local test mode" : \`\${roleLabel(currentUser.role)} account\`) : "Sign in to continue";
  headerLogoutButton.hidden = !currentUser;
  if (clearLocalCacheButton) clearLocalCacheButton.hidden = !currentUser;
  headerLogoutButton.textContent = impersonating ? "Stop Impersonation" : "Log out";
  headerLogoutButton.classList.toggle("stop-impersonation-button", impersonating);
  document.body.classList.toggle("role-helper", currentRole() === "helper" || currentRole() === "staff");
  document.body.classList.toggle("role-admin", currentRole() === "admin");
  document.body.classList.toggle("role-customer", currentRole() === "customer");
  document.body.classList.toggle("is-impersonating", impersonating);
  renderNotifications();
}

// Extracted to js/auth.js: helperIsLoggedIn


// Extracted to js/auth.js: currentRole


function staffIdentity() {
  return {
    name: currentUser?.name || helperName?.value || "Unknown staff",
    email: currentUser?.email || helperEmail?.value || "",
  };
}

function normalizePageId(pageId = "") {
  if (pageId === "maintenancePage") return "requestsPage";
  return pageId === "settingsPage" ? "settingsUsersPage" : pageId;
}

function navigationButtonForPage(pageId) {
  return $(\`.side-nav .nav-button[data-page="\${normalizePageId(pageId)}"]\`);
}

// Extracted to js/auth.js: pageAllowed


function pageIdFromHash() {
  const raw = normalizePageId(decodeURIComponent(window.location.hash || "").replace(/^#/, "").trim());
  if (!raw) return "";
  const page = document.getElementById(raw);
  return page?.classList.contains("page-view") ? raw : "";
}

// Extracted to js/auth.js: defaultPageForRole


function rememberedPageForRole(role = currentRole()) {
  const fallback = defaultPageForRole(role);
  return [pageIdFromHash(), localStorage.getItem(stateKeys.lastPage), fallback].find((pageId) => pageId && pageAllowed(pageId)) || fallback;
}

function activePageId() {
  return $(".page-view.is-active")?.id || "loginPage";
}

function pageUrlForHistory(pageId = activePageId()) {
  const normalized = normalizePageId(pageId);
  const hash = normalized && normalized !== "loginPage" ? \`#\${encodeURIComponent(normalized)}\` : "";
  return \`\${window.location.pathname}\${window.location.search}\${hash}\`;
}

function appHistoryState(pageId = activePageId(), surface = "") {
  return { snuggleStay: true, pageId: normalizePageId(pageId), surface };
}

function updateAppPageHistory(pageId = activePageId(), mode = "replace") {
  if (mode === "none" || appHistoryNavigationInProgress) return;
  const normalized = normalizePageId(pageId);
  const state = appHistoryState(normalized);
  const url = pageUrlForHistory(normalized);
  try {
    appSurfaceHistoryStack = [];
    if (mode === "push" && window.location.href !== new URL(url, window.location.href).href) {
      window.history.pushState(state, document.title, url);
    } else {
      window.history.replaceState(state, document.title, url);
    }
  } catch (error) {
    console.warn("Could not update app navigation history.", error);
  }
}

function pushAppSurfaceHistory(surface = "") {
  if (!surface || !appInitialized || appHistoryNavigationInProgress) return;
  const pageId = activePageId();
  const currentState = window.history.state || {};
  if (currentState.snuggleStay && currentState.pageId === pageId && currentState.surface === surface) return;
  try {
    window.history.pushState(appHistoryState(pageId, surface), document.title, pageUrlForHistory(pageId));
    appSurfaceHistoryStack.push(surface);
  } catch (error) {
    console.warn("Could not add app panel history.", error);
  }
}

function removeAppSurfaceFromStack(surface = "") {
  const index = surface ? appSurfaceHistoryStack.lastIndexOf(surface) : appSurfaceHistoryStack.length - 1;
  if (index >= 0) appSurfaceHistoryStack.splice(index, 1);
}

function closeAppSurfaceFromUi(surface = "", closeFallback = null) {
  if (!surface || appHistoryNavigationInProgress) {
    if (typeof closeFallback === "function") closeFallback();
    return;
  }
  const currentState = window.history.state || {};
  if (currentState.snuggleStay && currentState.surface === surface && appSurfaceHistoryStack.includes(surface)) {
    window.history.back();
    return;
  }
  removeAppSurfaceFromStack(surface);
  if (typeof closeFallback === "function") closeFallback();
}

function closeTopAppSurfaceFromHistory() {
  const mobileMoreSheet = $("#mobileMoreSheet");
  if (mobileMoreSheet && !mobileMoreSheet.hidden) {
    setMobileMoreOpen(false);
    return true;
  }
  const mediaDialog = $("#mediaDialog");
  if (mediaDialog?.open) {
    mediaDialog.close();
    return true;
  }
  const detailDialog = $("#detailDialog");
  if (detailDialog?.open) {
    if ($("#customerDogForm")?.parentElement?.id === "customerDogPopupMount") closeCustomerDogModal();
    else detailDialog.close();
    return true;
  }
  const bookingDialog = $("#bookingConfirmDialog");
  if (bookingDialog?.open) {
    bookingDialog.close();
    return true;
  }
  const ownedDogDetail = $("#ownedDogDetail");
  if (ownedDogDetail && !ownedDogDetail.hidden) {
    closeOwnedDogModal();
    return true;
  }
  const boardingDogDetail = $("#boardingDogDetail");
  if (boardingDogDetail && !boardingDogDetail.hidden) {
    closeBoardingDogModal();
    return true;
  }
  const serviceEditorPanel = $("#serviceEditorPanel");
  if (serviceEditorPanel && !serviceEditorPanel.hidden) {
    serviceEditorPanel.hidden = true;
    return true;
  }
  if (activePageId() === "taskSchedulerPage" && typeof taskSchedulerPanelOpen !== "undefined" && taskSchedulerPanelOpen && typeof closeTaskSchedulerPanel === "function") {
    closeTaskSchedulerPanel();
    return true;
  }
  return false;
}

function handleAppHistoryPopState() {
  if (appSurfaceHistoryStack.length) {
    appSurfaceHistoryStack.pop();
    if (closeTopAppSurfaceFromHistory()) return;
  }
  const nextPage = pageIdFromHash() || (helperIsLoggedIn() ? defaultPageForRole(currentRole()) : "loginPage");
  appHistoryNavigationInProgress = true;
  try {
    switchPage(nextPage, { history: "none", scroll: false });
  } finally {
    appHistoryNavigationInProgress = false;
  }
}

function navigationPageEntries() {
  return $$(".side-nav .nav-button[data-page]:not([data-settings-root])").map((button) => ({
    label: button.textContent.trim(),
    pageId: button.dataset.page,
  }));
}

function mobileMoreEntries() {
  if (!helperIsLoggedIn()) return [];
  const role = currentRole();
  const configured = mobileMoreMenuItems
    .filter((entry) => entry.pageId && !mobilePrimaryPageSet.has(entry.pageId) && pageAllowed(entry.pageId) && (!entry.roles?.length || entry.roles.includes(role)));
  const configuredIds = new Set(configured.map((entry) => entry.pageId));
  const remainingNavEntries = navigationPageEntries()
    .filter((entry) => entry.pageId && entry.pageId !== "loginPage" && !mobilePrimaryPageSet.has(entry.pageId) && !configuredIds.has(entry.pageId) && pageAllowed(entry.pageId));
  return [...configured, ...remainingNavEntries];
}

function mobileMoreHasContent() {
  return helperIsLoggedIn();
}

function renderMobileThemeMenu() {
  return "";
}

function renderMobileMoreMenu() {
  const list = $("#mobileMoreMenuList");
  if (!list) return;
  const currentPage = activePageId();
  const entries = mobileMoreEntries();
  const pageItems = entries.length
    ? entries
        .map(
          (entry) => {
            const active = entry.pageId === currentPage;
            return \`<button type="button" class="mobile-more-menu-item mobile-more-item \${active ? "is-active" : ""}" data-page="\${escapeHtml(entry.pageId)}"\${active ? ' aria-current="page"' : ""}>\${escapeHtml(entry.label)}</button>\`;
          },
        )
        .join("")
    : "";
  list.innerHTML = pageItems + renderMobileThemeMenu();
  updateThemeMenuState();
}

function setMobileMoreOpen(open) {
  const sheet = $("#mobileMoreSheet");
  const backdrop = $("#mobileMoreBackdrop");
  const button = $("#mobileMoreButton");
  if (!sheet || !backdrop || !button) return;
  const shouldOpen = Boolean(open && mobileMoreHasContent());
  if (shouldOpen) renderMobileMoreMenu();
  if (shouldOpen && sheet.hidden) pushAppSurfaceHistory("mobile-more");
  sheet.hidden = !shouldOpen;
  backdrop.hidden = !shouldOpen;
  button.setAttribute("aria-expanded", String(shouldOpen));
  document.body.classList.toggle("mobile-more-open", shouldOpen);
}

function syncMobileNavigationActive(pageId = activePageId()) {
  $$(".mobile-bottom-nav-button[data-page]").forEach((button) => {
    const active = button.dataset.page === pageId;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  $("#mobileMoreButton")?.classList.toggle("is-active", helperIsLoggedIn() && !mobilePrimaryPageSet.has(pageId) && pageId !== "loginPage");
  renderMobileMoreMenu();
}

function updateMobileNavigationAccess() {
  const nav = $("#mobileBottomNav");
  if (!nav) return;
  const signedIn = helperIsLoggedIn();
  nav.hidden = !signedIn;
  $$(".mobile-bottom-nav-button[data-page]").forEach((button) => {
    const allowed = pageAllowed(button.dataset.page);
    button.disabled = !allowed;
    button.hidden = !signedIn || !allowed;
  });
  const moreButton = $("#mobileMoreButton");
  if (moreButton) {
    const hasMoreContent = mobileMoreHasContent();
    moreButton.disabled = !signedIn || !hasMoreContent;
    moreButton.hidden = !signedIn || !hasMoreContent;
  }
  if (!signedIn) setMobileMoreOpen(false);
  syncMobileNavigationActive();
}

function updateNavigationAccess() {
  if (!pageAllowed("emergencyPage")) window.renderEmergencyProcedures?.();
  $$(".nav-button").forEach((button) => {
    const isLogin = button.dataset.page === "loginPage";
    const locked = !pageAllowed(button.dataset.page);
    button.disabled = locked;
    button.classList.toggle("is-locked", locked);
    const hidden = (isLogin && helperIsLoggedIn()) || (locked && !(isLogin && !helperIsLoggedIn()));
    button.classList.toggle("is-hidden-nav", hidden);
  });
  updateMobileNavigationAccess();
  renderGlobalSearchResults();
  const activePage = activePageId();
  if (helperIsLoggedIn() && activePage !== "loginPage" && !pageAllowed(activePage)) switchPage(defaultPageForRole());
}

// Extracted to js/auth.js: restoreSession


function roleLabel(role = "") {
  if (role === "admin") return "Admin";
  if (role === "helper" || role === "staff") return "Staff";
  return "Customer";
}

function getDeepCleanBuilding(date = new Date()) {
  const cleanDate = date instanceof Date ? date : new Date(\`\${dateOnly(date) || todayDate()}T12:00:00\`);
  const monthDelta = (cleanDate.getFullYear() - 2026) * 12 + cleanDate.getMonth() - 4;
  return Math.abs(monthDelta) % 2 === 0 ? "Dog Mansion" : "Dog Shed";
}

function monthlyDeepCleanBuildingForRecord(record = {}) {
  if (record.monthlyDeepCleanBuilding) return record.monthlyDeepCleanBuilding;
  if (record.deepCleanBuilding && record.deepCleanBuilding !== "Not applicable") return record.deepCleanBuilding;
  return getDeepCleanBuilding(record.date || record.submittedAt || todayDate());
}

function updateRotationBanner() {
  const selectedDate = form.elements.date.value ? new Date(\`\${form.elements.date.value}T12:00:00\`) : new Date();
  const monthLabel = selectedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  $("#rotationBanner").textContent = \`\${monthLabel} rotation: deep clean \${getDeepCleanBuilding(selectedDate)} during the first week.\`;
}

function updateConditionalSections() {
  mondaySection.classList.toggle("is-muted", daySelect.value !== "Monday");
  tuesdaySection.classList.toggle("is-muted", daySelect.value !== "Tuesday");
}

function updateCompletionCount(completionIndex = null) {
  if (typeof refreshDailyWorkspace === "function" && typeof taskTabMeta === "function") {
    refreshDailyWorkspace(readTaskConfig(), dailyTaskCompletionIndex(currentDailyDate()));
    return;
  }
  const date = currentDailyDate();
  const resolvedCompletionIndex = completionIndex
    || (typeof dailyTaskCompletionIndex === "function" ? dailyTaskCompletionIndex(date) : new Map());
  const completed = resolvedCompletionIndex.size;
  const total = typeof taskTabMeta === "function" ? totalConfiguredTaskCount() : 0;
  const remaining = Math.max(total - completed, 0);
  const summary = $("#dailyTaskProgress");
  if (summary) summary.textContent = \`\${completed} completed | \${remaining} still open\`;
}

function bindTaskFilterToggle(row = $("#dailyTaskFilterToggleRow")) {
  if (!row || row.dataset.taskFilterBound === "true") return row;
  row.dataset.taskFilterBound = "true";
  const input = row.querySelector("#showRemainingTasksOnly") || row.querySelector('input[type="checkbox"]');
  if (input) {
    input.checked = !!showRemainingTasksOnly;
    input.addEventListener("change", (event) => {
      showRemainingTasksOnly = event.target.checked;
      renderDailyTaskLists();
    });
  }
  return row;
}

function ensureTaskFilterToggleRow() {
  let row = $("#dailyTaskFilterToggleRow");
  if (!row) {
    row = document.createElement("label");
    row.className = "toggle-row task-filter-toggle";
    row.id = "dailyTaskFilterToggleRow";
    row.innerHTML = '<input type="checkbox" id="showRemainingTasksOnly" /> Remaining tasks only';
  }
  const input = row.querySelector("#showRemainingTasksOnly") || row.querySelector('input[type="checkbox"]');
  if (input) {
    input.id = "showRemainingTasksOnly";
    input.checked = !!showRemainingTasksOnly;
  }
  return bindTaskFilterToggle(row);
}

function parkTaskFilterToggle() {
  const row = ensureTaskFilterToggleRow();
  const toolbar = document.getElementById("dailyQueueToolbar");
  if (toolbar) { toolbar.appendChild(row); return row; }
  const progress = $("#dailyTaskProgress");
  if (row && progress && row.parentElement !== progress.parentElement) progress.insertAdjacentElement("afterend", row);
  return row;
}

function syncTaskFilterTogglePlacement() {
  const row = ensureTaskFilterToggleRow();
  if (!row) return;
  const toolbar = document.getElementById("dailyQueueToolbar");
  if (toolbar) { if (row.parentElement !== toolbar) toolbar.appendChild(row); row.hidden = false; return; }
  const panel = $$("[data-task-panel]").find((item) => item.dataset.taskPanel === dailyTaskTab);
  const headingBody = panel?.querySelector(".section-heading > div");
  if (headingBody && row.parentElement !== headingBody) headingBody.appendChild(row);
  row.hidden = !headingBody;
}

function syncMobileReviewSections() {
  const details = $("#boardingRequestsDetails");
  if (!details) return;
  const isMobile = window.matchMedia("(max-width: 760px)").matches;
  if (!isMobile) {
    details.setAttribute("open", "");
    return;
  }
  const savedState = localStorage.getItem(boardingRequestsDetailsStateKey());
  if (savedState === "open") details.setAttribute("open", "");
  else if (savedState === "closed") details.removeAttribute("open");
  else details.removeAttribute("open");
}

function boardingRequestsDetailsStateKey() {
  const userKey = String(currentUser?.email || currentUser?.key || "default").trim().toLowerCase() || "default";
  return stateKeys.boardingRequestsDetailsOpen + ":" + userKey;
}

function rememberBoardingRequestsDetailsState() {
  const details = $("#boardingRequestsDetails");
  if (!details) return;
  if (window.matchMedia("(max-width: 760px)").matches) {
    localStorage.setItem(boardingRequestsDetailsStateKey(), details.open ? "open" : "closed");
  }
  if (activePageId() === "boardingDogsPage") scheduleBoardingRequestsLazyRender();
}

// === MODULE: DAILY ===
// Extracted to js/daily.js: taskInputName


// Extracted to js/daily.js: taskTabMeta


// Extracted to js/daily.js: taskTabLabel


// Extracted to js/daily.js: taskKey


function currentDailyDate() {
  return form?.elements.date?.value || todayDate();
}

// Extracted to js/daily.js: dailyTaskRecordId


// Extracted to js/daily.js: dailyTaskRecordsForDate


// Extracted to js/daily.js: dailyTaskRecordForDate


function allConfiguredTasks() {
  const config = readTaskConfig();
  return taskTabMeta(config).flatMap((tab) => (config[tab.id] || []).map((task) => ({ ...task, shift: tab.id })));
}

function totalConfiguredTaskCount() {
  return allConfiguredTasks().length;
}

function completionFromLegacyTask(record, shift, taskText) {
  const task = (readTaskConfig()[shift] || []).find((item) => item.text === taskText);
  return {
    id: uid("legacy-complete"),
    taskId: task?.id || "",
    shift,
    taskText,
    completedBy: record.helperName || "Staff",
    completedEmail: record.helperEmail || "",
    completedAt: record.updatedAt || record.submittedAt || "",
    date: dailySubmissionDate(record),
    legacy: true,
  };
}

function completedTasksForRecord(record = {}) {
  if (Array.isArray(record.completedTasks) && record.completedTasks.length) return record.completedTasks;
  return [
    ...(record.dailyTasks || []).map((taskText) => completionFromLegacyTask(record, "morning", taskText)),
    ...(record.pmTasks || []).map((taskText) => completionFromLegacyTask(record, "pm", taskText)),
    ...(record.weeklyTasks || []).map((taskText) => completionFromLegacyTask(record, "weekly", taskText)),
    ...(record.tuesdayTasks || []).map((taskText) => completionFromLegacyTask(record, "tuesday", taskText)),
    ...(record.monthlyTasks || []).map((taskText) => completionFromLegacyTask(record, "monthly", taskText)),
  ];
}

function dailyTaskCompletionFromRow(row = {}) {
  const workDate = dateOnly(row.work_date || row.workDate || row.date || "");
  const shift = String(row.shift || "morning").trim() || "morning";
  const taskId = String(row.task_id || row.taskId || "").trim();
  const taskText = row.task_text || row.taskText || taskId;
  const completedAt = row.completed_at || row.completedAt || row.inserted_at || row.insertedAt || row.updated_at || row.updatedAt || "";
  return {
    type: "dailyTaskCompletion",
    id: String(row.id || taskKey(shift, taskId || taskText)),
    workDate,
    date: workDate,
    shift,
    taskId,
    taskText,
    shiftLabel: taskTabLabel(shift),
    completedBy: row.completed_by || row.completedBy || "Staff",
    completedEmail: row.completed_email || row.completedEmail || "",
    completedUserId: row.completed_user_id || row.completedUserId || "",
    completedAt,
    insertedAt: row.inserted_at || row.insertedAt || completedAt,
    updatedAt: row.updated_at || row.updatedAt || completedAt,
    atomic: true,
  };
}

function mergeDailyTaskCompletionRecords(rows = [], options = {}) {
  const records = arrayValue(rows)
    .map(dailyTaskCompletionFromRow)
    .filter((record) => record.date && (record.taskId || record.taskText));
  mergeRecords("dailyTaskCompletion", records, options);
  return records;
}

function dailyTaskCompletionRecordsForDate(date = currentDailyDate()) {
  const workDate = dateOnly(date);
  return readRecords("dailyTaskCompletion")
    .filter((record) => !record.removed && dateOnly(record.date || record.workDate) === workDate)
    .map(dailyTaskCompletionFromRow);
}

function completedTasksForDate(date = currentDailyDate()) {
  const byKey = new Map();
  dailyTaskRecordsForDate(date).forEach((record) => {
    completedTasksForRecord(record).forEach((completion) => {
      const key = completion.taskId ? taskKey(completion.shift, completion.taskId) : \`\${completion.shift}:text:\${completion.taskText}\`;
      if (!byKey.has(key)) byKey.set(key, completion);
    });
  });
  dailyTaskCompletionRecordsForDate(date).forEach((completion) => {
    const key = completion.taskId ? taskKey(completion.shift, completion.taskId) : completion.shift + ":text:" + completion.taskText;
    byKey.set(key, completion);
  });
  return [...byKey.values()].sort((a, b) => new Date(b.completedAt || 0) - new Date(a.completedAt || 0));
}

// Extracted to js/daily.js: dailyTaskCompletionIndex


// Extracted to js/daily.js: taskArraysFromCompletions


function structuredCareLogsForDate(date = currentDailyDate()) {
  const byId = new Map();
  dailyTaskRecordsForDate(date).forEach((record) => {
    (record.structuredCareLogs || record.careLogs || []).forEach((log) => {
      byId.set(log.id || \`\${log.dogId}-\${log.careType}-\${log.date}-\${log.note}\`, log);
    });
  });
  return [...byId.values()].sort((a, b) => new Date(b.loggedAt || b.createdAt || 0) - new Date(a.loggedAt || a.createdAt || 0));
}

// Extracted to js/daily.js: dailyWorkPayload


async function saveDailyWorkPayload(payload) {
  const record = upsertRecord("dailyTask", payload);
  await sendPayload(record);
  if (typeof syncScheduledCareTasksFromDailyRecord === "function") {
    await syncScheduledCareTasksFromDailyRecord(record, { render: false, renderDashboard: false });
  }
  await syncOwnedDogCareFromDailyReport(record);
  renderDailyTaskLists(record);
  renderDemoSubmissions();
  if (activePageId() === "dashboardPage") renderDashboard();
  return record;
}

// Extracted to js/daily.js: taskLabel


// Extracted to js/daily.js: ownedDogOptionsHtml


function renderCareDogOptions(selectedId = $("#careQuickDogId")?.value || "") {
  const select = $("#careQuickDogId");
  if (!select) return;
  select.innerHTML = ownedDogOptionsHtml(selectedId);
  updateCareQuickFields();
}

function resetCareQuickLogForm() {
  if (!$("#careQuickDogId")) return;
  $("#careQuickDogId").value = "";
  $("#careQuickType").value = "";
  $("#careQuickMinutes").value = "";
  $("#careQuickNote").value = "";
  if ($("#careQuickAlertAdmin")) $("#careQuickAlertAdmin").checked = false;
  if ($("#careQuickPhotos")) $("#careQuickPhotos").value = "";
  $("#careQuickDate").value = form?.elements.date?.value || todayDate();
  updateCareQuickFields();
}

function renderStructuredCareLogs() {
  const list = $("#structuredCareLogList");
  if (!list) return;
  if (!pendingStructuredCareLogs.length) {
    list.innerHTML = "<p>No structured care logs added to this daily report yet.</p>";
    return;
  }
  const logItems = pendingStructuredCareLogs
    .map((log) => {
      const details = [log.date, log.minutes ? \`\${log.minutes} minutes\` : "", log.note].filter(Boolean).join(" | ");
      const canModify = canModifyCareLog(log);
      const actions = canModify ? \`<div class="record-actions"><button type="button" class="secondary-button" data-action="edit-care-log" data-id="\${escapeHtml(log.id)}">Edit</button><button type="button" class="secondary-button danger-button" data-action="remove-care-log" data-id="\${escapeHtml(log.id)}">Remove</button></div>\` : "";
      return \`<article class="record-card compact-record-card"><strong>\${escapeHtml(log.dogName || "Dog")} - \${escapeHtml(log.careType || "Care")}</strong><p>\${escapeHtml(details || "No extra details")}</p><span>\${escapeHtml(log.completedBy || "")}</span>\${careLogEntryMetadataHtml(log)}\${mediaLinkHtml(log)}\${actions}</article>\`;
    })
    .join("");
  const countLabel = \`\${pendingStructuredCareLogs.length} care log\${pendingStructuredCareLogs.length === 1 ? "" : "s"}\`;
  list.innerHTML = \`<details class="care-log-history-box"><summary><span>Saved care logs</span><small>\${escapeHtml(countLabel)}</small></summary><div class="care-log-history-list">\${logItems}</div></details>\`;
}

function canModifyCareLog(log = {}) {
  return currentRole() === "admin";
}

// Extracted to js/daily.js: careLogEditFormHtml


function selectedCareDog() {
  const dogId = $("#careQuickDogId")?.value || "";
  return readRecords("ownedDog").find((record) => record.id === dogId && !record.removed) || null;
}

// Extracted to js/daily.js: careTypeIsExercise


function lastExerciseMinutesForDog(dog, careType) {
  const logs = normalizeOwnedDogCare(dog).exerciseLogs || [];
  const match = logs.find((log) => log.type === careType && Number(log.minutes || 0) > 0);
  return match ? String(match.minutes) : "10";
}

function latestExerciseLogForDog(dog, careType) {
  const logs = normalizeOwnedDogCare(dog).exerciseLogs || [];
  return logs.find((log) => log.type === careType) || null;
}

function setCareFieldVisibility(labelSelector, visible) {
  const label = $(labelSelector);
  if (label) label.hidden = !visible;
}

function setAutoCareNote(defaultNote) {
  const noteField = $("#careQuickNote");
  if (!noteField) return;
  if (autoCareNotes.has(noteField.value)) noteField.value = defaultNote;
}

function updateCareQuickFields() {
  const dog = selectedCareDog();
  const careType = $("#careQuickType")?.value || "";
  const female = dog?.sex === "Female";
  const heatOption = [...($("#careQuickType")?.options || [])].find((option) => option.value === "Heat Note");
  if (heatOption) {
    heatOption.hidden = Boolean(dog && !female);
    heatOption.disabled = Boolean(dog && !female);
  }
  if ($("#careQuickDate") && !$("#careQuickDate").value) $("#careQuickDate").value = form?.elements.date?.value || todayDate();
  const isExercise = careTypeIsExercise(careType);
  const isBath = careType === "Bath";
  const isHeat = careType === "Heat Note";
  const isMedical = careType === "Medical/Behavior Note";
  const isTraining = careType === "Training";
  setCareFieldVisibility("#careQuickMinutesLabel", isExercise);
  setCareFieldVisibility("#careQuickDateLabel", isBath || isHeat || isMedical || isTraining || !careType);
  setCareFieldVisibility("#careQuickNoteLabel", isBath || isHeat || isMedical || isTraining || !careType);
  setCareFieldVisibility("#careQuickPhotosLabel", isBath || isHeat || isMedical || isTraining || !careType);
  setCareFieldVisibility("#careQuickAdminAlertLabel", isMedical);
  if (!isMedical && $("#careQuickAlertAdmin")) $("#careQuickAlertAdmin").checked = false;
  if (isExercise && dog) $("#careQuickMinutes").value = lastExerciseMinutesForDog(dog, careType);
  if (!isExercise) $("#careQuickMinutes").value = "";
  if (isMedical) $("#careQuickNote").placeholder = medicalCarePlaceholder;
  else if (isHeat) $("#careQuickNote").placeholder = heatCareDefaultNote;
  else if (isTraining) $("#careQuickNote").placeholder = "Training focus, behavior, or progress";
  else if (isBath) $("#careQuickNote").placeholder = bathCareDefaultNote;
  else $("#careQuickNote").placeholder = "Session details, bath products, heat observation, medical/care note";
  const submitLabels = {
    Bath: "Log Bath",
    "Heat Note": "Submit Heat Cycle",
    "Medical/Behavior Note": "Log Medical Note",
    Training: "Log Training",
  };
  $("#addCareQuickLog").textContent = isExercise ? "Log Exercise" : submitLabels[careType] || "Add Care Log";
}

async function addPendingCareLog() {
  const dogId = $("#careQuickDogId")?.value || "";
  const careType = $("#careQuickType")?.value || "";
  const dog = readRecords("ownedDog").find((record) => record.id === dogId && !record.removed);
  if (!dog || !careType) {
    showToast("Choose an Our Dog and care type before adding the care log.");
    return;
  }
  if (careType === "Heat Note" && dog.sex !== "Female") {
    showDetailDialog("Invalid Heat Entry", \`<p>Heat notes can only be logged for female dogs. \${escapeHtml(ownedDogDisplayName(dog))} is saved as \${escapeHtml(dog.sex || "not female")}.</p>\`);
    return;
  }
  if (careTypeIsExercise(careType) && Number($("#careQuickMinutes")?.value || 0) <= 0) {
    showToast("Enter exercise minutes before logging.");
    return;
  }
  if (["Bath", "Heat Note", "Medical/Behavior Note", "Training"].includes(careType) && !($("#careQuickDate")?.value || "")) {
    $("#careQuickDate").value = form?.elements.date?.value || todayDate();
  }
  const logDate = $("#careQuickDate")?.value || form?.elements.date?.value || todayDate();
  const alertAdmin = careType === "Medical/Behavior Note" && Boolean($("#careQuickAlertAdmin")?.checked);
  const mediaItems = await uploadMediaFiles($("#careQuickPhotos"), \`care-notes/\${dog.id}/\${logDate}\`, {
    allowedTypes: IMAGE_UPLOAD_TYPES,
    allowedExtensions: [".jpg", ".jpeg", ".png", ".webp"],
    label: "care photo",
  });
  const log = buildStructuredCareLog(dog, {
    careType,
    minutes: $("#careQuickMinutes")?.value || "",
    note: $("#careQuickNote")?.value || "",
    date: logDate,
    mediaItems,
    alertAdmin,
  });
  const record = await saveStructuredCareLog(log);
  if (log.alertAdmin) await saveAndNotify(careLogAdminAlertRecord(log, record), "careLogAdminAlertCreated");
  resetCareQuickLogForm();
  showDetailDialog(
    \`\${careType} Logged\`,
    \`<div class="detail-row"><strong>Dog</strong><span>\${escapeHtml(log.dogName)}</span></div><div class="detail-row"><strong>Date</strong><span>\${escapeHtml(log.date)}</span></div>\${log.minutes ? \`<div class="detail-row"><strong>Minutes</strong><span>\${escapeHtml(log.minutes)}</span></div>\` : ""}\${log.note ? \`<div class="detail-row"><strong>Note</strong><span>\${escapeHtml(log.note)}</span></div>\` : ""}\${mediaLinkHtml(log)}<div class="detail-row"><strong>Saved by</strong><span>\${escapeHtml(log.completedBy || "Staff")}</span></div>\`,
  );
  return record;
}

function buildStructuredCareLog(dog, { careType, minutes = "", note = "", date = todayDate(), mediaItems = [], alertAdmin = false } = {}) {
  const now = new Date().toISOString();
  return {
    id: uid("care"),
    dogId: dog.id,
    dogName: ownedDogDisplayName(dog),
    careType,
    minutes,
    note,
    mediaItems: arrayValue(mediaItems),
    alertAdmin: alertAdmin ? "Yes" : "",
    completedBy: helperName.value || currentUser?.name || "",
    completedEmail: helperEmail.value || currentUser?.email || "",
    date: date || todayDate(),
    loggedAt: now,
  };
}

function careLogAdminAlertRecord(log = {}, dailyRecord = {}) {
  return {
    ...log,
    type: "careLog",
    id: log.id || uid("care"),
    submittedAt: log.loggedAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    dailyTaskId: dailyRecord.id || "",
    dailyReportDate: dailyRecord.date || log.date || "",
    status: "Active",
    removed: false,
  };
}

async function saveStructuredCareLog(log) {
  const date = log.date || todayDate();
  try {
    if (!localTestMode && supabaseClient) {
      if (typeof persistStructuredCareLogAtomic !== "function") throw Error("Reload the app before saving care.");
      return await persistStructuredCareLogAtomic(log);
    }
    const structuredCareLogs = [log, ...structuredCareLogsForDate(date)];
    const result = await saveDailyWorkPayload(dailyWorkPayload(date, { structuredCareLogs }));
    if (typeof refreshOwnedWorkspace === "function") refreshOwnedWorkspace();
    return result;
  } catch (error) {
    if (typeof recordTroubleshootingEvent === "function") recordTroubleshootingEvent({operation:"care.submit", dogId:log.dogId, careType:log.careType, workDate:date, recordId:log.id, error});
    throw error;
  }
}

async function completeDailyTaskRemote(completion = {}) {
  if (localTestMode || !supabaseClient) {
    return saveDailyTaskCompletionFallback(completion, { local: true });
  }
  const params = {
    p_work_date: completion.date,
    p_shift: completion.shift,
    p_task_id: completion.taskId,
    p_task_text: completion.taskText,
    p_completed_by: completion.completedBy,
    p_completed_email: completion.completedEmail,
  };
  const { data, error } = await cuddleStayRequest((db) => db.rpc("complete_daily_task_atomic", params));
  if (error) {
    if (dailyTaskAtomicCompletionSetupMissing(error)) {
      console.warn("Daily task atomic completion setup is missing; saving through daily work record fallback.", error);
      return saveDailyTaskCompletionFallback(completion, { setupMissing: true });
    }
    throw error;
  }
  const row = Array.isArray(data) ? data[0] : data;
  const merged = mergeDailyTaskCompletionRecords([row || {
    id: completion.id,
    work_date: completion.date,
    shift: completion.shift,
    task_id: completion.taskId,
    task_text: completion.taskText,
    completed_by: completion.completedBy,
    completed_email: completion.completedEmail,
    completed_at: completion.completedAt,
  }], { replaceLocal: false })[0] || completion;
  return { inserted: row?.inserted !== false, completion: merged };
}

function dailyTaskAtomicCompletionSetupMissing(error) {
  const message = String(error?.message || "");
  return /complete_daily_task_atomic|schema cache|function/i.test(message) || remoteDailyTaskCompletionSetupMissing(error);
}

async function saveDailyTaskCompletionFallback(completion = {}, options = {}) {
  const completedTasks = [completion, ...completedTasksForDate(completion.date)];
  await saveDailyWorkPayload(dailyWorkPayload(completion.date, { completedTasks }));
  return { inserted: true, completion, fallback: true, local: Boolean(options.local), setupMissing: Boolean(options.setupMissing) };
}

async function completeDailyTask(button) {
  if (!helperIsLoggedIn()) {
    showToast("Sign in first.");
    return;
  }
  const date = currentDailyDate();
  const shift = button.dataset.shift || "morning";
  const taskText = button.dataset.taskText || "";
  const taskId = button.dataset.id || taskTemplateId(shift, taskText, 0);
  if (button.dataset.cycleChecking === "true") return;
  button.dataset.cycleChecking = "true";
  try {
    if (!await ensureTaskCycleReady(shift, date)) return;
  } catch (error) {
    showToast("Could not verify this task's reset cycle. Please retry: " + error.message);
    return;
  } finally {
    delete button.dataset.cycleChecking;
  }
  const completionIndex = dailyTaskCompletionIndex(date);
  if (completionIndex.has(taskKey(shift, taskId))) {
    const completed = completionIndex.get(taskKey(shift, taskId));
    const when = completed.completedAt ? " at " + formatDateTime(completed.completedAt) : "";
    showToast("Already completed by " + (completed.completedBy || "another staff member") + when + ".");
    renderDailyTaskLists();
    return;
  }
  const completion = {
    id: uid("task-done"),
    taskId,
    shift,
    taskText,
    shiftLabel: taskTabLabel(shift),
    completedBy: helperName.value || currentUser?.name || "Staff",
    completedEmail: helperEmail.value || currentUser?.email || "",
    completedAt: new Date().toISOString(),
    date,
  };
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  try {
    const result = await completeDailyTaskRemote(completion);
    if (!result.inserted) {
      const completed = result.completion || completion;
      const when = completed.completedAt ? " at " + formatDateTime(completed.completedAt) : "";
      showToast("Already completed by " + (completed.completedBy || "another staff member") + when + ".");
    } else {
      showToast(taskText + " marked done.");
    }
    renderDailyTaskLists();
    if (activePageId() === "dashboardPage") renderDashboard();
  } catch (error) {
    console.warn("Daily task completion failed.", error);
    showToast("Task could not be completed: " + error.message);
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
}

// Extracted to js/daily.js: removeDailyCareLog


// Extracted to js/daily.js: updateDailyCareLog


// Extracted to js/daily.js: renderDailyTaskTabs


// Extracted to js/daily.js: adminTaskTabDragEnabled


// Extracted to js/daily.js: taskTabDropPositionFromEvent


function clearTaskTabDragTargets() {
  $$("#dailyTaskTabs [data-task-tab]").forEach((button) => {
    button.classList.remove("is-drag-over", "is-drag-over-before", "is-drag-over-after");
    delete button.dataset.dropPosition;
  });
}

function markTaskTabDropTarget(targetButton, position = "before") {
  clearTaskTabDragTargets();
  if (!targetButton) return;
  targetButton.dataset.dropPosition = position;
  targetButton.classList.add("is-drag-over", position === "after" ? "is-drag-over-after" : "is-drag-over-before");
}

// Extracted to js/daily.js: taskTabButtonFromPoint


async function reorderTaskTabByDrag(sourceId = "", targetId = "", position = "before") {
  if (!adminTaskTabDragEnabled() || !sourceId || !targetId || sourceId === targetId) return false;
  const config = readTaskConfig();
  const tabs = taskTabMeta(config);
  const order = tabs.map((tab) => tab.id);
  const sourceIndex = order.indexOf(sourceId);
  const targetIndex = order.indexOf(targetId);
  if (sourceIndex < 0 || targetIndex < 0) return false;
  const originalOrder = order.join("|");
  const [source] = order.splice(sourceIndex, 1);
  const adjustedTargetIndex = order.indexOf(targetId);
  if (adjustedTargetIndex < 0) return false;
  const insertIndex = position === "after" ? adjustedTargetIndex + 1 : adjustedTargetIndex;
  order.splice(insertIndex, 0, source);
  if (order.join("|") === originalOrder) return false;
  config._tabOrder = order;
  await persistTaskConfig(config);
  dailyTaskTab = sourceId;
  renderDailyTaskLists();
  showToast("Task tab order updated.");
  return true;
}

// Extracted to js/daily.js: resetDailyTaskTabPointerDrag


// Extracted to js/daily.js: taskTabDeleteRowHtml


function syncStaticTaskTabDeleteRows(config = readTaskConfig()) {
  const activeTabs = new Map(taskTabMeta(config).map((tab) => [tab.id, tab]));
  defaultTaskTabMeta.forEach((tab) => {
    const panelBody = document.querySelector(\`[data-task-panel="\${tab.id}"] .section-body\`);
    if (!panelBody) return;
    panelBody.querySelectorAll("[data-task-tab-delete-row]").forEach((row) => row.remove());
    if (activeTabs.has(tab.id)) panelBody.insertAdjacentHTML("beforeend", taskTabDeleteRowHtml(activeTabs.get(tab.id)));
  });
}

// Extracted to js/daily.js: customTaskPanelHtml


function bindTaskListInteractions(listEl) {
  if (!listEl || listEl.dataset.taskEventsBound === "true") return;
  listEl.dataset.taskEventsBound = "true";
  listEl.addEventListener("click", async (event) => {
    const control = event.target.closest("[data-action]");
    if (!control) return;
    event.preventDefault();
    if (control.dataset.action === "open-edit-task") openDailyTaskEditPopup(control.dataset.shift, control.dataset.id);
    if (control.dataset.action === "complete-task") await completeDailyTask(control);
    if (control.dataset.action === "remove-task") await removeTask(control.dataset.shift, control.dataset.id);
  });
  listEl.addEventListener("dragstart", (event) => {
    const row = event.target.closest(".task-item[draggable='true']");
    if (!row) return;
    row.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", \`\${row.dataset.shift}:\${row.dataset.id}\`);
  });
  listEl.addEventListener("dragover", (event) => {
    const row = event.target.closest(".task-item[draggable='true']");
    if (!row) return;
    event.preventDefault();
    row.classList.add("is-drag-over");
  });
  listEl.addEventListener("dragleave", (event) => {
    const row = event.target.closest(".task-item");
    if (row) row.classList.remove("is-drag-over");
  });
  listEl.addEventListener("drop", async (event) => {
    const target = event.target.closest(".task-item[draggable='true']");
    if (!target) return;
    event.preventDefault();
    const [sourceShift, sourceId] = event.dataTransfer.getData("text/plain").split(":");
    target.classList.remove("is-drag-over");
    if (sourceShift === target.dataset.shift) await reorderTaskByDrag(sourceShift, sourceId, target.dataset.id);
  });
  listEl.addEventListener("dragend", () => {
    listEl.querySelectorAll(".task-item").forEach((row) => row.classList.remove("is-dragging", "is-drag-over"));
  });
}

// Extracted to js/daily.js: dailyTaskDraftInputs


// Extracted to js/daily.js: dailyTaskDraftInputKey


function inputForDailyTaskDraftKey(key = "") {
  if (key.startsWith("custom:")) {
    const shift = key.slice("custom:".length);
    return $$("[data-custom-task-input]").find((input) => input.dataset.customTaskInput === shift) || null;
  }
  if (key.startsWith("id:")) return document.getElementById(key.slice("id:".length));
  return null;
}

function captureDailyTaskDraftState() {
  const active = document.activeElement;
  const values = {};
  dailyTaskDraftInputs().forEach((input) => {
    const key = dailyTaskDraftInputKey(input);
    if (!key) return;
    if (input.value || input === active) values[key] = input.value;
  });
  const activeKey = dailyTaskDraftInputKey(active);
  return {
    values,
    activeKey,
    selectionStart: typeof active?.selectionStart === "number" ? active.selectionStart : null,
    selectionEnd: typeof active?.selectionEnd === "number" ? active.selectionEnd : null,
  };
}

function restoreDailyTaskDraftState(state = {}) {
  Object.entries(state.values || {}).forEach(([key, value]) => {
    const input = inputForDailyTaskDraftKey(key);
    if (input) input.value = value;
  });
  const active = inputForDailyTaskDraftKey(state.activeKey || "");
  if (!active) return;
  try {
    active.focus({ preventScroll: true });
  } catch {
    active.focus();
  }
  if (typeof state.selectionStart === "number" && typeof state.selectionEnd === "number" && active.setSelectionRange) {
    active.setSelectionRange(state.selectionStart, state.selectionEnd);
  }
}

function renderCustomTaskPanels(config = readTaskConfig(), completionIndex = null) {
  const container = $("#customTaskPanels");
  if (!container) return;
  container.innerHTML = (config._tabs || []).map((tab) => customTaskPanelHtml(tab, [], completionIndex)).join("");
  container.querySelectorAll("[data-custom-task-list]").forEach(bindTaskListInteractions);
}

// Extracted to js/daily.js: renderDailyTaskLists


// Extracted to js/daily.js: setDailyTaskTab


// Extracted to js/daily.js: taskTabFormHtml


function openTaskTabPopup(tabId = "") {
  if (currentRole() !== "admin") return;
  const tab = taskTabMeta().find((item) => item.id === tabId) || {};
  showDetailDialog(tabId ? "Task tab settings" : "Add Task Tab", taskCycleSettingsForm(tab));
}

async function saveTaskTabFromForm(formEl) {
  if (currentRole() !== "admin") return null;
  if (!validateForm(formEl)) return null;
  const payload = formPayload(formEl);
  const label = payload.label.trim();
  const description = (payload.description || "").trim();
  const config = readTaskConfig();
  const previousConfig = JSON.parse(JSON.stringify(config));
  const editingId = formEl.dataset.tabId || "";
  const existing = taskTabMeta(config).find((tab) => tab.id === editingId);
  if (editingId && !existing) throw new Error("This tab no longer exists. Reopen the task list.");
  const frequency = payload.frequency || "daily";
  const days = Number(payload.days || 1);
  const start = payload.start || currentDailyDate();
  if (!label || !["daily", "weekly", "monthly", "days"].includes(frequency) || !Number.isInteger(days) || days < 1 || days > 365 || !isTaskCycleDate(start)) throw new Error("Enter a valid name, start date, and reset interval (1–365 days).");
  if (taskTabMeta(config).some((tab) => tab.id !== editingId && tab.label.toLowerCase() === label.toLowerCase())) {
    showToast("A task tab with that name already exists.");
    return null;
  }
  const removedDefault = defaultTaskTabMeta.find((tab) => tab.label.toLowerCase() === label.toLowerCase() && (config._removedTabs || []).includes(tab.id));
  let tab = existing || removedDefault;
  if (!existing && removedDefault) {
    config._removedTabs = (config._removedTabs || []).filter((tabId) => tabId !== removedDefault.id);
    if (!config[removedDefault.id]) config[removedDefault.id] = [];
  }
  if (!tab) {
    tab = { id: normalizeTaskTabId(label), label, description, system: false };
    config._tabs.push(tab);
    config[tab.id] = [];
  }
  config._tabSettings[tab.id] = { label, description, cycle: { frequency, days, start } };
  config._tabs = config._tabs.map((item) => item.id === tab.id ? { ...item, label, description } : item);
  try {
    await persistTaskConfig(config);
  } catch (error) {
    writeTaskConfig(previousConfig, { syncRemote: false });
    throw error;
  }
  dailyTaskTab = tab.id;
  renderDailyTaskLists();
  return tab;
}

// Extracted to js/daily.js: taskTabRemoveConfirmHtml


function openTaskTabRemoveConfirm(tabId = "") {
  const tab = taskTabMeta(readTaskConfig()).find((item) => item.id === tabId);
  if (tab) showDetailDialog("Confirm Remove Task Tab", taskTabRemoveConfirmHtml(tab));
}

async function removeTaskTab(tabId = "") {
  const config = readTaskConfig();
  const tab = taskTabMeta(config).find((item) => item.id === tabId);
  if (!tab) return null;
  if (tab.system) {
    config._removedTabs = [...new Set([...(config._removedTabs || []), tabId])];
    config[tabId] = [];
  } else {
    config._tabs = config._tabs.filter((item) => item.id !== tabId);
    delete config[tabId];
  }
  await persistTaskConfig(config);
  if (dailyTaskTab === tabId) dailyTaskTab = taskTabMeta(readTaskConfig())[0]?.id || "";
  renderDailyTaskLists();
  return tab;
}

async function updateTaskOrder(shift, id, direction) {
  const config = readTaskConfig();
  const list = config[shift];
  const index = list.findIndex((task) => task.id === id);
  const nextIndex = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || nextIndex < 0 || nextIndex >= list.length) return;
  [list[index], list[nextIndex]] = [list[nextIndex], list[index]];
  await persistTaskConfig(config);
  renderDailyTaskLists();
}

async function reorderTaskByDrag(shift, sourceId, targetId) {
  if (currentRole() !== "admin" || !shift || !sourceId || !targetId || sourceId === targetId) return;
  const config = readTaskConfig();
  const list = config[shift] || [];
  const sourceIndex = list.findIndex((task) => task.id === sourceId);
  const targetIndex = list.findIndex((task) => task.id === targetId);
  if (sourceIndex < 0 || targetIndex < 0) return;
  const [sourceTask] = list.splice(sourceIndex, 1);
  const insertIndex = sourceIndex < targetIndex ? targetIndex - 1 : targetIndex;
  list.splice(insertIndex, 0, sourceTask);
  await persistTaskConfig(config);
  renderDailyTaskLists();
  showToast("Task order updated.");
}

async function editTask(shift, id, text, sourceInput) {
  const trimmed = text.trim();
  if (!trimmed) {
    showToast("Task text cannot be blank.");
    if (sourceInput) sourceInput.value = readTaskConfig()[shift]?.find((task) => task.id === id)?.text || "";
    return null;
  }
  const config = readTaskConfig();
  const task = config[shift]?.find((item) => item.id === id);
  if (!task) return null;
  if (task.text === trimmed) return task;
  task.text = trimmed;
  await persistTaskConfig(config);
  renderDailyTaskLists();
  showToast("Task text updated.");
  return task;
}

function showTaskAddedStatus(input, message = "Task added.") {
  const controls = input?.closest?.(".admin-task-controls");
  const status = controls?.querySelector?.(".task-add-status");
  if (!status) return;
  status.textContent = message;
  status.classList.add("is-visible");
  window.clearTimeout(Number(status.dataset.clearTimer || 0));
  const timer = window.setTimeout(() => {
    status.textContent = "";
    status.classList.remove("is-visible");
    delete status.dataset.clearTimer;
  }, 2600);
  status.dataset.clearTimer = String(timer);
}

function clearAddedTaskInput(input, selector = "") {
  const freshInput = selector ? $(selector) : input;
  [input, freshInput].filter(Boolean).forEach((target) => {
    target.value = "";
  });
  showTaskAddedStatus(freshInput || input);
}

async function removeTask(shift, id) {
  const config = readTaskConfig();
  config[shift] = (config[shift] || []).filter((task) => task.id !== id);
  await persistTaskConfig(config);
  renderDailyTaskLists();
}

// Extracted to js/timesheet.js: addTaskToShift


async function addCustomTask() {
  const input = $("#newTaskText");
  if (input && await addTaskToShift("morning", input.value)) clearAddedTaskInput(input, "#newTaskText");
}

async function addPmCustomTask() {
  const input = $("#newPmTaskText");
  if (input && await addTaskToShift("pm", input.value)) clearAddedTaskInput(input, "#newPmTaskText");
}

async function addManagedTask(shift, inputSelector) {
  const input = $(inputSelector);
  if (input && await addTaskToShift(shift, input.value)) clearAddedTaskInput(input, inputSelector);
}

async function addCustomTabTask(button) {
  const shift = button.dataset.shift || "";
  const input = $(\`[data-custom-task-input="\${shift}"]\`);
  if (input && await addTaskToShift(shift, input.value)) clearAddedTaskInput(input, \`[data-custom-task-input="\${shift}"]\`);
}

// Extracted to js/daily.js: setOwnedFormLocked


var REMOTE_REQUEST_TIMEOUT_MS = 12000;

function remoteRequestTimeoutError(label = "Save") {
  const error = new Error(label + " took too long. Check the connection and try again.");
  error.code = "REMOTE_REQUEST_TIMEOUT";
  return error;
}

function withRemoteRequestTimeout(promise, label = "Save", timeoutMs = REMOTE_REQUEST_TIMEOUT_MS) {
  let timer = 0;
  const timeout = new Promise((resolve, reject) => {
    timer = window.setTimeout(() => reject(remoteRequestTimeoutError(label)), timeoutMs);
  });
  return Promise.race([Promise.resolve(promise), timeout]).finally(() => window.clearTimeout(timer));
}

function remoteRequestAbortSignal(timeoutMs = REMOTE_REQUEST_TIMEOUT_MS) {
  if (typeof AbortSignal?.timeout === "function") return AbortSignal.timeout(timeoutMs);
  if (typeof AbortController !== "function") return null;
  const controller = new AbortController();
  window.setTimeout(() => controller.abort(), timeoutMs);
  return controller.signal;
}

function remoteBoardingStayPersistenceKey(stay = {}, index = 0) {
  const scheduleKey = [stay.dropoffTime || stay.scheduledDropoffTime || "", stay.pickupTime || stay.scheduledPickupTime || ""].join("|");
  return String(
    stay.id
    || stay.requestCode
    || (scheduleKey !== "|" ? scheduleKey : \`stay-\${index}\`)
  );
}

function remoteBoardingStayIsHistorical(stay = {}) {
  return ["checked out", "cancelled"].includes(String(stay.status || "").trim().toLowerCase());
}

function stripRemoteBoardingProjectionMarkers(payload = {}) {
  const clean = { ...payload };
  delete clean._remotePastBoardingCount;
  delete clean._remotePastBoardingDeferred;
  delete clean._remoteCustomerUpdatesDeferred;
  return clean;
}

async function boardingPayloadForRemoteWrite(payload = {}) {
  if (payload?.type !== "boardingDog" || !payload.id || payload._remotePastBoardingDeferred !== true) {
    return stripRemoteBoardingProjectionMarkers(payload);
  }
  const { data, error } = await cuddleStayRequest((db) => db
    .from("kennel_records")
    .select("payload")
    .eq("type", "boardingDog")
    .eq("id", payload.id)
    .limit(1)
    .maybeSingle());
  if (error) throw error;
  const savedPayload = data?.payload && typeof data.payload === "object" ? data.payload : {};
  const savedHistoricalStays = arrayValue(savedPayload.stays).filter(remoteBoardingStayIsHistorical);
  const incomingStays = arrayValue(payload.stays);
  const mergedStays = new Map();
  savedHistoricalStays.forEach((stay, index) => mergedStays.set(remoteBoardingStayPersistenceKey(stay, index), stay));
  incomingStays.forEach((stay, index) => mergedStays.set(remoteBoardingStayPersistenceKey(stay, index), stay));
  return stripRemoteBoardingProjectionMarkers({
    ...savedPayload,
    ...payload,
    stays: [...mergedStays.values()],
    customerUpdates: payload._remoteCustomerUpdatesDeferred === true
      ? arrayValue(savedPayload.customerUpdates)
      : arrayValue(payload.customerUpdates),
    latestCustomerUpdate: payload._remoteCustomerUpdatesDeferred === true
      ? savedPayload.latestCustomerUpdate || null
      : payload.latestCustomerUpdate || null,
  });
}

// A customer dog can carry staff-assigned member pricing. An upsert runs the
// INSERT guard before resolving the existing ID, incorrectly rejecting that
// unchanged pricing. Update an accessible existing row first; only insert when
// no row matched. The database still enforces ownership and pricing changes.
async function writeCustomerDogRemoteRow(row) {
  const execute = async (buildQuery) => {
    const request = cuddleStayRequest((db) => {
      const query = buildQuery(db.from("kennel_records"));
      const signal = remoteRequestAbortSignal();
      return signal && typeof query.abortSignal === "function" ? query.abortSignal(signal) : query;
    });
    const result = await withRemoteRequestTimeout(request, "Save");
    if (result.error) throw result.error;
    return result;
  };
  const updated = await execute((table) => table.update(row)
    .eq("id", row.id).eq("type", "customerDog").select("id").maybeSingle());
  if (updated.data?.id === row.id) return updated;
  if (updated.data) throw new Error("The dog save could not be confirmed. Refresh and try again.");
  const inserted = await execute((table) => table.insert(row).select("id").single());
  if (inserted.data?.id !== row.id) throw new Error("The dog save could not be confirmed. Refresh and try again.");
  return inserted;
}

async function sendPayload(payload, options = {}) {
  if (localTestMode || !supabaseClient) {
    modeLabel.textContent = localTestMode ? "Local test saved" : "Local saved";
    return { ok: true, local: true };
  }
  if (!canWriteRemoteRecord(payload)) {
    modeLabel.textContent = "Local saved";
    console.warn("Skipped remote save for record type disallowed by this session.", payload?.type);
    return { ok: true, skippedRemote: true };
  }
  if (payload?.type === "settingsUser" && !payload.removed) {
    const email = normalizeEmail(payload.email);
    const retiredDuplicates = readRecords("settingsUser").filter((record) => (
      record.id !== payload.id
      && record.removed
      && record.mergedIntoId === payload.id
      && email
      && normalizeEmail(record.email) === email
    ));
    if (retiredDuplicates.length) {
      // Retire duplicate rows remotely before saving the canonical row. This keeps
      // the database's one-active-profile constraint valid during role/member edits.
      const result = await sendPayloadBatch([...retiredDuplicates, payload], {
        ...options,
        retryIndividually: false,
      });
      modeLabel.textContent = result.ok ? "Saved" : "Save failed";
      return result;
    }
  }
  try {
    const now = new Date().toISOString();
    const remotePayload = await boardingPayloadForRemoteWrite(payload);
    const identity = await remoteWriteIdentity(remotePayload);
    const row = remoteWriteRow(remotePayload, now, identity);
    if (remotePayload.type === "customerDog") {
      // Each of its possible requests owns its timeout and abort signal.
      await writeCustomerDogRemoteRow(row);
    } else {
      const query = cuddleStayRequest((db) => db.from("kennel_records").upsert(row));
      const signal = remoteRequestAbortSignal();
      const request = signal && typeof query.abortSignal === "function" ? query.abortSignal(signal) : query;
      const { error } = await withRemoteRequestTimeout(request, "Save");
      if (error) throw error;
    }
    modeLabel.textContent = "Saved";
    return { ok: true };
  } catch (error) {
    if (!options.quiet) {
      modeLabel.textContent = "Save failed";
      showToast(\`Save failed: \${remoteSaveErrorMessage(error)}\`);
    }
    if (typeof recordTroubleshootingEvent === "function") recordTroubleshootingEvent({operation:"record.save", recordType:payload?.type, recordId:payload?.id, dogId:payload?.type === "ownedDog" ? payload.id : "", error});
    throw error;
  }
}

async function sendPayloadBatchIndividually(records = []) {
  const failures = [];
  for (const record of records) {
    try {
      await sendPayload(record, { quiet: true });
      upsertRecord(record.type, record);
    } catch (error) {
      failures.push({ record, error });
    }
  }
  return failures;
}

async function sendPayloadBatch(payloads = [], options = {}) {
  const records = arrayValue(payloads).filter((payload) => payload?.id && payload?.type);
  if (!records.length) return { ok: true, count: 0 };

  if (localTestMode || !supabaseClient) {
    records.forEach((record) => upsertRecord(record.type, record));
    modeLabel.textContent = localTestMode ? "Local batch saved" : "Local batch saved";
    return { ok: true, local: true, count: records.length };
  }

  const remoteRecords = records.filter((record) => canWriteRemoteRecord(record));
  const skippedCount = records.length - remoteRecords.length;
  if (!remoteRecords.length) {
    modeLabel.textContent = "Local batch saved";
    if (skippedCount) console.warn("Skipped remote batch save for record types disallowed by this session.", records.map((record) => record.type));
    return { ok: true, count: 0, skippedRemote: skippedCount };
  }

  try {
    const now = new Date().toISOString();
    const identity = await remoteWriteIdentity(remoteRecords[0] || {});
    const rows = remoteRecords.map((payload) => remoteWriteRow(payload, now, identity));

    // Timesheet efficiency: one Supabase upsert keeps bulk scheduling fast and avoids one network round trip per shift.
    const query = cuddleStayRequest((db) => db.from("kennel_records").upsert(rows));
    const signal = remoteRequestAbortSignal();
    const request = signal && typeof query.abortSignal === "function" ? query.abortSignal(signal) : query;
    const { error } = await withRemoteRequestTimeout(request, "Batch save");
    if (error) throw error;

    remoteRecords.forEach((record) => upsertRecord(record.type, record));
    modeLabel.textContent = "Batch saved";
    if (skippedCount) console.warn("Skipped remote batch save for record types disallowed by this session.", records.filter((record) => !remoteRecords.includes(record)).map((record) => record.type));
    return { ok: true, count: remoteRecords.length, skippedRemote: skippedCount };
  } catch (error) {
    if (remoteRecords.length > 1 && options.retryIndividually !== false) {
      console.warn("Batch save failed; retrying records one at a time.", error);
      const failures = await sendPayloadBatchIndividually(remoteRecords);
      const successCount = remoteRecords.length - failures.length;
      if (successCount > 0) {
        modeLabel.textContent = failures.length ? "Partial batch saved" : "Batch saved";
        if (failures.length) {
          console.warn(
            "Some records could not be saved after individual retry.",
            failures.map((failure) => ({
              id: failure.record?.id,
              type: failure.record?.type,
              error: remoteSaveErrorMessage(failure.error),
            })),
          );
          const partialError = new Error(\`\${successCount} records saved, but \${failures.length} could not be saved.\`);
          partialError.code = "PARTIAL_BATCH_SAVE";
          partialError.savedCount = successCount;
          partialError.failedCount = failures.length;
          partialError.failures = failures;
          if (!options.quiet) showToast(\`\${successCount} records saved. \${failures.length} could not save; refresh and retry.\`);
          if (options.allowPartialSuccess === true) {
            return { ok: false, count: successCount, failed: failures.length, skippedRemote: skippedCount };
          }
          throw partialError;
        }
        if (skippedCount) console.warn("Skipped remote batch save for record types disallowed by this session.", records.filter((record) => !remoteRecords.includes(record)).map((record) => record.type));
        return { ok: true, count: successCount, skippedRemote: skippedCount };
      }
    }
    if (!options.quiet) {
      modeLabel.textContent = "Batch save failed";
      showToast(\`Batch save failed: \${remoteSaveErrorMessage(error)}\`);
    }
    throw error;
  }
}

function remoteRecordsSignature(rows = []) {
  return rows
    .map((row) => \`\${row.type || ""}:\${row.id || ""}:\${row.updated_at || ""}\`)
    .sort()
    .join("|");
}

function activePageIsScrollSensitive() {
  return ["boardingDogsPage", "ourDogsPage"].includes(activePageId());
}

function recentlyScrolled() {
  return Date.now() - lastUserScrollAt < REMOTE_RENDER_SCROLL_IDLE_MS;
}

function flushHiddenTabRemoteRender() {
  if (document.visibilityState !== "visible" || !pendingHiddenTabRemoteRender) return;
  pendingHiddenTabRemoteRender = false;
  renderAllRecordsFromRemoteLoad();
}

function renderAllRecordsFromRemoteLoad() {
  const mark = efficiencyPerfStart("renderAllRecordsFromRemoteLoad", { minMs: 8 });
  if (document.visibilityState === "hidden") {
    pendingHiddenTabRemoteRender = true;
    efficiencyPerfEnd(mark);
    return;
  }
  try {
    if (deferredRemoteRenderTimer) {
      window.clearTimeout(deferredRemoteRenderTimer);
      deferredRemoteRenderTimer = null;
    }
    if (activePageIsScrollSensitive() && recentlyScrolled()) {
      modeLabel.textContent = "Loaded; updating after scroll";
      deferredRemoteRenderTimer = window.setTimeout(renderAllRecordsFromRemoteLoad, REMOTE_RENDER_SCROLL_IDLE_MS);
      return;
    }
    document.body.classList.add("is-bulk-rendering");
    try {
      renderAllRecords({ activeOnly: true });
    } finally {
      window.requestAnimationFrame(() => {
        document.body.classList.remove("is-bulk-rendering");
      });
    }
  } finally {
    efficiencyPerfEnd(mark);
  }
}

function realtimeSourceIsCurrentUser(row = {}) {
  const currentId = currentDbUserId();
  const rowUserId = row.user_id || row.completed_user_id || "";
  if (currentId && rowUserId && String(currentId) === String(rowUserId)) return true;
  const source = row.payload || row;
  const currentEmail = normalizeEmail(currentUser?.email || helperEmail?.value || "");
  const rowEmail = normalizeEmail(row.helper_email || row.completed_email || source.helperEmail || source.completedEmail || source.ownerEmail || source.customerEmail || "");
  return Boolean(currentEmail && rowEmail && currentEmail === rowEmail);
}

function renderAfterRealtimeTypes(types = []) {
  const typeSet = new Set(arrayValue(types).filter(Boolean));
  if (!typeSet.size) return;
  const activePage = activePageId();
  const hasAny = (items) => items.some((type) => typeSet.has(type));
  if (activePage === "emergencyPage" && typeSet.has("emergencyPlan")) window.renderEmergencyProcedures?.();

  const boardingChanged = hasAny(["boardingDog", "customerDog", "service", "kennelLocation", "kennelBuilding", "operationHours", "operationDateOverride"]);
  const dailyChanged = hasAny(["dailyTask", "dailyTaskCompletion", "careLog"]);
  const ownedDogChanged = hasAny(["ownedDog", "careLog", "customerDog", "boardingDog", "dogVaccination", "dogInternalNote", "dogActivityLog"]);
  const requestChanged = typeSet.has("request");
  const maintenanceChanged = typeSet.has("maintenance");
  const timesheetChanged = hasAny(["timesheet", "staffSchedule", "timeOffRequest", "kennelHoliday", "scheduleTemplate", "schedulePublish"]);
  const taskSchedulerChanged = hasAny(["scheduledCareTask", "ownedDog", "boardingDog", "customerDog", "service", "dailyTask", "careLog"]);

  // Efficiency flow: never render a hidden heavy page from realtime. Render only the visible work area plus shared UI.
  if (activePage === "dashboardPage" && (boardingChanged || dailyChanged || requestChanged || maintenanceChanged || timesheetChanged)) renderDashboard();
  if (activePage === "dailyPage" && dailyChanged) renderDailyTaskLists();
  if (activePage === "taskSchedulerPage" && taskSchedulerChanged) renderTaskScheduler();
  if (activePage === "ourDogsPage" && ownedDogChanged) renderOwnedDogs();
  if (activePage === "boardingDogsPage" && boardingChanged) {
    renderBoardingDogs();
    renderBoardingRequests();
  }
  if (activePage === "requestsPage" && (requestChanged || maintenanceChanged)) renderRequests();
  if (activePage === "maintenancePage" && maintenanceChanged) renderMaintenance();
  if (activePage === "timesheetPage" && timesheetChanged) {
    renderTimesheet();
    updateTimeDisplays();
  }
  if (activePage === "servicesPage" && typeSet.has("service")) renderServices();
  if (activePage === "financialsPage" && hasAny(["boardingDog", "service", "timesheet", "settingsUser", "showEvent", "financialTransaction"])) {
    renderFinancials();
  }
  if (activePage === "settingsUsersPage" && hasAny(["settingsUser", "boardingAgreement", "boardingDog"])) renderSettingsUsers();
  if (activePage === "settingsKennelLocationsPage" && hasAny(["kennelLocation", "kennelBuilding"])) renderKennelLocations();
  if (activePage === "settingsHoursPage" && hasAny(["operationHours", "operationDateOverride"])) renderOperationHoursSettings();
  if (activePage === "settingsAlertsPage" && hasAny(["notificationPreference", "notificationLog"])) renderSettingsAlerts();
  if (activePage === "settingsAuditLogPage" && typeSet.has("auditLog")) renderAuditLog();
  if (activePage === "customerPage" && hasAny(["customerDog", "boardingDog"])) renderCustomerDogs();
  if (activePage === "customerRequestsPage" && hasAny(["boardingDog", "boardingAgreement"])) renderCustomerRequests();
  if (activePage === "customerUpdatesPage" && hasAny(["boardingDog", "customerDog", "reservationCustomerUpdate", "showResult"])) renderCustomerUpdates();
  if (activePage === "customerFilesPage" && hasAny(["boardingDog", "customerDog", "boardingAgreement"])) renderCustomerFiles();

  if (typeSet.has("notificationLog") || typeSet.has("notificationRead")) renderNotifications();
  renderSharedRecords();
}

function scheduleRealtimeRender(types = []) {
  arrayValue(types).forEach((type) => {
    if (type) realtimePendingTypes.add(type);
  });
  if (realtimeRenderTimer) window.clearTimeout(realtimeRenderTimer);
  realtimeRenderTimer = window.setTimeout(() => {
    const pending = [...realtimePendingTypes];
    realtimePendingTypes.clear();
    realtimeRenderTimer = null;
    renderAfterRealtimeTypes(pending);
  }, 250);
}

function scheduledCareTaskRemoteWindow(anchorDate = "") {
  const anchor = dateOnly(anchorDate || (typeof taskSchedulerAnchorDate !== "undefined" ? taskSchedulerAnchorDate : "") || todayDate()) || todayDate();
  return {
    start: addDays(anchor, -45),
    end: addDays(anchor, 62),
  };
}

function dailyTaskWorkspaceWindow(pageId = activePageId()) {
  const normalizedPageId = normalizePageId(pageId || activePageId());
  if (normalizedPageId === "dashboardPage") {
    const detailDate = dateOnly($("#dashboardDate")?.value || todayDate()) || todayDate();
    const selected = new Date(\`\${detailDate}T12:00:00\`);
    const start = localDateKey(new Date(selected.getFullYear(), selected.getMonth(), 1, 12));
    const end = localDateKey(new Date(selected.getFullYear(), selected.getMonth() + 1, 0, 12));
    return { start, end, detailDate };
  }
  if (normalizedPageId === "taskSchedulerPage") {
    const detailDate = dateOnly(typeof taskSchedulerAnchorDate !== "undefined" ? taskSchedulerAnchorDate : todayDate()) || todayDate();
    return { start: addDays(detailDate, -7), end: addDays(detailDate, 7), detailDate };
  }
  const detailDate = dateOnly(normalizedPageId === "dailyPage" ? currentDailyDate() : todayDate()) || todayDate();
  return { start: detailDate, end: detailDate, detailDate };
}

function pageRemoteScopeKey(pageId = activePageId()) {
  const normalizedPageId = normalizePageId(pageId || activePageId());
  if (["dashboardPage", "dailyPage", "taskSchedulerPage"].includes(normalizedPageId)) {
    const windowBounds = dailyTaskWorkspaceWindow(normalizedPageId);
    return \`\${normalizedPageId}:\${windowBounds.start}:\${windowBounds.end}:\${windowBounds.detailDate}\`;
  }
  return normalizedPageId;
}

function scheduledCareTaskDateIsLoaded(date = "") {
  const taskDate = dateOnly(date);
  if (!taskDate || localTestMode || !supabaseClient) return true;
  if (!scheduledCareTaskRemoteWindowStart || !scheduledCareTaskRemoteWindowEnd) return false;
  return taskDate >= scheduledCareTaskRemoteWindowStart && taskDate <= scheduledCareTaskRemoteWindowEnd;
}

function scheduledCareTaskWindowCoversAnchor(anchorDate = "") {
  const anchor = dateOnly(anchorDate);
  if (!anchor || !scheduledCareTaskRemoteWindowStart || !scheduledCareTaskRemoteWindowEnd) return false;
  return anchor >= addDays(scheduledCareTaskRemoteWindowStart, 14)
    && anchor <= addDays(scheduledCareTaskRemoteWindowEnd, -14);
}

async function refreshScheduledCareTaskWindow(anchorDate = "") {
  if (localTestMode || !supabaseClient || scheduledCareTaskWindowCoversAnchor(anchorDate)) return;
  const requestId = ++scheduledCareTaskWindowRequestSequence;
  if (remoteLoadPromise) await remoteLoadPromise.catch(() => {});
  if (requestId !== scheduledCareTaskWindowRequestSequence) return;
  return loadRemoteRecords({
    types: ["scheduledCareTask"],
    pageId: "taskSchedulerPage",
    scheduledCareTaskAnchorDate: anchorDate,
    fullRefresh: true,
    showLoader: false,
    quiet: true,
  });
}

async function fetchRemoteRecordRowsForType(type, options = {}) {
  const mark = efficiencyPerfStart(\`fetchRemoteRecordRowsForType:\${type}\`, { minMs: 1 });
  const pageSize = 1000;
  const rows = [];
  let from = 0;
  const sinceUpdatedAt = normalizeIsoTimestamp(options.sinceUpdatedAt || "");
  try {
    if (type === "boardingDog" && options.boardingRosterFilter) {
      const offset = Math.max(0, Number(options.boardingRosterOffset || 0));
      const { data, error } = await cuddleStayRequest((db) => db.rpc("kennel_boarding_records_for_filter", {
        p_filter: options.boardingRosterFilter,
        p_limit: BOARDING_ROSTER_REMOTE_PAGE_SIZE,
        p_offset: offset,
      }));
      if (error) throw error;
      const scopedRows = data || [];
      const reportedTotal = Number(scopedRows[0]?.total_count || 0);
      if (Number.isFinite(reportedTotal)) boardingRosterRemoteTotalRows = reportedTotal;
      scopedRows.forEach((row) => {
        if (row && Object.prototype.hasOwnProperty.call(row, "total_count")) delete row.total_count;
      });
      rows.push(...scopedRows);
      boardingRosterRemoteRowCount = offset + scopedRows.length;
      lastRemoteRecordFetchModesByType.set(type, offset ? "scoped-append" : "scoped-full");
      return rows;
    }
    if (type === "boardingDog" && options.boardingActiveOnly === true) {
      const { data, error } = await cuddleStayRequest((db) => db.rpc("kennel_active_boarding_records", {
        p_since_updated_at: sinceUpdatedAt || null,
      }));
      if (error) throw error;
      const scopedRows = data || [];
      const reportedTotal = Number(scopedRows[0]?.total_count || 0);
      if (Number.isFinite(reportedTotal)) boardingDogRemoteTotalCount = Math.max(boardingDogRemoteTotalCount, reportedTotal);
      scopedRows.forEach((row) => {
        if (row && Object.prototype.hasOwnProperty.call(row, "total_count")) delete row.total_count;
      });
      rows.push(...scopedRows);
      lastRemoteRecordFetchModesByType.set(type, sinceUpdatedAt ? "delta" : "scoped-full");
      return rows;
    }
    if (type === "boardingDog" && options.boardingFullHistory !== true) {
      const { data, error } = await cuddleStayRequest((db) => db.rpc("kennel_boarding_roster_records", {
        p_since_updated_at: sinceUpdatedAt || null,
      }));
      if (error) throw error;
      const scopedRows = data || [];
      const reportedTotal = Number(scopedRows[0]?.total_count || 0);
      if (Number.isFinite(reportedTotal)) boardingDogRemoteTotalCount = Math.max(boardingDogRemoteTotalCount, reportedTotal);
      scopedRows.forEach((row) => {
        if (row && Object.prototype.hasOwnProperty.call(row, "total_count")) delete row.total_count;
      });
      rows.push(...scopedRows);
      boardingDogFullHistoryLoaded = !sinceUpdatedAt;
      lastRemoteRecordFetchModesByType.set(type, sinceUpdatedAt ? "delta" : "scoped-full");
      return rows;
    }
    if (type === "dailyTask" && options.dailyTaskWindow) {
      const windowBounds = options.dailyTaskWindow;
      const { data, error } = await cuddleStayRequest((db) => db.rpc("kennel_daily_task_records_window", {
        p_start_date: windowBounds.start,
        p_end_date: windowBounds.end,
        p_since_updated_at: sinceUpdatedAt || null,
      }));
      if (error) throw error;
      rows.push(...(data || []));
      lastRemoteRecordFetchModesByType.set(type, sinceUpdatedAt ? "delta" : "scoped-full");
      return rows;
    }
    if (type === "calendarNote" && options.calendarNoteWindow) {
      const windowBounds = options.calendarNoteWindow;
      const { data, error } = await cuddleStayRequest((db) => db.rpc("kennel_calendar_notes_window", {
        p_start_date: windowBounds.start,
        p_end_date: windowBounds.end,
        p_since_updated_at: sinceUpdatedAt || null,
      }));
      if (error) throw error;
      rows.push(...(data || []));
      lastRemoteRecordFetchModesByType.set(type, sinceUpdatedAt ? "delta" : "scoped-full");
      return rows;
    }
    if (type === "scheduledCareTask") {
      const windowBounds = scheduledCareTaskRemoteWindow(options.scheduledCareTaskAnchorDate || "");
      const { data, error } = await cuddleStayRequest((db) => db.rpc("kennel_scheduled_care_tasks_window", {
        p_start_date: windowBounds.start,
        p_end_date: windowBounds.end,
        p_since_updated_at: sinceUpdatedAt || null,
      }));
      if (error) throw error;
      rows.push(...(data || []));
      scheduledCareTaskRemoteWindowStart = windowBounds.start;
      scheduledCareTaskRemoteWindowEnd = windowBounds.end;
      return rows;
    }
    while (true) {
      const { data, error } = await cuddleStayRequest((db) => {
        let query = db
          .from("kennel_records")
          .select("id,type,payload,helper_email,user_id,submitted_at,updated_at")
          .eq("type", type);
        if (sinceUpdatedAt) query = query.gte("updated_at", sinceUpdatedAt);
        if (type === "notificationLog") query = query.gte("submitted_at", notificationRetentionCutoffIso());
        return query
          .order("updated_at", { ascending: false })
          .range(from, from + pageSize - 1);
      });
      if (error) throw error;
      rows.push(...(data || []));
      if (!data || data.length < pageSize) {
        if (type === "boardingDog") {
          boardingDogFullHistoryLoaded = true;
          boardingDogRemoteTotalCount = rows.length;
        }
        return rows;
      }
      from += pageSize;
    }
  } finally {
    mark.details = \`(\${sinceUpdatedAt ? "delta" : "full"}, \${rows.length} rows)\`;
    efficiencyPerfEnd(mark);
  }
}

function notificationRetentionCutoffIso() {
  return new Date(Date.now() - NOTIFICATION_RETENTION_DAYS * 24 * 60 * 60 * 1000).toISOString();
}

async function fetchRemoteRecordRows(types = remoteRecordTypesForCurrentApp(), options = {}) {
  const mark = efficiencyPerfStart("fetchRemoteRecordRows", { minMs: 2 });
  const remoteTypes = uniqueRemoteRecordTypes(types);
  lastRemoteRecordFetchFailedTypes = new Set();
  lastRemoteRecordFetchModesByType.clear();
  let rows = [];
  try {
    if (!remoteTypes.length) return [];
    const batches = await Promise.all(remoteTypes.map(async (type) => {
      try {
        const sinceUpdatedAt = deltaSinceUpdatedAtForType(type, options);
        lastRemoteRecordFetchModesByType.set(type, sinceUpdatedAt ? "delta" : "full");
        return await withTimeout(fetchRemoteRecordRowsForType(type, {
          sinceUpdatedAt,
          // Compact staff roster rows intentionally omit archived stays and photo
          // data. Owner requests already run under customer RLS and need the
          // original rows, including on a cold load of the Updates page.
          boardingFullHistory: options.boardingFullHistory === true
            || (type === "boardingDog" && isCustomerRole()),
          scheduledCareTaskAnchorDate: options.scheduledCareTaskAnchorDate || "",
          dailyTaskWindow: type === "dailyTask"
            ? (options.pageId === "dashboardPage" && dashboardTimelineRequestedDate
              ? { start: dashboardTimelineRequestedDate, end: dashboardTimelineRequestedDate, detailDate: dashboardTimelineRequestedDate }
              : dailyTaskWorkspaceWindow(options.pageId || activePageId()))
            : null,
          calendarNoteWindow: type === "calendarNote" ? dailyTaskWorkspaceWindow(options.pageId || activePageId()) : null,
          boardingRosterFilter: type === "boardingDog" ? options.boardingRosterFilter || "" : "",
          boardingRosterOffset: type === "boardingDog" ? Number(options.boardingRosterOffset || 0) : 0,
          boardingActiveOnly: type === "boardingDog"
            && ["dashboardPage", "dailyPage", "taskSchedulerPage", "boardingDogsPage"].includes(options.pageId)
            && options.boardingFullHistory !== true
            && !boardingDogFullHistoryLoaded,
        }), REMOTE_TYPE_LOAD_TIMEOUT_MS, \`Remote \${type} records load\`);
      } catch (error) {
        lastRemoteRecordFetchFailedTypes.add(type);
        console.warn(\`Remote \${type} records could not load.\`, error);
        return [];
      }
    }));
    rows = batches
      .flat()
      .sort((a, b) => String(b.updated_at || "").localeCompare(String(a.updated_at || "")));
    return rows;
  } finally {
    mark.details = \`(\${remoteTypes.length} types, \${rows.length} rows)\`;
    efficiencyPerfEnd(mark);
  }
}

async function fetchRemoteDailyTaskCompletionRows(pageId = activePageId(), config = readTaskConfig()) {
  const windowBounds = pageId === "dashboardPage" && dashboardTimelineRequestedDate
    ? { start: dashboardTimelineRequestedDate, end: dashboardTimelineRequestedDate, detailDate: dashboardTimelineRequestedDate }
    : dailyTaskWorkspaceWindow(pageId);
  const { data, error } = await cuddleStayRequest((db) => db.rpc("kennel_daily_task_completion_snapshot", {
    p_start_date: windowBounds.start,
    p_end_date: windowBounds.end,
    p_detail_date: windowBounds.detailDate,
  }));
  if (error) throw error;
  const snapshot = Array.isArray(data) ? data[0] || {} : data || {};
  dailyTaskCompletionCountByDate = new Map(
    Object.entries(snapshot.counts || {}).map(([date, count]) => [dateOnly(date), Number(count || 0)]),
  );
  const cycleRows = typeof fetchTaskCycleCompletionRows === "function"
    ? await cuddleStayRequest((db) => fetchTaskCycleCompletionRows(db, config, windowBounds.detailDate)) : [];
  return [...new Map([...arrayValue(snapshot.details), ...cycleRows].map((row) => [row.id, row])).values()];
}

function remoteTaskCompletionSignature(rows = []) {
  const detailSignature = rows
    .map((row) => [row.id || "", row.work_date || "", row.shift || "", row.task_id || "", row.updated_at || row.completed_at || ""].join(":"))
    .sort()
    .join("|");
  const countSignature = [...dailyTaskCompletionCountByDate.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([date, count]) => \`\${date}:\${count}\`)
    .join("|");
  return \`\${detailSignature}||counts:\${countSignature}\`;
}

function remoteDailyTaskCompletionSetupMissing(error) {
  const message = String(error?.message || "");
  const code = String(error?.code || "");
  return (
    /daily_task_completions|schema cache|relation .* does not exist|could not find/i.test(message)
    || code === "42501"
    || /permission denied|insufficient_privilege|not allowed/i.test(message)
  );
}

function normalizeNotificationReadRow(row = {}) {
  return {
    id: row.id || \`\${row.notification_id || row.notificationId || ""}:\${row.reader_key || row.readerKey || ""}\`,
    notificationId: row.notification_id || row.notificationId || "",
    readerKey: row.reader_key || row.readerKey || "",
    readerEmail: row.reader_email || row.readerEmail || "",
    readAt: row.read_at || row.readAt || new Date().toISOString(),
  };
}

function mergeNotificationReadRows(rows = [], options = {}) {
  const normalized = arrayValue(rows).map(normalizeNotificationReadRow).filter((row) => row.notificationId && row.readerKey);
  mergeRecords("notificationRead", normalized, { replaceLocal: options.replaceLocal === true });
  return normalized;
}

async function fetchRemoteNotificationReadRows() {
  if (!notificationReadSyncAvailable || localTestMode || !supabaseClient) return [];
  const since = addDays(todayDate(), -120);
  const { data, error } = await cuddleStayRequest((db) => db
    .from("notification_reads")
    .select("id,notification_id,reader_key,reader_email,read_at")
    .gte("read_at", since)
    .order("read_at", { ascending: false })
    .limit(2000));

  if (error) {
    const message = String(error.message || "");
    if (/notification_reads|schema cache|relation .* does not exist/i.test(message)) {
      notificationReadSyncAvailable = false;
      console.warn("Notification read sync is pending the Supabase migration.", error);
      return [];
    }
    throw error;
  }

  return mergeNotificationReadRows(data || [], { replaceLocal: true });
}

function handleRealtimeNotificationReadChange(change = {}) {
  const row = change.new || change.record || {};
  if (!row) return;
  mergeNotificationReadRows([row], { replaceLocal: false });
  scheduleRealtimeRender(["notificationRead"]);
}

// Efficiency flow: overlapping remote loads keep the current promise and queue missing active-page types for the next pass.
function remoteLoadRequestKey(types = []) {
  return uniqueRemoteRecordTypes(types).slice().sort().join("|");
}

function queueRemoteRecordLoad(types = [], options = {}) {
  uniqueRemoteRecordTypes(types).forEach((type) => remoteLoadQueuedTypes.add(type));
  remoteLoadQueuedRender = remoteLoadQueuedRender || options.render !== false;
  remoteLoadQueuedPageId = options.pageId || remoteLoadQueuedPageId || activePageId();
}

function flushQueuedRemoteRecordLoad() {
  const queuedTypes = [...remoteLoadQueuedTypes];
  const queuedRender = remoteLoadQueuedRender;
  const queuedPageId = remoteLoadQueuedPageId;

  remoteLoadQueuedTypes.clear();
  remoteLoadQueuedRender = false;
  remoteLoadQueuedPageId = "";

  if (!queuedTypes.length || localTestMode || !supabaseClient) return;
  window.setTimeout(() => {
    loadRemoteRecords({
      types: queuedTypes,
      render: queuedRender,
      pageId: queuedPageId || activePageId(),
      showLoader: false,
      quiet: true,
    }).catch((error) => console.warn("Queued remote page sync failed.", error));
  }, 0);
}

function remoteLoadShouldRenderActivePage(options = {}, loadedRemoteTypes = [], loadingPageId = activePageId()) {
  if (options.render === false) return false;
  const currentPageId = activePageId();
  if (!options.pageId || currentPageId === loadingPageId) return true;
  const loadedTypes = new Set(uniqueRemoteRecordTypes(loadedRemoteTypes));
  const currentPageTypes = remoteRecordTypesForPage(currentPageId);
  return currentPageTypes.length > 0 && currentPageTypes.every((type) => loadedTypes.has(type));
}

async function loadBoardingDogHistoryRecords() {
  if (localTestMode || !supabaseClient || boardingDogFullHistoryLoaded) return;
  if (boardingDogHistoryLoadPromise) return boardingDogHistoryLoadPromise;
  boardingDogHistoryLoadPromise = (async () => {
    if (remoteLoadPromise) await remoteLoadPromise.catch(() => {});
    if (boardingDogFullHistoryLoaded) return;
    await loadRemoteRecords({
      types: ["boardingDog"],
      pageId: "boardingDogsPage",
      boardingFullHistory: true,
      fullRefresh: true,
      showLoader: false,
      quiet: true,
    });
  })();
  try {
    return await boardingDogHistoryLoadPromise;
  } finally {
    boardingDogHistoryLoadPromise = null;
  }
}

function resetBoardingRosterDemandState() {
  boardingRosterRequestedFilter = localTestMode || !supabaseClient ? boardingDogRosterFilter : "";
  boardingRosterLoadingFilter = "";
  boardingRosterLoadedFilter = boardingRosterRequestedFilter;
  boardingRosterRemoteRowCount = 0;
  boardingRosterRemoteTotalRows = 0;
  boardingRosterVisibleLimit = BOARDING_ROSTER_RENDER_PAGE_SIZE;
  const search = $("#boardingDogSearch");
  if (search) search.value = "";
}

async function loadBoardingRosterCounts(options = {}) {
  if (localTestMode || !supabaseClient) {
    if (typeof boardingRosterCountMapFromRecords === "function") {
      boardingRosterCounts = boardingRosterCountMapFromRecords(readRecords("boardingDog").filter((record) => !record.removed));
      boardingDogRemoteTotalCount = Number(boardingRosterCounts["All Boarding Dogs"] || 0);
    }
    boardingRosterCountsLoadedAt = Date.now();
    if (activePageId() === "boardingDogsPage") renderBoardingDogs();
    return boardingRosterCounts;
  }
  if (!options.force && boardingRosterCountsLoadedAt && Date.now() - boardingRosterCountsLoadedAt < BOARDING_ROSTER_COUNTS_CACHE_TTL_MS) {
    if (activePageId() === "boardingDogsPage") renderBoardingDogs();
    return boardingRosterCounts;
  }
  if (boardingRosterCountLoadPromise) return boardingRosterCountLoadPromise;
  boardingRosterCountLoadPromise = (async () => {
    const { data, error } = await cuddleStayRequest((db) => db.rpc("kennel_boarding_roster_summary"));
    if (error) throw error;
    const summary = Array.isArray(data) ? data[0] || {} : data || {};
    const summaryRecords = arrayValue(summary.records).map((row) => ({
      ...(row?.payload && typeof row.payload === "object" ? row.payload : {}),
      id: row?.id || row?.payload?.id || "",
      sourceType: "boardingDog",
    })).filter((record) => record.id);
    boardingRosterCounts = typeof boardingRosterCountMapFromRecords === "function"
      ? boardingRosterCountMapFromRecords(summaryRecords)
      : { "All Boarding Dogs": summaryRecords.length };
    boardingDogRemoteTotalCount = Number(boardingRosterCounts["All Boarding Dogs"] || summary.rawCount || 0);
    boardingRosterCountsLoadedAt = Date.now();
    if (activePageId() === "boardingDogsPage") renderBoardingDogs();
    return boardingRosterCounts;
  })();
  try {
    return await boardingRosterCountLoadPromise;
  } finally {
    boardingRosterCountLoadPromise = null;
  }
}

async function loadBoardingDogRosterRecords(filter = boardingDogRosterFilter, options = {}) {
  const normalizedFilter = boardingRosterFilters().includes(filter) ? filter : boardingRosterFilterLabel(filter);
  const append = options.append === true && boardingRosterLoadedFilter === normalizedFilter;
  boardingDogRosterFilter = normalizedFilter;
  boardingRosterRequestedFilter = normalizedFilter;
  boardingRosterLoadingFilter = normalizedFilter;
  if (!append) {
    boardingRosterLoadedFilter = "";
    boardingRosterRemoteRowCount = 0;
    boardingRosterRemoteTotalRows = 0;
    boardingRosterVisibleLimit = BOARDING_ROSTER_RENDER_PAGE_SIZE;
  }
  renderBoardingDogs();
  if (localTestMode || !supabaseClient) {
    boardingRosterLoadedFilter = normalizedFilter;
    boardingRosterLoadingFilter = "";
    renderBoardingDogs();
    return;
  }
  if (remoteLoadPromise) await remoteLoadPromise.catch(() => {});
  await loadRemoteRecords({
    types: ["boardingDog", "service", "kennelLocation", "kennelBuilding", "operationHours", "operationDateOverride"],
    pageId: "boardingDogsPage",
    boardingRosterFilter: normalizedFilter,
    boardingRosterOffset: append ? boardingRosterRemoteRowCount : 0,
    fullRefresh: true,
    showLoader: false,
    quiet: true,
  });
  if (!lastRemoteRecordFetchFailedTypes.has("boardingDog")) boardingRosterLoadedFilter = normalizedFilter;
  boardingRosterLoadingFilter = "";
  renderBoardingDogs();
}

var remoteLoadReadScope = "";

async function loadRemoteRecords(options = {}) {
  const mark = efficiencyPerfStart("loadRemoteRecords");
  if (localTestMode || !supabaseClient) {
    modeLabel.textContent = localTestMode ? "Local test mode" : "Local only";
    efficiencyPerfEnd(mark);
    return;
  }

  const requestedRemoteTypes = uniqueRemoteRecordTypes(options.types || (options.pageId ? remoteRecordTypesForPage(options.pageId) : remoteRecordTypesForCurrentApp()));
  if (!requestedRemoteTypes.length) {
    efficiencyPerfEnd(mark);
    return;
  }

  const loadingPageId = options.pageId || activePageId();
  const showPageLoader = options.showLoader !== false && options.render !== false;
  const quietLoad = options.quiet === true || options.silent === true;
  const deltaLoad = options.fullRefresh !== true && options.delta !== false;
  const readScope = syncMetaScopeKey();
  if (remoteLoadPromise) {
    if (remoteLoadReadScope !== readScope) {
      await remoteLoadPromise.catch(() => {});
      if (readScope !== syncMetaScopeKey()) return;
      return loadRemoteRecords(options);
    }
    const missingTypes = requestedRemoteTypes.filter((type) => !remoteLoadActiveTypes.has(type));
    if (missingTypes.length) {
      queueRemoteRecordLoad(missingTypes, options);
      if (remoteLoadStartedAt && Date.now() - remoteLoadStartedAt > REMOTE_LOAD_STALE_MS) {
        console.warn("Remote record load is stale; queued missing active-page types for follow-up.", missingTypes);
      }
    }
    efficiencyPerfEnd(mark);
    return remoteLoadPromise;
  }

  remoteLoadActiveTypes = new Set(requestedRemoteTypes);
  remoteLoadReadScope = readScope;
  remoteLoadInProgress = true;
  remoteLoadStartedAt = Date.now();
  const loadRequestId = ++remoteLoadRequestSequence;
  if (syncNowButton) syncNowButton.disabled = true;
  if (showPageLoader) setAppPageLoading(loadingPageId, true, "Syncing records");
  const showPageActivityProgress = pageActivityProgressEligible(loadingPageId) && options.render !== false && options.silent !== true;
  if (showPageActivityProgress) startPageActivityProgress(loadingPageId, pageActivityProgressLabel(loadingPageId, "loading"));
  if (options.silent !== true) setSyncBadgeState("refreshing");
  let pageActivityProgressSettled = false;
  const settleRemotePageProgress = (label, failed = false) => {
    if (!showPageActivityProgress || pageActivityProgressSettled) return;
    pageActivityProgressSettled = true;
    if (failed) failPageActivityProgress(loadingPageId, label || "Load failed");
    else finishPageActivityProgress(loadingPageId, label || "Updated");
  };

  let loadPromise = null;
  loadPromise = (async () => {
    try {
      const data = await withTimeout(fetchRemoteRecordRows(requestedRemoteTypes, {
        delta: deltaLoad,
        pageId: loadingPageId,
        boardingFullHistory: options.boardingFullHistory === true,
        boardingRosterFilter: options.boardingRosterFilter || "",
        boardingRosterOffset: Number(options.boardingRosterOffset || 0),
        scheduledCareTaskAnchorDate: options.scheduledCareTaskAnchorDate || "",
      }), REMOTE_LOAD_STALE_MS, "Remote record load");
      if (readScope !== syncMetaScopeKey()) return;
      if (showPageActivityProgress) setPageActivityProgress(loadingPageId, 52, pageActivityProgressLabel(loadingPageId, "preparing"));
      const failedRemoteTypes = new Set(lastRemoteRecordFetchFailedTypes || []);
      const loadedRemoteTypes = requestedRemoteTypes.filter((type) => !failedRemoteTypes.has(type));
      loadedRemoteTypes.forEach((type) => {
        if (lastRemoteRecordFetchModesByType.get(type) === "full") remoteTypesFullyLoadedInMemory.add(type);
      });
      if (!loadedRemoteTypes.length) {
        updateSyncMetaForLoad(requestedRemoteTypes, data || [], failedRemoteTypes, { delta: deltaLoad });
        throw appTimeoutError("Remote record load");
      }

      let taskCompletionRows = [];
      let taskCompletionRowsLoaded = false;
      if (dailyTaskCompletionSyncAvailable && requestedRemoteTypes.includes("dailyTask") && !failedRemoteTypes.has("dailyTask")) {
        try {
          taskCompletionRows = await withTimeout(fetchRemoteDailyTaskCompletionRows(loadingPageId, taskTemplateRecordFromRows(data || [])?.config || readTaskConfig()), 10000, "Daily task completion load");
          if (readScope !== syncMetaScopeKey()) return;
          taskCompletionRowsLoaded = true;
          mergeDailyTaskCompletionRecords(taskCompletionRows, { replaceLocal: true });
        } catch (completionError) {
          if (remoteDailyTaskCompletionSetupMissing(completionError)) {
            dailyTaskCompletionSyncAvailable = false;
            console.warn("Daily task completion sync is pending the Supabase migration.", completionError);
          } else {
            console.warn("Daily task completions could not load.", completionError);
          }
        }
      }

      if (typeof fetchRemoteNotificationReadRows === "function" && requestedRemoteTypes.includes("notificationLog") && !failedRemoteTypes.has("notificationLog")) {
        await fetchRemoteNotificationReadRows().catch((error) => {
          console.warn("Notification read receipts could not load.", error);
        });
      }

      if (readScope !== syncMetaScopeKey()) return;
      const requestKey = remoteLoadRequestKey(requestedRemoteTypes);
      const failedSignature = failedRemoteTypes.size ? "||failed:" + [...failedRemoteTypes].sort().join(",") : "";
      const nextTaskCompletionSignature = remoteTaskCompletionSignature(taskCompletionRows);
      const taskCompletionChanged = taskCompletionRowsLoaded && nextTaskCompletionSignature !== lastRemoteTaskCompletionSignature;
      if (taskCompletionRowsLoaded) lastRemoteTaskCompletionSignature = nextTaskCompletionSignature;
      const nextSignature = requestKey + failedSignature + "||" + remoteRecordsSignature(data || []) + "||dailyTaskCompletions:" + nextTaskCompletionSignature;
      const previousSignature = lastRemoteRecordsSignatureByRequest.get(requestKey);
      const hasFullLoadedTypes = loadedRemoteTypes.some((type) => lastRemoteRecordFetchModesByType.get(type) !== "delta");
      const remoteDataChanged = hasFullLoadedTypes ? nextSignature !== previousSignature : Boolean((data || []).length || taskCompletionChanged);
      lastRemoteRecordsSignatureByRequest.set(requestKey, nextSignature);
      lastRemoteRecordsSignature = nextSignature;
      updateSyncMetaForLoad(requestedRemoteTypes, data || [], failedRemoteTypes, { delta: deltaLoad });

      if (!remoteDataChanged) {
        if (!failedRemoteTypes.size) {
          lastSuccessfulRemoteLoadFinishedAt = Date.now();
          lastRemoteLoadFinishedAt = lastSuccessfulRemoteLoadFinishedAt;
        }
        setSyncBadgeState(failedRemoteTypes.size ? "partial" : "synced", { finishedAt: lastSuccessfulRemoteLoadFinishedAt });
        settleRemotePageProgress(pageActivityProgressLabel(loadingPageId, failedRemoteTypes.size ? "partial" : "updated"));
        return;
      }

      const remoteTypes = loadedRemoteTypes;
      const grouped = Object.fromEntries(remoteTypes.map((type) => [type, []]));
      (data || []).forEach((row) => {
        if (!grouped[row.type]) return;
        const payload = row.payload && typeof row.payload === "object" ? { ...row.payload } : row.payload;
        if (payload && typeof payload === "object" && row.updated_at) {
          const remoteUpdatedAt = Date.parse(row.updated_at);
          const payloadUpdatedAt = Date.parse(payload.updatedAt || payload.submittedAt || "");
          if (Number.isFinite(remoteUpdatedAt) && (!Number.isFinite(payloadUpdatedAt) || remoteUpdatedAt > payloadUpdatedAt)) {
            payload.updatedAt = row.updated_at;
          }
        }
        grouped[row.type].push(payload);
      });

      const loadedRemoteTaskTemplate = applyRemoteTaskTemplate(data || []);
      const taskTemplateLoaded = requestedRemoteTypes.includes(TASK_TEMPLATE_RECORD_TYPE) && !failedRemoteTypes.has(TASK_TEMPLATE_RECORD_TYPE);
      if (taskTemplateLoaded && !loadedRemoteTaskTemplate && currentRole() === "admin") await saveTaskTemplateConfig(readTaskConfig());
      remoteTypes.filter((type) => type !== TASK_TEMPLATE_RECORD_TYPE).forEach((type) => {
        const fetchMode = lastRemoteRecordFetchModesByType.get(type);
        const replaceLocal = !["delta", "scoped-append"].includes(fetchMode);
        mergeRecords(type, grouped[type] || [], { replaceLocal });
      });
      if (currentUser) {
        currentUser.role = roleForAccount(currentUser);
        applyCurrentUserThemePreference();
        safeLocalStorageSetItem(stateKeys.session, JSON.stringify(currentUser), { quiet: true });
      }
      if (options.syncCustomerAccessProfiles === true) await syncMissingCustomerAccessProfiles();
      if (options.syncLegacyDogModel === true) await syncLegacyDogModelRecords();
      if (remoteLoadShouldRenderActivePage(options, loadedRemoteTypes, loadingPageId)) {
        if (showPageActivityProgress) setPageActivityProgress(loadingPageId, 58, pageActivityProgressLabel(loadingPageId, "rendering"));
        renderAllRecordsFromRemoteLoad();
      } else if (efficiencyPerfEnabled()) {
        console.info(\`[efficiency] skipped stale remote render #\${loadRequestId}: \${loadingPageId} -> \${activePageId()}\`);
      }
      updateNavigationAccess();
      updateHeaderUser();
      if (!failedRemoteTypes.size) {
        lastSuccessfulRemoteLoadFinishedAt = Date.now();
        lastRemoteLoadFinishedAt = lastSuccessfulRemoteLoadFinishedAt;
      }
      setSyncBadgeState(failedRemoteTypes.size ? "partial" : "synced", { finishedAt: lastSuccessfulRemoteLoadFinishedAt });
      settleRemotePageProgress(pageActivityProgressLabel(loadingPageId, failedRemoteTypes.size ? "partial" : "updated"));
    } catch (error) {
      settleRemotePageProgress(pageActivityProgressLabel(loadingPageId, "failed"), true);
      setSyncBadgeState("failed");
      if (quietLoad) console.warn("Records could not load.", error);
      else showToast(\`Records could not load: \${error.message}\`);
    } finally {
      if (remoteLoadPromise === loadPromise) remoteLoadPromise = null;
      remoteLoadActiveTypes.clear();
      remoteLoadInProgress = false;
      remoteLoadStartedAt = 0;
      lastRemoteLoadFinishedAt = Date.now();
      if (syncNowButton) syncNowButton.disabled = false;
      if (showPageLoader) setAppPageLoading(loadingPageId, false);
      efficiencyPerfEnd(mark);
      flushQueuedRemoteRecordLoad();
    }
  })();

  remoteLoadPromise = loadPromise;
  return loadPromise;
}

function handleRealtimeKennelRecordChange(change = {}) {
  const row = change.new || change.record || change.old || {};
  const type = row.type || "";
  if (!type) return;
  if (type === "boardingDog") {
    boardingRosterCountsLoadedAt = 0;
    if (activePageId() === "boardingDogsPage") {
      loadBoardingRosterCounts({ force: true }).catch((error) => console.warn("Boarding roster totals could not refresh.", error));
    }
  }
  if (recordTypes().includes(type) && row.payload) {
    mergeRecords(type, [row.payload], { replaceLocal: false });
  }
  if (["boardingDog", "service", "timesheet", "settingsUser", "showEvent", "financialTransaction"].includes(type)) {
    if (typeof financialPersistedLedgerState !== "undefined") {
      financialPersistedLedgerState = { ...(financialPersistedLedgerState || {}), needs_rebuild: true, source_changed_at: row.updated_at || new Date().toISOString() };
    }
    if (activePageId() === "financialsPage" && currentRole() === "admin" && typeof rebuildPersistedFinancialLedger === "function") {
      rebuildPersistedFinancialLedger();
    }
  }
  if (type === TASK_TEMPLATE_RECORD_TYPE && row.payload) applyRemoteTaskTemplate([row]);
  if (!realtimeSourceIsCurrentUser(row)) scheduleRealtimeRender([type]);
}

function handleRealtimeTaskCompletionChange(change = {}) {
  const row = change.new || change.record || change.old || {};
  if (!row?.id) return;
  const existed = readRecords("dailyTaskCompletion").some((record) => record.id === row.id);
  mergeDailyTaskCompletionRecords([row], { replaceLocal: false });
  const workDate = dateOnly(row.work_date || row.workDate || row.date || "");
  if (workDate && !existed) {
    dailyTaskCompletionCountByDate.set(workDate, Number(dailyTaskCompletionCountByDate.get(workDate) || 0) + 1);
  }
  if (!realtimeSourceIsCurrentUser(row)) scheduleRealtimeRender(["dailyTaskCompletion"]);
}

function scheduleRealtimeReconnect() {
  if (realtimeReconnectTimer || localTestMode || !supabaseClient || !helperIsLoggedIn()) return;
  realtimeReconnectTimer = window.setTimeout(() => {
    realtimeReconnectTimer = null;
    startAutoSync({ force: true });
  }, 5000);
}

function startAutoSync(options = {}) {
  if (localTestMode || !supabaseClient || !helperIsLoggedIn()) return;
  const identityKey = autoSyncIdentityForCurrentUser();
  if (!options.force && identityKey && autoSyncIdentityKey === identityKey && realtimeChannel && syncIntervalId) return;
  stopAutoSync();
  autoSyncIdentityKey = identityKey;
  const channelName = "kennel-records-" + identityKey + "-" + Date.now().toString(36);
  realtimeChannel = supabaseClient
    .channel(channelName)
    .on("postgres_changes", { event: "*", schema: CUDDLE_STAY_SCHEMA, table: "kennel_records" }, handleRealtimeKennelRecordChange);
  if (dailyTaskCompletionSyncAvailable) {
    realtimeChannel = realtimeChannel.on("postgres_changes", { event: "*", schema: CUDDLE_STAY_SCHEMA, table: "daily_task_completions" }, handleRealtimeTaskCompletionChange);
  }
  if (typeof handleRealtimeNotificationReadChange === "function") {
    realtimeChannel = realtimeChannel.on("postgres_changes", { event: "*", schema: CUDDLE_STAY_SCHEMA, table: "notification_reads" }, handleRealtimeNotificationReadChange);
  }
  realtimeChannel = realtimeChannel
    .subscribe((status) => {
      if (status === "SUBSCRIBED") setSyncBadgeState("live");
      if (["CHANNEL_ERROR", "TIMED_OUT", "CLOSED"].includes(status)) scheduleRealtimeReconnect();
    });
  syncIntervalId = window.setInterval(() => {
    if (!remoteLoadInProgress) {
      loadRemoteRecords({ render: false, pageId: activePageId(), quiet: true, silent: true }).catch((error) => console.warn("Background sync failed.", error));
    }
  }, BACKGROUND_SYNC_INTERVAL_MS);
}

function payloadForSheet(payload) {
  const copy = { ...payload };
  delete copy.profilePhotoData;
  delete copy.profilePhoto;
  delete copy.requestMedia;
  delete copy.maintenanceMedia;
  return copy;
}

// Extracted to js/settings.js: seedDefaultServices


// Extracted to js/settings.js: seedDefaultCfoNotes


// Extracted to js/settings.js: seedDefaultKennelLocations


// Extracted to js/settings.js: seedDefaultKennelBuildings


// Extracted to js/settings.js: defaultOperationHourRecords


// Extracted to js/settings.js: seedDefaultOperationHours


var fieldHelp = {
  date: "Required for the daily record.",
  dayOfWeek: "Filled in automatically from the selected date.",
  helperName: "Filled in after sign in.",
  helperEmail: "Filled in after sign in.",
  callName: "Required for Our Dogs.",
  dogName: "Required for Boarding Dogs.",
  sex: "Required for health and care tracking.",
  spayNeuterStatus: "Required. Choose Unknown if unsure.",
  ownerName: "Required for boarding contact records.",
  ownerPhone: "Required for boarding contact records.",
  emergencyName: "Required for boarding safety.",
  emergencyPhone: "Required for boarding safety.",
  dropoffTime: "Requested drop-off date and time.",
  pickupTime: "Requested pick-up date and time.",
  requestText: "Required. Describe what is needed or suggested.",
  issue: "Required. Describe what needs attention.",
  manualClockIn: "Required for manual time entries.",
  manualClockOut: "Optional. Leave blank while the staff member is still on shift.",
  serviceName: "Required for the pricing catalog.",
  category: "Required so revenue can be grouped.",
  basePrice: "Required. Use 0 only for no-charge services.",
  unit: "Required so staff knows how the price is applied.",
};

var serviceFormFieldInfo = {
  serviceName: "Customer and staff-facing item name. Keep it specific, for example Full Premium Bath or Bootcamp Training.",
  category: "Groups revenue and controls where the item appears. Use Boarding for stay rates and boarding-related add-ons.",
  basePrice: "Price before quantity, billing days, dog count, tax, or manual stay adjustments are applied.",
  unit: "How the price is applied: per night or day for stays, per service or session for add-ons.",
  depositAmount: "Optional deposit collected or tracked for this item. Leave blank when no deposit applies.",
  taxRate: "Optional item-specific sales tax percentage. Leave blank when tax is not used for this item.",
  defaultDuration: "Optional time estimate staff can use for scheduling, such as 30 minutes.",
  boardingRateType: "Use Standard boarding rate for normal boarding prices. Use Boarding program when the item replaces normal boarding, such as Bootcamp with overnight accommodation.",
  pricingScope: "Controls who can use this price: all customers, members, or non-members. Required for boarding rate items.",
  boardingRateRole: "Use Primary for normal boarding. Use Shared-crate additional dog only when this service is the configured additional-dog rate.",
  requiresServiceId: "Makes this item dependent on another selected service or stay type, such as de-shedding after Full Premium Bath.",
  dependentServiceType: "Controls how a dependent item appears. Optional add-on shows under its parent when the parent is selected.",
  itemDescription: "Shown to customers from the item info icon. Use plain language about what is included.",
  pricingNotes: "Internal notes for staff/admin about rules, exceptions, discounts, or what to verify.",
};

function setupRequiredFields() {
  $$("label").forEach((label) => {
    const field = label.querySelector("input, select, textarea");
    if (!field || field.type === "checkbox" || field.type === "file") return;
    if (!label.querySelector(".field-label-text")) {
      const firstText = [...label.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
      if (firstText) {
        const text = firstText.textContent.trim();
        firstText.textContent = "";
        const title = document.createElement("span");
        title.className = "field-label-text";
        title.innerHTML = \`<span>\${text}</span>\`;
        label.insertBefore(title, label.firstChild);
      }
    }
    if (field.required) {
      const title = label.querySelector(".field-label-text");
      if (title && !title.querySelector(".required-mark")) {
        title.insertAdjacentHTML("beforeend", '<span class="required-mark" aria-label="required">*</span>');
      }
      if (!label.querySelector(".field-help") && fieldHelp[field.name]) {
        field.insertAdjacentHTML("afterend", \`<span class="field-help">\${fieldHelp[field.name]}</span>\`);
      }
    }
    if (!label.querySelector(".field-error")) {
      label.insertAdjacentHTML("beforeend", '<span class="field-error"></span>');
    }
    field.addEventListener("input", () => clearFieldError(field));
    field.addEventListener("change", () => clearFieldError(field));
  });
  if (typeof setupServiceFormInfoIcons === "function") setupServiceFormInfoIcons();
}

// Extracted to js/settings.js: setupServiceFormInfoIcons


function setLabelText(label, text = "") {
  if (!label || !text) return;
  const title = label.querySelector(".field-label-text span");
  if (title) {
    title.textContent = text;
    return;
  }
  const firstText = [...label.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  if (firstText) firstText.textContent = text;
}

function setFieldRequired(field, required) {
  if (!field) return;
  field.required = Boolean(required);
  const label = fieldLabel(field);
  const title = label?.querySelector(".field-label-text");
  const mark = title?.querySelector(".required-mark");
  if (required && title && !mark) title.insertAdjacentHTML("beforeend", '<span class="required-mark" aria-label="required">*</span>');
  if (!required && mark) mark.remove();
}

function setFieldHelpText(field, text = "") {
  const help = fieldLabel(field)?.querySelector(".field-help");
  if (help) help.textContent = text;
}

function setCustomerBookingTimeCopy(mode = "boarding") {
  const formEl = $("#customerBookingForm");
  if (!formEl) return;
  const isServiceRequest = mode === "service";
  const dropoffField = formFieldByName(formEl, "dropoffTime");
  const pickupField = formFieldByName(formEl, "pickupTime");
  const pickupLabel = pickupField?.closest("label");
  setLabelText(dropoffField?.closest("label"), isServiceRequest ? "Drop-off time" : "Drop-off time");
  setLabelText(pickupLabel, "Pick-up time");
  setFieldRequired(dropoffField, true);
  setFieldRequired(pickupField, !isServiceRequest);
  if (pickupField) {
    pickupField.disabled = isServiceRequest;
    if (isServiceRequest) {
      pickupField.value = "";
      clearFieldError(pickupField);
    }
  }
  if (pickupLabel) pickupLabel.hidden = isServiceRequest;
  setFieldHelpText(dropoffField, isServiceRequest ? "Requested service drop-off date and time." : "Requested drop-off date and time.");
  setFieldHelpText(pickupField, "Requested pick-up date and time.");
  const heading = formEl.querySelector(".customer-booking-time-box strong");
  if (heading) heading.textContent = isServiceRequest ? "Requested drop-off time" : "Boarding time";
  const help = formEl.querySelector(".customer-booking-time-box p");
  if (help) help.textContent = isServiceRequest
    ? "Give us a time you would like to drop off your dog for the service."
    : "Let us know what day and time you would like to request for the drop-off and pickup times.";
  const dogSelectionHeading = formEl.querySelector(".customer-dog-selection-step strong");
  if (dogSelectionHeading) dogSelectionHeading.textContent = isServiceRequest ? "Select one or more dogs for this service." : "Select one or more dogs for boarding.";
}

function fieldLabel(field) {
  return field.closest("label");
}

function clearFieldError(field) {
  const label = fieldLabel(field);
  if (!label) return;
  label.classList.remove("has-error");
  const error = label.querySelector(".field-error");
  if (error) error.textContent = "";
}

function setFieldError(field, message) {
  const label = fieldLabel(field);
  if (!label) return;
  label.classList.add("has-error");
  const error = label.querySelector(".field-error");
  if (error) error.textContent = message;
}

function friendlyName(field) {
  return fieldLabel(field)?.querySelector(".field-label-text span")?.textContent || field.name || "This field";
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function statusChipHtml(label, className = "") {
  return \`<span class="status-chip \${escapeHtml(className)}">\${escapeHtml(label)}</span>\`;
}

function multilineHtml(value = "") {
  return escapeHtml(value).replaceAll("\\n", "<br>");
}

function mediaAccessAttrs(item = {}, context = {}) {
  const storagePath = item.storagePath || item.profilePhotoPath || mediaStoragePathFromUrl(item.url) || "";
  const sourceRecordId = context.sourceRecordId || item.sourceRecordId || item.recordId || "";
  const sourceRecordType = context.sourceRecordType || item.sourceRecordType || item.recordType || "";
  const attrs = [];
  if (storagePath) attrs.push(\`data-storage-path="\${escapeHtml(storagePath)}"\`);
  if (sourceRecordId) attrs.push(\`data-source-record-id="\${escapeHtml(sourceRecordId)}"\`);
  if (sourceRecordType) attrs.push(\`data-source-record-type="\${escapeHtml(sourceRecordType)}"\`);
  return attrs.length ? \` \${attrs.join(" ")}\` : "";
}

function mediaItemHasOpenableSource(item = {}) {
  return Boolean(item.url || item.dataUrl || item.storagePath || item.profilePhotoPath);
}

function mediaStoragePathFromUrl(url = "") {
  const value = String(url || "").trim();
  if (!value || value.startsWith("data:")) return "";
  const prefixes = [
    \`/storage/v1/object/public/\${MEDIA_BUCKET}/\`,
    \`/storage/v1/object/sign/\${MEDIA_BUCKET}/\`,
  ];
  const pathFromText = (text = "") => {
    for (const prefix of prefixes) {
      const index = text.indexOf(prefix);
      if (index >= 0) {
        return decodeURIComponent(text.slice(index + prefix.length).split("?")[0].split("#")[0]);
      }
    }
    return "";
  };
  try {
    const parsed = new URL(value, window.location.href);
    return pathFromText(parsed.pathname);
  } catch (_error) {
    return pathFromText(value);
  }
}

function profilePhotoDirectSource(record = {}) {
  const dataSource = record.profilePhotoData || "";
  if (dataSource) return dataSource;
  const urlSource = record.profilePhotoUrl || "";
  if (MEDIA_UPLOADS_ARE_PRIVATE && mediaStoragePathFromUrl(urlSource)) return "";
  return urlSource;
}

function profilePhotoStoragePath(record = {}) {
  return record.profilePhotoPath || mediaStoragePathFromUrl(record.profilePhotoUrl) || "";
}

function profilePhotoHasSource(record = {}) {
  return Boolean(profilePhotoDirectSource(record) || profilePhotoStoragePath(record));
}

function normalizeProfilePhotoVariant(value = "") {
  return String(value || "").trim() === PROFILE_PHOTO_THUMBNAIL_VARIANT ? PROFILE_PHOTO_THUMBNAIL_VARIANT : PROFILE_PHOTO_FULL_VARIANT;
}

function profilePhotoAccessAttrs(record = {}, fallbackRecordType = "") {
  const direct = profilePhotoDirectSource(record);
  const storagePath = profilePhotoStoragePath(record);
  const sourceRecordId = record.profilePhotoSourceRecordId || record.profilePhotoRecordId || record.sourceRecordId || record.id || "";
  const sourceRecordType = record.profilePhotoSourceRecordType || record.profilePhotoRecordType || record.sourceRecordType || record.type || fallbackRecordType || "";
  const attrs = [];
  if (direct) attrs.push('data-src="' + escapeHtml(direct) + '"');
  if (storagePath) {
    attrs.push('data-profile-photo-path="' + escapeHtml(storagePath) + '"');
    attrs.push('data-storage-path="' + escapeHtml(storagePath) + '"');
    attrs.push('data-profile-photo-variant="' + PROFILE_PHOTO_THUMBNAIL_VARIANT + '"');
  }
  if (sourceRecordId) attrs.push('data-source-record-id="' + escapeHtml(sourceRecordId) + '"');
  attrs.push('data-source-record-type="' + escapeHtml(sourceRecordType) + '"');
  return attrs.length ? " " + attrs.join(" ") : "";
}

function profilePhotoCacheSupported() {
  return Boolean(globalThis.caches && globalThis.URL?.createObjectURL && !localTestMode);
}

function profilePhotoCacheViewerKey() {
  return currentDbUserId?.() || currentUser?.email || currentUser?.name || "";
}

function profilePhotoCacheEntryKey(storagePath = "", variant = PROFILE_PHOTO_FULL_VARIANT) {
  const path = String(storagePath || "").trim();
  const viewerKey = profilePhotoCacheViewerKey();
  const sourceVariant = normalizeProfilePhotoVariant(variant);
  return path && viewerKey ? viewerKey + "|" + sourceVariant + "|" + path : "";
}

function profilePhotoCacheRequestUrl(storagePath = "", variant = PROFILE_PHOTO_FULL_VARIANT) {
  const entryKey = profilePhotoCacheEntryKey(storagePath, variant);
  return entryKey ? window.location.origin + "/__cth-profile-photo-cache/" + encodeURIComponent(entryKey) : "";
}

function signedMediaUrlCacheEntryKey(storagePath = "", variant = PROFILE_PHOTO_FULL_VARIANT) {
  const path = String(storagePath || "").trim();
  const viewerKey = profilePhotoCacheViewerKey();
  const sourceVariant = normalizeProfilePhotoVariant(variant);
  return path && viewerKey ? viewerKey + "|" + sourceVariant + "|" + path : path ? sourceVariant + "|" + path : "";
}

function profilePhotoFailureKey(storagePath = "", variant = PROFILE_PHOTO_FULL_VARIANT) {
  const path = String(storagePath || "").trim();
  return path ? normalizeProfilePhotoVariant(variant) + "|" + path : "";
}

function readSignedMediaUrlStorageCache() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SIGNED_MEDIA_URL_STORAGE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_error) {
    return {};
  }
}

function writeSignedMediaUrlStorageCache(cache = {}) {
  try {
    localStorage.setItem(SIGNED_MEDIA_URL_STORAGE_KEY, JSON.stringify(cache));
  } catch (_error) {
    // Signed URL persistence is a short-lived performance optimization only.
  }
}

function pruneSignedMediaUrlStorageCache(cache = null) {
  const now = Date.now();
  const currentCache = cache || readSignedMediaUrlStorageCache();
  const entries = Object.entries(currentCache)
    .filter(([, item]) => item?.url && Number(item.expiresAt || 0) > now)
    .sort((a, b) => Number(b[1].savedAt || 0) - Number(a[1].savedAt || 0));
  const keep = new Set(entries.slice(0, SIGNED_MEDIA_URL_CACHE_MAX_ITEMS).map(([key]) => key));
  let changed = false;
  for (const key of Object.keys(currentCache)) {
    if (!keep.has(key)) {
      delete currentCache[key];
      changed = true;
    }
  }
  if (changed) writeSignedMediaUrlStorageCache(currentCache);
  return currentCache;
}

function persistedSignedMediaUrlForPath(storagePath = "", variant = PROFILE_PHOTO_FULL_VARIANT) {
  const cacheKey = signedMediaUrlCacheEntryKey(storagePath, variant);
  if (!cacheKey) return "";
  const stored = readSignedMediaUrlStorageCache()[cacheKey];
  if (!stored?.url || Number(stored.expiresAt || 0) <= Date.now()) return "";
  signedMediaUrlCache.set(cacheKey, { url: stored.url, expiresAt: Number(stored.expiresAt || 0) });
  return stored.url;
}

function saveSignedMediaUrlForPath(storagePath = "", signedUrl = "", expiresAt = 0, variant = PROFILE_PHOTO_FULL_VARIANT) {
  const cacheKey = signedMediaUrlCacheEntryKey(storagePath, variant);
  if (!cacheKey || !signedUrl || !expiresAt) return;
  signedMediaUrlCache.set(cacheKey, { url: signedUrl, expiresAt });
  const storageCache = pruneSignedMediaUrlStorageCache();
  storageCache[cacheKey] = {
    url: signedUrl,
    expiresAt,
    savedAt: Date.now(),
    variant: normalizeProfilePhotoVariant(variant),
  };
  writeSignedMediaUrlStorageCache(storageCache);
}

function clearSignedMediaUrlForPath(storagePath = "", variant = "") {
  const variants = variant ? [normalizeProfilePhotoVariant(variant)] : [PROFILE_PHOTO_FULL_VARIANT, PROFILE_PHOTO_THUMBNAIL_VARIANT];
  const cacheKeys = variants.map((item) => signedMediaUrlCacheEntryKey(storagePath, item)).filter(Boolean);
  if (!cacheKeys.length) return;
  cacheKeys.forEach((cacheKey) => signedMediaUrlCache.delete(cacheKey));
  signedMediaUrlCache.delete(storagePath);
  const storageCache = readSignedMediaUrlStorageCache();
  let changed = false;
  cacheKeys.forEach((cacheKey) => {
    if (storageCache[cacheKey]) {
      delete storageCache[cacheKey];
      changed = true;
    }
  });
  if (changed) {
    writeSignedMediaUrlStorageCache(storageCache);
  }
}

function readProfilePhotoCacheMeta() {
  try {
    const parsed = JSON.parse(localStorage.getItem(PROFILE_PHOTO_CACHE_META_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_error) {
    return {};
  }
}

function writeProfilePhotoCacheMeta(meta = {}) {
  try {
    localStorage.setItem(PROFILE_PHOTO_CACHE_META_KEY, JSON.stringify(meta));
  } catch (_error) {
    // Cache metadata is an optimization only. Ignore quota/private-mode errors.
  }
}

async function removeCachedProfilePhoto(storagePath = "", variant = PROFILE_PHOTO_FULL_VARIANT) {
  const requestUrl = profilePhotoCacheRequestUrl(storagePath, variant);
  const entryKey = profilePhotoCacheEntryKey(storagePath, variant);
  if (!requestUrl || !entryKey) return;
  const existing = profilePhotoBlobUrlCache.get(entryKey);
  if (existing?.url) URL.revokeObjectURL(existing.url);
  profilePhotoBlobUrlCache.delete(entryKey);
  const meta = readProfilePhotoCacheMeta();
  if (meta[entryKey]) {
    delete meta[entryKey];
    writeProfilePhotoCacheMeta(meta);
  }
  if (!profilePhotoCacheSupported()) return;
  try {
    const cache = await caches.open(PROFILE_PHOTO_CACHE_NAME);
    await cache.delete(requestUrl);
  } catch (_error) {
    // Browser-managed cache is best effort.
  }
}

async function pruneProfilePhotoCache(meta = null, cache = null) {
  if (!profilePhotoCacheSupported()) return;
  const now = Date.now();
  const currentMeta = meta || readProfilePhotoCacheMeta();
  const entries = Object.entries(currentMeta)
    .filter(([, item]) => item && typeof item === "object")
    .sort((a, b) => Number(b[1].cachedAt || 0) - Number(a[1].cachedAt || 0));
  const keep = new Set(entries.slice(0, PROFILE_PHOTO_CACHE_MAX_ITEMS).map(([key]) => key));
  const activeCache = cache || await caches.open(PROFILE_PHOTO_CACHE_NAME);
  let changed = false;
  for (const [key, item] of entries) {
    const cachedAt = Number(item.cachedAt || 0);
    const stale = !cachedAt || now - cachedAt > PROFILE_PHOTO_CACHE_MAX_AGE_MS;
    if (stale || !keep.has(key)) {
      const existing = profilePhotoBlobUrlCache.get(key);
      if (existing?.url) URL.revokeObjectURL(existing.url);
      profilePhotoBlobUrlCache.delete(key);
      delete currentMeta[key];
      changed = true;
      if (item.requestUrl) await activeCache.delete(item.requestUrl);
    }
  }
  if (changed) writeProfilePhotoCacheMeta(currentMeta);
}

async function cachedProfilePhotoObjectUrlForPath(storagePath = "", variant = PROFILE_PHOTO_FULL_VARIANT) {
  const requestUrl = profilePhotoCacheRequestUrl(storagePath, variant);
  const entryKey = profilePhotoCacheEntryKey(storagePath, variant);
  if (!profilePhotoCacheSupported() || !requestUrl || !entryKey) return "";
  const meta = readProfilePhotoCacheMeta();
  const item = meta[entryKey];
  const cachedAt = Number(item?.cachedAt || 0);
  if (!cachedAt || Date.now() - cachedAt > PROFILE_PHOTO_CACHE_MAX_AGE_MS) {
    await removeCachedProfilePhoto(storagePath, variant);
    return "";
  }
  const existing = profilePhotoBlobUrlCache.get(entryKey);
  if (existing?.url && existing.cachedAt === cachedAt) return existing.url;
  try {
    const cache = await caches.open(PROFILE_PHOTO_CACHE_NAME);
    const response = await cache.match(requestUrl);
    if (!response?.ok) {
      await removeCachedProfilePhoto(storagePath, variant);
      return "";
    }
    const blob = await response.blob();
    if (!blob.size || (blob.type && !blob.type.startsWith("image/"))) {
      await removeCachedProfilePhoto(storagePath, variant);
      return "";
    }
    if (existing?.url) URL.revokeObjectURL(existing.url);
    const objectUrl = URL.createObjectURL(blob);
    profilePhotoBlobUrlCache.set(entryKey, { url: objectUrl, cachedAt });
    return objectUrl;
  } catch (_error) {
    return "";
  }
}

async function cacheProfilePhotoFromSignedUrl(storagePath = "", signedUrl = "", variant = PROFILE_PHOTO_FULL_VARIANT) {
  const requestUrl = profilePhotoCacheRequestUrl(storagePath, variant);
  const entryKey = profilePhotoCacheEntryKey(storagePath, variant);
  if (!profilePhotoCacheSupported() || !requestUrl || !entryKey || !signedUrl || signedUrl.startsWith("blob:")) return;
  if (profilePhotoCacheWritePromises.has(entryKey)) return profilePhotoCacheWritePromises.get(entryKey);
  const writePromise = (async () => {
    const response = await fetch(signedUrl, { cache: "force-cache", credentials: "omit", mode: "cors" });
    if (!response.ok) return;
    const blob = await response.blob();
    if (!blob.size || (blob.type && !blob.type.startsWith("image/"))) return;
    const cache = await caches.open(PROFILE_PHOTO_CACHE_NAME);
    const cachedAt = Date.now();
    await cache.put(requestUrl, new Response(blob, {
      headers: {
        "Cache-Control": "max-age=" + Math.round(PROFILE_PHOTO_CACHE_MAX_AGE_MS / 1000),
        "Content-Type": blob.type || response.headers.get("Content-Type") || "image/jpeg",
        "X-CTH-Cached-At": String(cachedAt),
      },
    }));
    const meta = readProfilePhotoCacheMeta();
    meta[entryKey] = {
      requestUrl,
      storagePath,
      cachedAt,
      contentType: blob.type || response.headers.get("Content-Type") || "image/jpeg",
      size: blob.size || 0,
      variant: normalizeProfilePhotoVariant(variant),
    };
    writeProfilePhotoCacheMeta(meta);
    await pruneProfilePhotoCache(meta, cache);
  })()
    .catch((error) => console.warn("Profile photo cache write skipped.", error))
    .finally(() => profilePhotoCacheWritePromises.delete(entryKey));
  profilePhotoCacheWritePromises.set(entryKey, writePromise);
  return writePromise;
}

async function profilePhotoDisplaySourceForPath(storagePath = "", context = {}, options = {}) {
  const requestedVariant = normalizeProfilePhotoVariant(options.variant || context.profilePhotoVariant || "");
  const cachedUrl = await cachedProfilePhotoObjectUrlForPath(storagePath, requestedVariant);
  if (cachedUrl) return { url: cachedUrl, cached: true, variant: requestedVariant };
  try {
    const signedUrl = await signedMediaUrlForPath(storagePath, { ...context, profilePhotoVariant: requestedVariant });
    return { url: signedUrl, cached: false, variant: requestedVariant };
  } catch (error) {
    if (requestedVariant !== PROFILE_PHOTO_THUMBNAIL_VARIANT) throw error;
    const signedUrl = await signedMediaUrlForPath(storagePath, { ...context, profilePhotoVariant: PROFILE_PHOTO_FULL_VARIANT });
    return { url: signedUrl, cached: false, variant: PROFILE_PHOTO_FULL_VARIANT, fallback: true };
  }
}

function clearProfilePhotoHydrationTimer(element) {
  const timer = profilePhotoHydrationTimers.get(element);
  if (timer) window.clearTimeout(timer);
  profilePhotoHydrationTimers.delete(element);
}

function scheduleProfilePhotoHydrationRetry(element, relatedInitials, token, error) {
  if (!element || element.dataset.profilePhotoToken !== token) return;
  const retries = Number(element.dataset.profilePhotoRetryCount || "0");
  const delays = [900, 2500, 6000];
  if (retries >= delays.length) {
    if (error) console.warn("Profile photo signed URL failed after retry.", error);
    return;
  }
  const storagePath = element.dataset.profilePhotoPath || element.dataset.storagePath || "";
  const variant = normalizeProfilePhotoVariant(element.dataset.profilePhotoVariant || PROFILE_PHOTO_THUMBNAIL_VARIANT);
  const img = element.matches("img") ? element : element.querySelector("img");
  element.dataset.profilePhotoRetryCount = String(retries + 1);
  element.dataset.src = "";
  if (storagePath) clearSignedMediaUrlForPath(storagePath, variant);
  if (img && !img.dataset.directPhotoSource) {
    img.removeAttribute("src");
    img.hidden = true;
  }
  if (relatedInitials) relatedInitials.hidden = false;
  clearProfilePhotoHydrationTimer(element);
  const timer = window.setTimeout(() => {
    profilePhotoHydrationTimers.delete(element);
    if (storagePath) profilePhotoFailureCache.delete(profilePhotoFailureKey(storagePath, variant));
    queueProfilePhotoHydration(element);
  }, delays[retries]);
  profilePhotoHydrationTimers.set(element, timer);
}

function profilePhotoHydrationToken(element, storagePath, variant = PROFILE_PHOTO_FULL_VARIANT) {
  return normalizeProfilePhotoVariant(variant) + "|" + storagePath + "|" + (element.dataset.sourceRecordId || "") + "|" + (element.dataset.sourceRecordType || "");
}

function profilePhotoInitialsForElement(element, img = null, relatedInitials = null) {
  return relatedInitials
    || (element.matches("[data-profile-photo-initials]") ? element : element.querySelector("[data-profile-photo-initials]"))
    || (element.matches("img") ? element.parentElement?.querySelector("[data-profile-photo-initials], [id$='PhotoInitials']") : null)
    || img?.parentElement?.querySelector?.("[data-profile-photo-initials], [id$='PhotoInitials']")
    || null;
}

function applyHydratedProfilePhoto(element, img, initials, signedUrl, token) {
  if (!element || !img || !signedUrl || element.dataset.profilePhotoToken !== token) return;
  clearProfilePhotoHydrationTimer(element);
  element.dataset.src = signedUrl;
  element.dataset.profilePhotoRetryCount = "0";
  img.removeAttribute("hidden");
  img.hidden = false;
  if (initials) {
    initials.hidden = true;
    initials.setAttribute("hidden", "");
  }
}

function revealLoadedProfilePhotoElement(element, relatedInitials = null) {
  if (!element) return false;
  const storagePath = element.dataset.profilePhotoPath || element.dataset.storagePath || "";
  const img = element.matches("img") ? element : element.querySelector("img");
  const variant = normalizeProfilePhotoVariant(element.dataset.profilePhotoVariant || PROFILE_PHOTO_THUMBNAIL_VARIANT);
  if (!storagePath || !img || img.naturalWidth <= 0) return false;
  const token = element.dataset.profilePhotoToken || profilePhotoHydrationToken(element, storagePath, variant);
  element.dataset.profilePhotoToken = token;
  const signedUrl = element.dataset.src || img.currentSrc || img.src || "";
  applyHydratedProfilePhoto(element, img, profilePhotoInitialsForElement(element, img, relatedInitials), signedUrl, token);
  return !img.hidden;
}

// Efficiency flow: hydrate profile photos lazily with bounded concurrency instead of repeatedly scanning every image.
function queueProfilePhotoHydration(element) {
  if (!element || profilePhotoHydrationQueued.has(element)) return;
  profilePhotoHydrationQueued.add(element);
  profilePhotoHydrationQueue.push(element);
  pumpProfilePhotoHydrationQueue();
}

function pumpProfilePhotoHydrationQueue() {
  while (profilePhotoHydrationActive < PROFILE_PHOTO_HYDRATION_CONCURRENCY && profilePhotoHydrationQueue.length) {
    const element = profilePhotoHydrationQueue.shift();
    profilePhotoHydrationQueued.delete(element);
    if (!element?.isConnected) continue;

    profilePhotoHydrationActive += 1;
    Promise.resolve(hydrateProfilePhotoElement(element))
      .catch((error) => console.warn("Profile photo hydration failed.", error))
      .finally(() => {
        profilePhotoHydrationActive = Math.max(0, profilePhotoHydrationActive - 1);
        pumpProfilePhotoHydrationQueue();
      });
  }
}

function ensureProfilePhotoHydrationObserver() {
  if (profilePhotoHydrationObserver || !("IntersectionObserver" in window)) return profilePhotoHydrationObserver;
  profilePhotoHydrationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      profilePhotoHydrationObserver.unobserve(entry.target);
      queueProfilePhotoHydration(entry.target);
    });
  }, { rootMargin: "240px 0px" });
  return profilePhotoHydrationObserver;
}

async function hydrateProfilePhotoElement(element, relatedInitials = null) {
  if (!element) return;
  const storagePath = element.dataset.profilePhotoPath || element.dataset.storagePath || "";
  const img = element.matches("img") ? element : element.querySelector("img");
  const initials = profilePhotoInitialsForElement(element, img, relatedInitials);
  const requestedVariant = normalizeProfilePhotoVariant(element.dataset.profilePhotoVariant || PROFILE_PHOTO_THUMBNAIL_VARIANT);
  const existingSource = element.dataset.src || img?.getAttribute("src") || "";
  if (!storagePath || localTestMode || !img) return;

  const failUntil = profilePhotoFailureCache.get(profilePhotoFailureKey(storagePath, requestedVariant)) || 0;
  if (failUntil > Date.now()) return;

  const token = profilePhotoHydrationToken(element, storagePath, requestedVariant);
  element.dataset.profilePhotoToken = token;

  if (existingSource) {
    if (revealLoadedProfilePhotoElement(element, initials)) return;
    if (!img.complete && !img.hidden) return;
    element.dataset.src = "";
    img.removeAttribute("src");
    img.hidden = true;
    if (initials) initials.hidden = false;
  }

  if (element.dataset.profilePhotoHydrating === "true") return;
  element.dataset.profilePhotoHydrating = "true";

  try {
    const { url: photoUrl, cached, variant } = await profilePhotoDisplaySourceForPath(storagePath, {
      sourceRecordId: element.dataset.sourceRecordId || "",
      sourceRecordType: element.dataset.sourceRecordType || "",
      profilePhotoVariant: requestedVariant,
    }, { variant: requestedVariant });
    const loadedVariant = variant || requestedVariant;

    if (element.dataset.profilePhotoToken !== token) return;
    if (!photoUrl) {
      profilePhotoFailureCache.set(profilePhotoFailureKey(storagePath, requestedVariant), Date.now() + PROFILE_PHOTO_FAILURE_TTL_MS);
      scheduleProfilePhotoHydrationRetry(element, initials, token, new Error("Profile photo access returned an empty signed URL."));
      return;
    }

    const revealIfLoaded = () => {
      if (img.naturalWidth > 0) applyHydratedProfilePhoto(element, img, initials, photoUrl, token);
    };

    img.onload = () => {
      delete element.dataset.profilePhotoFullFallbackAttempted;
      profilePhotoFailureCache.delete(profilePhotoFailureKey(storagePath, requestedVariant));
      applyHydratedProfilePhoto(element, img, initials, photoUrl, token);
      if (!cached) cacheProfilePhotoFromSignedUrl(storagePath, photoUrl, loadedVariant);
    };

    img.onerror = async () => {
      if (element.dataset.profilePhotoToken !== token) return;
      if (requestedVariant === PROFILE_PHOTO_THUMBNAIL_VARIANT && loadedVariant === PROFILE_PHOTO_THUMBNAIL_VARIANT && element.dataset.profilePhotoFullFallbackAttempted !== "true") {
        element.dataset.profilePhotoFullFallbackAttempted = "true";
        if (cached) removeCachedProfilePhoto(storagePath, loadedVariant);
        clearSignedMediaUrlForPath(storagePath, loadedVariant);
        try {
          const { url: fallbackUrl, cached: fallbackCached, variant: fallbackVariant } = await profilePhotoDisplaySourceForPath(storagePath, {
            sourceRecordId: element.dataset.sourceRecordId || "",
            sourceRecordType: element.dataset.sourceRecordType || "",
            profilePhotoVariant: PROFILE_PHOTO_FULL_VARIANT,
          }, { variant: PROFILE_PHOTO_FULL_VARIANT });
          if (element.dataset.profilePhotoToken !== token) return;
          if (fallbackUrl) {
            const fullVariant = fallbackVariant || PROFILE_PHOTO_FULL_VARIANT;
            img.onload = () => {
              delete element.dataset.profilePhotoFullFallbackAttempted;
              profilePhotoFailureCache.delete(profilePhotoFailureKey(storagePath, requestedVariant));
              profilePhotoFailureCache.delete(profilePhotoFailureKey(storagePath, fullVariant));
              applyHydratedProfilePhoto(element, img, initials, fallbackUrl, token);
              if (!fallbackCached) cacheProfilePhotoFromSignedUrl(storagePath, fallbackUrl, fullVariant);
            };
            img.onerror = () => {
              if (element.dataset.profilePhotoToken !== token) return;
              profilePhotoFailureCache.set(profilePhotoFailureKey(storagePath, fullVariant), Date.now() + PROFILE_PHOTO_FAILURE_TTL_MS);
              if (fallbackCached) removeCachedProfilePhoto(storagePath, fullVariant);
              scheduleProfilePhotoHydrationRetry(element, initials, token, new Error("Full profile photo fallback failed to load."));
            };
            img.src = fallbackUrl;
            return;
          }
        } catch (fallbackError) {
          console.warn("Profile photo thumbnail fallback failed.", fallbackError);
        }
      }
      profilePhotoFailureCache.set(profilePhotoFailureKey(storagePath, requestedVariant), Date.now() + PROFILE_PHOTO_FAILURE_TTL_MS);
      if (cached) removeCachedProfilePhoto(storagePath, loadedVariant);
      scheduleProfilePhotoHydrationRetry(element, initials, token, new Error("Signed profile photo image failed to load."));
    };

    img.src = photoUrl;
    revealIfLoaded();
    window.requestAnimationFrame?.(revealIfLoaded);
    window.setTimeout(revealIfLoaded, 1500);
  } catch (error) {
    profilePhotoFailureCache.set(profilePhotoFailureKey(storagePath, requestedVariant), Date.now() + PROFILE_PHOTO_FAILURE_TTL_MS);
    scheduleProfilePhotoHydrationRetry(element, initials, token, error);
  } finally {
    delete element.dataset.profilePhotoHydrating;
  }
}

function hydrateProfilePhotoElements(root = document) {
  const mark = efficiencyPerfStart("hydrateProfilePhotoElements");
  const elements = [...(root?.querySelectorAll?.("[data-profile-photo-path]") || [])];
  if (!elements.length) {
    efficiencyPerfEnd(mark);
    return;
  }

  const observer = ensureProfilePhotoHydrationObserver();
  elements.forEach((element) => {
    if (revealLoadedProfilePhotoElement(element)) return;
    const img = element.matches("img") ? element : element.querySelector("img");
    if (element.hidden || element.hasAttribute("hidden") || img?.hidden || img?.hasAttribute("hidden")) {
      queueProfilePhotoHydration(element);
      return;
    }
    if (observer) observer.observe(element);
    else queueProfilePhotoHydration(element);
  });

  window.setTimeout(() => {
    elements.forEach((element) => revealLoadedProfilePhotoElement(element));
  }, 1800);
  efficiencyPerfEnd(mark);
}

function scheduleProfilePhotoHydrationSweep(delay = 600) {
  window.setTimeout(() => hydrateProfilePhotoElements(document), delay);
}

async function signedMediaUrlForPath(storagePath = "", context = {}) {
  const path = String(storagePath || "").trim();
  if (!path || !supabaseClient || localTestMode) return "";
  const variant = normalizeProfilePhotoVariant(context.profilePhotoVariant || context.variant || "");
  const cacheKey = signedMediaUrlCacheEntryKey(path, variant);
  const cached = signedMediaUrlCache.get(cacheKey) || signedMediaUrlCache.get(path);
  if (cached && cached.expiresAt > Date.now()) return cached.url;
  const persistedUrl = persistedSignedMediaUrlForPath(path, variant);
  if (persistedUrl) return persistedUrl;
  const body = {
    storagePath: path,
    recordId: context.sourceRecordId || context.recordId || "",
    recordType: context.sourceRecordType || context.recordType || "",
  };
  if (variant === PROFILE_PHOTO_THUMBNAIL_VARIANT) body.variant = PROFILE_PHOTO_THUMBNAIL_VARIANT;
  const { data, error } = await supabaseClient.functions.invoke("media-access", {
    body,
  });
  if (error) throw error;
  const signedUrl = data?.signedUrl || "";
  if (signedUrl) {
    saveSignedMediaUrlForPath(path, signedUrl, Date.now() + Math.max(60, Number(data?.expiresIn || 600) - 30) * 1000, variant);
  }
  return signedUrl;
}

async function openMediaFromButton(mediaButton) {
  const storagePath = mediaButton.dataset.storagePath || "";
  let src = mediaButton.dataset.src || "";
  if (storagePath) {
    try {
      src = await signedMediaUrlForPath(storagePath, {
        sourceRecordId: mediaButton.dataset.sourceRecordId || "",
        sourceRecordType: mediaButton.dataset.sourceRecordType || "",
      }) || src;
    } catch (error) {
      if (!src) {
        showDetailDialog("File Not Available", \`<p>This file is stored privately, but Snuggle Stay could not create an access link right now.</p><p>\${escapeHtml(error.message || String(error))}</p>\`);
        return;
      }
      showToast("Using the saved file link because private access could not be refreshed.");
    }
  }
  showMediaDialog(src, mediaButton.dataset.mediaType, mediaButton.dataset.mediaName);
}

async function openDogProfilePhoto(record = {}, fallbackRecordType = "ownedDog") {
  const directSource = profilePhotoDirectSource(record);
  const storagePath = profilePhotoStoragePath(record);
  const dogName = record.callName || record.showName || record.dogName || "Dog";
  const sourceRecordType = record.type || fallbackRecordType || "";
  const dialogContext = sourceRecordType === "ownedDog" && record.id ? { type: "ownedDogPhoto", id: record.id } : null;
  if (!directSource && !storagePath) return false;
  if (storagePath) {
    try {
      const { url: photoUrl } = await profilePhotoDisplaySourceForPath(storagePath, {
        sourceRecordId: record.id || "",
        sourceRecordType,
      });
      if (!photoUrl && !directSource) {
        showDetailDialog("Photo Not Available", "<p>This profile photo is stored privately, but Snuggle Stay could not create an access link right now.</p>");
        return false;
      }
      showMediaDialog(photoUrl || directSource, "image/jpeg", dogName + " profile photo", dialogContext);
      return true;
    } catch (error) {
      if (!directSource) {
        showDetailDialog("Photo Not Available", "<p>This profile photo is stored privately, but Snuggle Stay could not create an access link right now.</p><p>" + escapeHtml(error.message || String(error)) + "</p>");
        return false;
      }
      showToast("Using the saved photo link because private access could not be refreshed.");
    }
  }
  showMediaDialog(directSource, "image/jpeg", dogName + " profile photo", dialogContext);
  return true;
}

function mediaLinkHtml(record) {
  const links = [];
  if (record.mediaLink) {
    links.push(\`<button type="button" class="media-preview-button" data-action="view-media" data-src="\${escapeHtml(record.mediaLink)}" data-media-type="external/link" data-media-name="Shared media">Open shared media</button>\`);
  }
  if (record.profilePhotoUrl || record.profilePhotoPath || record.storagePath) {
    links.push(\`<button type="button" class="media-preview-button" data-action="view-media" data-src="\${escapeHtml(profilePhotoDirectSource(record) || "")}" data-media-type="image/jpeg" data-media-name="Profile photo"\${mediaAccessAttrs({ profilePhotoPath: profilePhotoStoragePath(record) || record.storagePath || "", url: record.profilePhotoUrl || "" }, { sourceRecordId: record.id || "", sourceRecordType: record.type || "" })}>Open profile photo</button>\`);
  }
  if (record.mediaItems?.length) {
    const mediaNotes = record.mediaItems
      .filter((item) => !mediaItemHasOpenableSource(item) && item.note)
      .map((item) => \`<p class="muted-text">\${escapeHtml(item.name || "Upload")}: \${escapeHtml(item.note)}</p>\`);
    links.push(
      ...record.mediaItems.filter(mediaItemHasOpenableSource).map(
        (item) =>
          \`<button type="button" class="media-preview-button" data-action="view-media" data-src="\${escapeHtml(item.url || item.dataUrl || "")}" data-media-type="\${escapeHtml(item.type)}" data-media-name="\${escapeHtml(item.name)}"\${mediaAccessAttrs(item, { sourceRecordId: record.id || item.sourceRecordId || "", sourceRecordType: record.type || item.sourceRecordType || "" })}>Open \${escapeHtml(item.name)}</button>\`,
      ),
      ...mediaNotes,
    );
  }
  if (record.vaccinationRecords?.length) {
    const vaccinationNotes = record.vaccinationRecords
      .filter((item) => !mediaItemHasOpenableSource(item) && item.note)
      .map((item) => \`<p class="muted-text">\${escapeHtml(item.name || "Vaccination record")}: \${escapeHtml(item.note)}</p>\`);
    links.push(
      ...record.vaccinationRecords.filter(mediaItemHasOpenableSource).map(
        (item) =>
          \`<button type="button" class="media-preview-button" data-action="view-media" data-src="\${escapeHtml(item.url || item.dataUrl || "")}" data-media-type="\${escapeHtml(item.type)}" data-media-name="\${escapeHtml(item.name)}"\${mediaAccessAttrs(item, { sourceRecordId: record.id || item.sourceRecordId || "", sourceRecordType: record.type || item.sourceRecordType || "" })}>Open vaccine record: \${escapeHtml(item.name)}</button>\`,
      ),
      ...vaccinationNotes,
    );
  } else if (record.vaccinationFiles) {
    links.push(\`<button type="button" class="media-preview-button" data-action="view-media" data-src="" data-media-type="" data-media-name="\${escapeHtml(record.vaccinationFiles)}">Open vaccine record</button>\`);
  } else if (record.mediaFiles) {
    links.push(\`<button type="button" class="media-preview-button" data-action="view-media" data-src="" data-media-type="" data-media-name="\${escapeHtml(record.mediaFiles)}">Open uploaded file</button>\`);
  }
  return links.length ? \`<div class="detail-media">\${links.join(" ")}</div>\` : "";
}

// Extracted to js/customer.js: customerUploadSectionHtml


function detailRows(record, keys) {
  return keys
    .map(([label, key]) => {
      const value = record[key];
      if (value === undefined || value === null || value === "" || (Array.isArray(value) && !value.length)) return "";
      return \`<div class="detail-row"><strong>\${label}</strong><span>\${Array.isArray(value) ? escapeHtml(value.join(", ")) : escapeHtml(value)}</span></div>\`;
    })
    .join("");
}

function normalizedPhoneHref(phone = "") {
  const digits = String(phone || "").replace(/[^\\d+]/g, "");
  return digits ? \`tel:\${digits}\` : "";
}

function phoneLinkHtml(phone = "", label = "") {
  const href = normalizedPhoneHref(phone);
  const display = label || phone;
  if (!href) return escapeHtml(display || "No phone saved");
  return \`<a class="tel-link" href="\${escapeHtml(href)}">\${escapeHtml(display || phone)}</a>\`;
}

function showDetailDialog(title, html, context = null, options = {}) {
  detailDialogContext = context;
  const dialog = $("#detailDialog");
  clearPopupFeedback(dialog);
  dialog?.classList.remove("is-customer-dog-editor", "has-backdrop-close");
  if (dialog) dialog.dataset.backdropClose = options.backdropClose ? "true" : "false";
  if (options.dialogClass) dialog?.classList.add(options.dialogClass);
  if (options.backdropClose) dialog?.classList.add("has-backdrop-close");
  $("#detailDialogTitle").textContent = title;
  $("#detailDialogBody").innerHTML = html;
  hydrateProfilePhotoElements($("#detailDialogBody"));
  const completeButton = $("#completeDetailTaskButton");
  const headerActionButton = $("#detailDialogHeaderAction");
  if (headerActionButton) {
    headerActionButton.hidden = !options.headerAction;
    headerActionButton.textContent = options.headerAction?.label || "";
    headerActionButton.dataset.action = options.headerAction?.action || "";
    headerActionButton.dataset.id = options.headerAction?.id || "";
    headerActionButton.dataset.sourceId = options.headerAction?.sourceId || "";
    headerActionButton.dataset.stayId = options.headerAction?.stayId || "";
    headerActionButton.dataset.requestCode = options.headerAction?.requestCode || "";
    headerActionButton.dataset.tab = options.headerAction?.tab || "";
  }
  if (context && ["request", "maintenance"].includes(context.type)) {
    const record = readRecords(context.type).find((item) => item.id === context.id);
    completeButton.hidden = Boolean(record?.completed);
  } else {
    completeButton.hidden = true;
  }
  if (dialog && !dialog.open) {
    dialog.showModal();
    pushAppSurfaceHistory(options.historySurface || "detail-dialog");
  }
}

function showMediaDialog(src, type, name, context = null) {
  mediaZoomLevel = 1;
  $("#mediaDialogTitle").textContent = name || "Media";
  const replacePhotoButton = $("#replaceOwnedDogPhotoButton");
  if (replacePhotoButton) {
    replacePhotoButton.hidden = context?.type !== "ownedDogPhoto" || !context?.id;
    replacePhotoButton.dataset.id = context?.id || "";
  }
  if (!src) {
    $("#mediaDialogBody").innerHTML = \`<p>This file was not uploaded to the database. The maximum file size is \${MAX_MEDIA_UPLOAD_MB} MB.</p>\${name ? \`<p><strong>Saved file name:</strong> \${escapeHtml(name)}</p>\` : ""}\`;
    $("#mediaDialog").showModal();
    pushAppSurfaceHistory("media-dialog");
    return;
  }
  const safeSrc = escapeHtml(src || "");
  const safeName = escapeHtml(name || "Uploaded media");
  const isPdf = String(type || "").toLowerCase().includes("pdf")
    || /\\.pdf(?:[?#]|$)/i.test(src)
    || /\\.pdf$/i.test(name || "");
  const openLink = \`<p><a href="\${safeSrc}" target="_blank" rel="noopener">\${isPdf ? "Open PDF in a new tab" : "Open uploaded file in database"}</a></p>\`;
  $("#mediaDialogBody").innerHTML = (type?.startsWith("video/")
    ? \`<video src="\${safeSrc}" controls playsinline></video>\`
    : type?.startsWith("image/") || /\\.(png|jpe?g|gif|webp|avif|bmp|svg)(\\?|#|$)/i.test(src)
      ? \`<div class="media-zoom-controls"><button type="button" class="secondary-button" data-action="media-zoom-out">Zoom Out</button><span id="mediaZoomLabel">100%</span><button type="button" class="secondary-button" data-action="media-zoom-in">Zoom In</button></div><div class="media-zoom-frame"><img id="zoomableMediaImage" src="\${safeSrc}" alt="\${safeName}" /></div>\`
      : /\\.(mp4|mov|webm|m4v)(\\?|#|$)/i.test(src)
        ? \`<video src="\${safeSrc}" controls playsinline></video>\`
        : isPdf
          ? \`<iframe class="media-iframe media-pdf-iframe" src="\${safeSrc}" title="\${safeName}"></iframe>\`
        : type === "external/link"
          ? \`<iframe class="media-iframe" src="\${safeSrc}" title="\${safeName}"></iframe><a href="\${safeSrc}" target="_blank" rel="noopener">Open in a new tab</a>\`
          : \`<p>This file type cannot be previewed here.</p>\`) + openLink;
  $("#mediaDialog").showModal();
  pushAppSurfaceHistory("media-dialog");
}

function updateMediaZoom() {
  const image = $("#zoomableMediaImage");
  const label = $("#mediaZoomLabel");
  if (!image) return;
  image.style.transform = \`scale(\${mediaZoomLevel})\`;
  if (label) label.textContent = \`\${Math.round(mediaZoomLevel * 100)}%\`;
}

// Extracted to js/daily.js: dailyDetailHtml


function requestDetailHtml(record) {
  return \`\${detailRows(record, [["Category", "category"], ["Requested by", "requestedBy"], ["Submitted", "submittedAt"], ["Status", "status"], ["Request", "requestText"], ["Reason", "reason"], ["Completed by", "completedBy"], ["Completed at", "completedAt"]])}\${mediaLinkHtml(record)}\`;
}

function maintenanceDetailHtml(record) {
  return \`\${detailRows(record, [["Location", "location"], ["Reported by", "reportedBy"], ["Submitted", "submittedAt"], ["Status", "status"], ["Issue", "issue"], ["Suggested action", "suggestedAction"], ["Completed by", "completedBy"], ["Completed at", "completedAt"]])}\${mediaLinkHtml(record)}\`;
}

function careLogDetailHtml(record) {
  return \`\${detailRows(record, [["Dog", "dogName"], ["Care type", "careType"], ["Date", "date"], ["Note", "note"], ["Alert admin", "alertAdmin"], ["Logged by", "completedBy"], ["Logged at", "loggedAt"]])}\${mediaLinkHtml(record)}\`;
}

function genericDetailHtml(record) {
  const rows = Object.entries(record)
    .filter(([key, value]) => !["profilePhotoData", "type", "removed", "completed", "mediaItems", "vaccinationRecords"].includes(key) && value !== "" && value !== null && value !== undefined)
    .map(([key, value]) => \`<div class="detail-row"><strong>\${escapeHtml(key)}</strong><span>\${Array.isArray(value) ? escapeHtml(value.join(", ")) : escapeHtml(typeof value === "object" ? JSON.stringify(value, null, 2) : value)}</span></div>\`)
    .join("");
  return \`\${rows}\${mediaLinkHtml(record)}\`;
}

var BOARDING_SERVICE_DUE_WINDOW_HOURS = 48;

// Extracted to js/boarding.js: boardingServiceTaskDisplayName


// Extracted to js/boarding.js: boardingStayRequestLabel


// Extracted to js/settings.js: serviceCatalogForStayRequests


// Extracted to js/settings.js: normalizedServiceLookupText


// Extracted to js/settings.js: serviceDependencyId


// Extracted to js/settings.js: serviceDependencyType


// Extracted to js/settings.js: serviceDependencyParent


// Extracted to js/settings.js: serviceDependencySatisfied


// Extracted to js/settings.js: serviceHasDependentServices


// Extracted to js/settings.js: serviceDependencyChipHtml


// Extracted to js/settings.js: servicePricingScopeLabel


// Extracted to js/settings.js: serviceMatchesCustomerPricingScope


function normalizedBoardingRateType(value = "") {
  const normalized = String(value || "").trim().toLowerCase();
  if (["boarding-program", "program", "stay-program"].includes(normalized)) return "boarding-program";
  if (["standard-boarding", "boarding-rate", "standard"].includes(normalized)) return "standard-boarding";
  return "";
}

function normalizedPricingScope(value = "") {
  const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
  if (["member", "members", "member-only", "member-pricing"].includes(normalized)) return "member";
  if (["non-member", "nonmember", "regular", "public", "standard", "non-member-pricing"].includes(normalized)) return "non-member";
  if (["all", "any", "everyone", "all-customers"].includes(normalized)) return "all";
  return "";
}

function normalizedBoardingRateRole(value = "") {
  const normalized = String(value || "").trim().toLowerCase().replace(/[_\s]+/g, "-");
  if (["shared-crate-additional", "additional", "additional-dog", "shared", "shared-crate"].includes(normalized)) return "shared-crate-additional";
  if (["primary", "standard", "main", ""].includes(normalized)) return "primary";
  return normalized;
}

// Extracted to js/settings.js: serviceBoardingRateType


// Extracted to js/settings.js: serviceIsBoardingProgram


// Extracted to js/settings.js: serviceIsStandardBoardingRate


// Extracted to js/settings.js: serviceBoardingRateChipHtml


// Extracted to js/settings.js: serviceDependencyOptionLabel


// Extracted to js/settings.js: serviceDependencyOptionsHtml


// Extracted to js/settings.js: renderServiceDependencyFields


// Extracted to js/settings.js: syncServiceDependencyFields


// Extracted to js/settings.js: applyLegacyServiceDependencyMigration


function applyLegacySeededPricingCleanup(options = {}) {
  const services = readRecords("service");
  let changed = false;
  const updatedServices = services.map((service) => {
    const name = normalizedServiceLookupText(service.serviceName || "");
    const seededHardCode = name === "member overnight care" && Number(service.basePrice || 0) === 65;
    if (!seededHardCode || service.removed || service.migrationVersion === "seeded-pricing-neutralized-v1") return service;
    changed = true;
    return {
      ...service,
      basePrice: "",
      depositAmount: "",
      boardingRateType: "",
      pricingScope: "",
      boardingRateRole: "",
      flags: normalizedServiceFlags([...(service.flags || []), "Template", "Admin only"]).filter((flag) => flag !== "Active" && flag !== "Member Pricing"),
      pricingNotes: service.pricingNotes || "Legacy seeded hard-coded boarding price neutralized. Admin must enter a price, explicit boarding metadata, and mark Active before use.",
      migrationVersion: "seeded-pricing-neutralized-v1",
      updatedAt: new Date().toISOString(),
    };
  });
  if (!changed) return [];
  writeRecords("service", updatedServices);
  const changedRecords = updatedServices.filter((service) => service.migrationVersion === "seeded-pricing-neutralized-v1");
  if (options.syncRemote && currentRole() === "admin") {
    changedRecords.forEach((service) => sendPayload(service).catch((error) => console.warn("Could not sync seeded pricing cleanup.", error)));
  }
  return changedRecords;
}

function applyLegacyBoardingProgramMigration(options = {}) {
  applyLegacySeededPricingCleanup(options);
  const services = readRecords("service");
  const bootcamp = services.find((service) => {
    if (service.removed || serviceBoardingRateType(service)) return false;
    const name = normalizedServiceLookupText(service.serviceName || "");
    const unit = normalizedServiceLookupText(service.unit || "");
    return name.includes("bootcamp") && unit.includes("night");
  });
  if (!bootcamp?.id) return null;
  const updated = {
    ...bootcamp,
    category: "Boarding",
    unit: bootcamp.unit || "per night",
    boardingRateType: "boarding-program",
    includesBoardingAccommodation: true,
    replacesStandardBoarding: true,
    itemDescription: bootcamp.itemDescription || "Bootcamp training program with overnight accommodation included.",
    updatedAt: new Date().toISOString(),
  };
  writeRecords("service", services.map((service) => (service.id === updated.id ? updated : service)));
  if (options.syncRemote && currentRole() === "admin") {
    sendPayload(updated).catch((error) => console.warn("Could not sync boarding program migration.", error));
  }
  return updated;
}

// Extracted to js/settings.js: serviceCatalogMatchForRequest


// Extracted to js/boarding.js: boardingStayRequestUnitPrice


// Extracted to js/boarding.js: boardingStayRequestUnit


// Extracted to js/customer.js: customerFacingBoardingStayRequestLabel


// Extracted to js/boarding.js: boardingStayRequestDisplayText


// Extracted to js/boarding.js: boardingStayServicesText


// Extracted to js/boarding.js: boardingStayRequestTotal


// Extracted to js/boarding.js: activeBoardingPricingServices


// Extracted to js/boarding.js: boardingRatePlanForCustomer


// Extracted to js/boarding.js: boardingRatePlanForRecord


// Extracted to js/boarding.js: boardingPricingDogKey


// Extracted to js/boarding.js: boardingLineRoleLabel


// Extracted to js/boarding.js: boardingLineDisplayLabel


// Extracted to js/customer.js: customerSharedCrateRequested


// Extracted to js/boarding.js: boardingDogPricingLines


function normalizeInvoiceAdjustments(adjustments = []) {
  return arrayValue(adjustments)
    .map((adjustment) => {
      const type = adjustment.type === "discount" ? "discount" : "charge";
      return {
        ...adjustment,
        type,
        label: adjustment.label || (type === "discount" ? "Discount" : "Other"),
        categoryKey: adjustment.categoryKey || (type === "discount" ? "discount" : "other"),
        amount: Math.max(0, Number(adjustment.amount || 0)),
        reason: String(adjustment.reason || adjustment.note || "").trim(),
        visibleToCustomer: adjustment.visibleToCustomer !== false,
      };
    })
    .filter((adjustment) => adjustment.amount > 0);
}

function invoiceAdjustmentSignedAmount(adjustment = {}) {
  const amount = Math.max(0, Number(adjustment.amount || 0));
  return adjustment.type === "discount" ? -amount : amount;
}

function invoiceAdjustmentsTotal(adjustments = []) {
  return normalizeInvoiceAdjustments(adjustments).reduce((total, adjustment) => total + invoiceAdjustmentSignedAmount(adjustment), 0);
}

function invoiceAdjustmentByKey(adjustments = [], key = "") {
  return normalizeInvoiceAdjustments(adjustments).find((adjustment) => adjustment.categoryKey === key) || {};
}

function invoiceAdjustmentFormChecks(formEl) {
  const otherAmount = Number(formEl.elements.otherChargeAmount?.value || 0);
  const discountAmount = Number(formEl.elements.discountAmount?.value || 0);
  const otherReason = String(formEl.elements.otherChargeReason?.value || "").trim();
  const discountReason = String(formEl.elements.discountReason?.value || "").trim();
  return [
    {
      field: formEl.elements.otherChargeReason,
      message: "Enter a reason for the Other charge.",
      valid: !otherAmount || Boolean(otherReason),
    },
    {
      field: formEl.elements.discountReason,
      message: "Enter a reason for the Discount.",
      valid: !discountAmount || Boolean(discountReason),
    },
  ].filter((check) => check.field);
}

function invoiceAdjustmentsFromStayForm(formEl, existingStay = {}, timestamp = new Date().toISOString()) {
  const existing = normalizeInvoiceAdjustments(existingStay.invoiceAdjustments);
  const preserved = existing.filter((adjustment) => !["other", "discount"].includes(adjustment.categoryKey));
  const existingOther = invoiceAdjustmentByKey(existing, "other");
  const existingDiscount = invoiceAdjustmentByKey(existing, "discount");
  const actorName = currentUser?.name || helperName?.value || "Staff";
  const actorEmail = currentUser?.email || helperEmail?.value || "";
  const makeAdjustment = (type, amount, reason, previous = {}) => {
    if (!amount) return null;
    return {
      ...previous,
      id: previous.id || uid("invoiceAdjustment"),
      type,
      categoryKey: type === "discount" ? "discount" : "other",
      label: type === "discount" ? "Discount" : "Other",
      amount: Math.max(0, Number(amount || 0)),
      reason: String(reason || "").trim(),
      visibleToCustomer: true,
      createdAt: previous.createdAt || timestamp,
      createdByName: previous.createdByName || actorName,
      createdByEmail: previous.createdByEmail || actorEmail,
      updatedAt: timestamp,
      updatedByName: actorName,
      updatedByEmail: actorEmail,
    };
  };
  return [
    ...preserved,
    makeAdjustment("charge", Number(formEl.elements.otherChargeAmount?.value || 0), formEl.elements.otherChargeReason?.value || "", existingOther),
    makeAdjustment("discount", Number(formEl.elements.discountAmount?.value || 0), formEl.elements.discountReason?.value || "", existingDiscount),
  ].filter(Boolean);
}

function invoiceAdjustmentEventChanges(previous = [], next = [], timestamp = new Date().toISOString()) {
  const oldByKey = new Map(normalizeInvoiceAdjustments(previous).map((adjustment) => [adjustment.categoryKey || adjustment.id, adjustment]));
  const nextByKey = new Map(normalizeInvoiceAdjustments(next).map((adjustment) => [adjustment.categoryKey || adjustment.id, adjustment]));
  const actorName = currentUser?.name || helperName?.value || "Staff";
  const actorEmail = currentUser?.email || helperEmail?.value || "";
  const events = [];
  nextByKey.forEach((adjustment, key) => {
    const old = oldByKey.get(key);
    const changed = old && (Number(old.amount || 0) !== Number(adjustment.amount || 0) || String(old.reason || "") !== String(adjustment.reason || ""));
    if (!old || changed) {
      events.push({
        id: uid("invoiceEvent"),
        action: old ? \`updated-\${adjustment.type}\` : \`added-\${adjustment.type}\`,
        adjustmentId: adjustment.id || "",
        label: adjustment.label || "",
        amount: adjustment.amount,
        reason: adjustment.reason,
        at: timestamp,
        by: actorName,
        byEmail: actorEmail,
      });
    }
  });
  oldByKey.forEach((adjustment, key) => {
    if (nextByKey.has(key)) return;
    events.push({
      id: uid("invoiceEvent"),
      action: \`removed-\${adjustment.type}\`,
      adjustmentId: adjustment.id || "",
      label: adjustment.label || "",
      amount: adjustment.amount,
      reason: adjustment.reason,
      at: timestamp,
      by: actorName,
      byEmail: actorEmail,
    });
  });
  return events;
}

function invoiceAdjustmentsChanged(previous = [], next = []) {
  const stable = (adjustments) => normalizeInvoiceAdjustments(adjustments)
    .map((adjustment) => [adjustment.categoryKey, adjustment.type, Number(adjustment.amount || 0), adjustment.reason])
    .sort((a, b) => String(a[0]).localeCompare(String(b[0])));
  return JSON.stringify(stable(previous)) !== JSON.stringify(stable(next));
}

// Extracted to js/boarding.js: boardingPricingSnapshotForStay


// Extracted to js/boarding.js: boardingStayInvoiceTotal


// Extracted to js/boarding.js: boardingStayInvoiceSummaryHtml


// Extracted to js/boarding.js: boardingStayHasService


// Extracted to js/boarding.js: boardingServiceTaskQuantity


// Extracted to js/boarding.js: boardingServiceTaskKey


// Extracted to js/boarding.js: boardingServiceTaskNameKey


// Extracted to js/boarding.js: boardingServiceTaskNameFromKey


// Extracted to js/boarding.js: boardingServiceTaskSources


// Extracted to js/boarding.js: boardingServiceTaskStableId


// Extracted to js/boarding.js: boardingStayServiceTasks


// Extracted to js/boarding.js: boardingStayServiceStats


// Extracted to js/boarding.js: boardingStayServiceDueInfo


// Extracted to js/boarding.js: boardingStayServiceFlagHtml


// Extracted to js/boarding.js: boardingStayServiceTaskListHtml


// Extracted to js/boarding.js: boardingStayWithServiceTaskStatus


// Extracted to js/boarding.js: updateBoardingStayServiceTaskStatus


// Extracted to js/settings.js: stayServiceTaskByReference


// Extracted to js/settings.js: stayServiceCompletionConfirmationHtml


// Extracted to js/settings.js: showStayServiceCompletionConfirmation


// Extracted to js/boarding.js: boardingStayDetailCardHtml


// Extracted to js/boarding.js: boardingDogSummaryHeaderHtml


// Extracted to js/boarding.js: boardingDogDetailHtml


// Extracted to js/customer.js: customerBoardingDogDetailHtml


// Extracted to js/boarding.js: boardingDogIdFromCustomerDogValue


// Extracted to js/customer.js: customerDogHasBoardingLink


function explicitLinkedCustomerDogForBoarding(record = {}) {
  const boardingIds = new Set([
    record.id,
    ...(record.sourceRecordIds || []),
    ...(record.duplicateProfileIds || []),
  ].map(boardingDogIdFromCustomerDogValue).filter(Boolean));
  return readRecords("customerDog").find((dog) => {
    if (dog.removed) return false;
    if (record.linkedCustomerDogId && dog.id === record.linkedCustomerDogId) return true;
    return [...boardingIds].some((boardingId) => customerDogHasBoardingLink(dog, boardingId));
  }) || null;
}

// Extracted to js/customer.js: customerDogForBoardingRequest


// Extracted to js/customer.js: openCustomerDogEditorForRequest


// Extracted to js/customer.js: openCustomerRequestDetail


function detailForRecord(type, record, options = {}) {
  if (!record) return "";
  if (type === "dailyTask") return dailyDetailHtml(record);
  if (type === "boardingDog") return boardingDogDetailHtml(record, options.stayId || "");
  if (type === "request") return requestDetailHtml(record);
  if (type === "maintenance") return maintenanceDetailHtml(record);
  if (type === "careLog") return careLogDetailHtml(record);
  return genericDetailHtml(record);
}

function alertRecordContextHtml(type, record = {}) {
  const linkedCustomerDog = type === "boardingDog" ? explicitLinkedCustomerDogForBoarding(record) : null;
  const dogName = record.dogName || record.callName || record.showName || linkedCustomerDog?.dogName || "";
  const customerName = record.ownerName || record.customerName || linkedCustomerDog?.ownerName || record.requestedBy || "";
  const customerEmail = record.ownerEmail || record.customerEmail || linkedCustomerDog?.ownerEmail || "";
  const customerPhone = record.ownerPhone || record.customerPhone || linkedCustomerDog?.ownerPhone || "";
  const rows = [
    ["Dog", dogName],
    ["Customer", customerName],
    ["Customer email", customerEmail],
    ["Customer phone", customerPhone],
  ].filter(([, value]) => value);
  if (!rows.length) return "";
  return \`<section class="popup-record-section alert-context-section"><h3>Alert context</h3>\${rows.map(([label, value]) => \`<div class="detail-row"><strong>\${escapeHtml(label)}</strong><span>\${escapeHtml(value)}</span></div>\`).join("")}</section>\`;
}

function alertDetailForRecord(type, record = {}) {
  return \`\${alertRecordContextHtml(type, record)}\${detailForRecord(type, record)}\`;
}

function alertTitleForRecord(type, record = {}) {
  const linkedCustomerDog = type === "boardingDog" ? explicitLinkedCustomerDogForBoarding(record) : null;
  const dogName = record.dogName || record.callName || record.showName || linkedCustomerDog?.dogName || "";
  if (dogName) return \`Alert: \${dogName}\`;
  return \`Alert: \${titleForRecord(type, record).replace(/^Record Details$/, "Record")}\`;
}

function titleForRecord(type, record = {}) {
  if (currentRole() === "customer" && type === "boardingDog") return \`Request: \${record.dogName || "Dog"}\`;
  const labels = {
    ownedDog: \`Dog: \${record.callName || record.showName || "Record"}\`,
    boardingDog: \`Boarding Dog: \${record.dogName || "Record"}\`,
    request: \`Request: \${record.category || "Record"}\`,
    maintenance: \`Maintenance: \${record.location || "Record"}\`,
    careLog: \`Care Alert: \${record.dogName || "Dog"}\`,
    timesheet: \`Timesheet: \${record.helperName || "Record"}\`,
    service: \`Service: \${record.serviceName || "Record"}\`,
    dailyTask: \`Daily Report: \${record.date || "Record"}\`,
    customerDog: \`Customer Dog: \${record.dogName || "Record"}\`,
    boardingAgreement: \`Boarding Agreement: \${record.signerName || record.signerEmail || "Record"}\`,
    settingsUser: \`User: \${record.name || record.email || "Record"}\`,
    cfoNote: \`CFO Note: \${record.title || "Record"}\`,
    calendarNote: \`Calendar Note: \${record.noteDate || "Record"}\`,
  };
  return labels[type] || "Record Details";
}

function validateForm(targetForm, extraChecks = []) {
  let firstInvalid = null;
  [...targetForm.elements].forEach((field) => field.name && clearFieldError(field));
  [...targetForm.elements].forEach((field) => {
    if (!field.name || field.disabled || field.type === "hidden" || field.type === "file") return;
    const empty = field.required && !String(field.value || "").trim();
    const badFormat = field.value && !field.checkValidity();
    if (empty || badFormat) {
      const message = empty ? \`\${friendlyName(field)} is required before saving.\` : \`Check \${friendlyName(field).toLowerCase()} before saving.\`;
      setFieldError(field, message);
      firstInvalid = firstInvalid || field;
    }
  });
  extraChecks.forEach(({ field, message, valid }) => {
    if (valid) return;
    setFieldError(field, message);
    firstInvalid = firstInvalid || field;
  });
  if (firstInvalid) {
    // Reveal the wizard panel before focusing an invalid field. Native form
    // validation cannot focus required controls on a hidden earlier step.
    if (targetForm.getAttribute("id") === "customerDogForm") {
      const panel = firstInvalid.closest("[data-customer-dog-step]");
      if (panel) setCustomerDogWizardStep(panel.dataset.customerDogStep);
    }
    firstInvalid.focus({ preventScroll: true });
    firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast("Please fix the highlighted fields before saving.");
    return false;
  }
  return true;
}

function generatedCareEntry(record, log, type) {
  const date = dateOnly(log.date || record.date) || todayDate();
  return {
    id: log.id ? \`\${record.id}-\${log.id}-\${type}\` : uid("care-log"),
    sourceDailyTaskId: record.id,
    sourceCareLogId: log.id || "",
    type,
    date,
    minutes: log.minutes || "",
    note: log.note || "",
    mediaItems: arrayValue(log.mediaItems),
    completedBy: log.completedBy || record.helperName || "",
    ...(log.loggedAt ? {loggedAt: log.loggedAt} : {}),
    ...(log.createdAt ? {createdAt: log.createdAt} : {}),
    ...(log.updatedAt ? {updatedAt: log.updatedAt, updatedByEmail: log.updatedByEmail || "", editHistory: arrayValue(log.editHistory)} : {}),
  };
}

function removeGeneratedDogCare(dog, dailyTaskId) {
  const clean = normalizeOwnedDogCare(dog);
  clean.exerciseLogs = clean.exerciseLogs.filter((log) => log.sourceDailyTaskId !== dailyTaskId);
  clean.trainingLogs = clean.trainingLogs.filter((log) => log.sourceDailyTaskId !== dailyTaskId);
  clean.bathHistory = clean.bathHistory.filter((log) => log.sourceDailyTaskId !== dailyTaskId);
  clean.heatHistory = clean.heatHistory.filter((log) => log.sourceDailyTaskId !== dailyTaskId);
  clean.careNotesHistory = clean.careNotesHistory.filter((log) => log.sourceDailyTaskId !== dailyTaskId);
  if (clean.lastExerciseUpdatedFromDailyTaskId === dailyTaskId) clean.lastExerciseDate = latestLogDate(clean.exerciseLogs);
  if (clean.lastTrainingUpdatedFromDailyTaskId === dailyTaskId) clean.lastTrainingDate = latestLogDate(clean.trainingLogs);
  if (clean.bathUpdatedFromDailyTaskId === dailyTaskId) {
    clean.lastBath = latestLogDate(clean.bathHistory);
    clean.nextBath = nextBathFromFrequency(clean.lastBath, clean.bathIntervalDays);
  }
  if (clean.heatUpdatedFromDailyTaskId === dailyTaskId) {
    clean.lastHeat = latestLogDate(clean.heatHistory);
  }
  const heat = ownedDogHeatCycleEstimate(clean);
  clean.nextHeat = heat.nextHeat;
  clean.heatCycleLengthDays = heat.cycleLengthDays;
  return clean;
}

function setIfNewer(record, field, date, sourceField, sourceId) {
  if (!date) return;
  if (!record[field] || dateOnlyTime(record[field]) <= dateOnlyTime(date) || record[sourceField] === sourceId) {
    record[field] = date;
    record[sourceField] = sourceId;
  }
}

// Extracted to js/daily.js: syncOwnedDogCareFromDailyReport


async function syncBathDatesFromDailyReport(record) {
  await syncOwnedDogCareFromDailyReport(record);
}

function upcomingBoardingTaskGroups() {
  const today = todayDate();
  const tomorrow = addDays(today, 1);
  const groups = new Map();
  const addTask = (dog, taskText) => {
    const dogName = String(dog.dogName || dog.callName || "Dog").trim() || "Dog";
    const key = dogName.toLowerCase();
    if (!groups.has(key)) groups.set(key, { dogId: dog.id || "", dogName, tasks: [] });
    groups.get(key).tasks.push(taskText);
  };
  readRecords("boardingDog").forEach((dog) => {
    (dog.stays || []).forEach((stay) => {
      if (stay.dropoffTime?.slice(0, 10) === today) addTask(dog, \`drop-off scheduled at \${formatDateTime(stay.dropoffTime)}.\`);
      if (stay.pickupTime?.slice(0, 10) === today) addTask(dog, \`pick-up scheduled at \${formatDateTime(stay.pickupTime)}.\`);
      if (boardingStayHasService(stay, "Bath")) {
        const pickupDate = stay.pickupTime?.slice(0, 10);
        if (pickupDate === today) addTask(dog, \`bath requested. \${stay.bathPlan}\`);
        if (pickupDate === tomorrow) addTask(dog, "bath requested for tomorrow pickup. Complete bath today if pickup is during busy kennel hours.");
      }
    });
  });
  return [...groups.values()];
}

function boardingTaskTextFromGroups(groups = []) {
  return groups.flatMap((group) => (group.tasks || []).map((task) => \`\${group.dogName || "Dog"} \${task}\`)).join("\\n");
}

function upcomingBoardingTaskText() {
  return boardingTaskTextFromGroups(upcomingBoardingTaskGroups());
}

// Extracted to js/daily.js: dailySubmissionDate


function isRecentDailySubmission(record = {}, daysBack = 3) {
  const recordDate = dailySubmissionDate(record);
  if (!recordDate) return false;
  return recordDate >= addDays(todayDate(), -daysBack) && recordDate <= todayDate();
}

// Extracted to js/daily.js: dailySubmissionDisplayPriority


function staffNoteTimePrefix(value = new Date()) {
  return new Date(value).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

// Extracted to js/daily.js: calendarNoteKind


// Extracted to js/daily.js: calendarNoteKindLabel


function staffNoteIdentityKey(note = {}) {
  const author = String(note.createdBy || note.helperName || note.authorName || note.updatedBy || "").trim().toLowerCase();
  const email = String(note.createdByEmail || note.updatedByEmail || note.helperEmail || note.authorEmail || "").trim().toLowerCase();
  const hasUsefulAuthor = author && !["author not recorded", "unknown staff", "staff"].includes(author);
  if (hasUsefulAuthor) return \`name:\${author}\`;
  return email ? \`email:\${email}\` : "unknown";
}

function staffNoteGroupKey(note = {}) {
  return [calendarNoteDate(note), staffNoteIdentityKey(note)].join("|");
}

// Extracted to js/daily.js: calendarNoteGroupKey


function specialNoteEntryText(value = "", timestamp = new Date()) {
  const timeText = staffNoteTimePrefix(timestamp);
  return String(value || "")
    .split("\\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => /\\[[^\\]]*\\d{1,2}:\\d{2}[^\\]]*\\]\\s*$/i.test(line) ? line : \`\${line} - [\${timeText}]\`)
    .join("\\n");
}

// Extracted to js/daily.js: calendarNoteDisplayText


function groupedRecentStaffNotes(notes = []) {
  const groups = new Map();
  notes.forEach((note) => {
    const key = staffNoteGroupKey(note);
    const existing = groups.get(key);
    if (!existing) {
      groups.set(key, { ...note, id: note.id, ids: [note.id].filter(Boolean), note: note.note || "" });
      return;
    }
    existing.ids.push(note.id);
    existing.note = [existing.note, note.note].filter(Boolean).join("\\n");
    existing.updatedAt = new Date(existing.updatedAt || existing.submittedAt || 0) > new Date(note.updatedAt || note.submittedAt || 0) ? existing.updatedAt : note.updatedAt;
  });
  return [...groups.values()];
}

// Extracted to js/daily.js: groupedCalendarNotesForDisplay


function renderDemoSubmissions() {
  if (document.getElementById("dailyActivityPanel")?.hidden) return;
  const dailyRecords = readRecords("dailyTask");
  const calendarNotes = readRecords("calendarNote").filter((note) => !note.removed);
  const saved = [
    ...dailyRecords,
    ...groupedCalendarNotesForDisplay(calendarNotes).map((note) => ({ ...note, date: calendarNoteDate(note), isCalendarNoteSubmission: true })),
  ]
    .filter((submission) => !submission.removed && isRecentDailySubmission(submission))
    .sort((a, b) => (
      String(dailySubmissionDate(b)).localeCompare(String(dailySubmissionDate(a)))
      || dailySubmissionDisplayPriority(a) - dailySubmissionDisplayPriority(b)
      || new Date(b.updatedAt || b.submittedAt || 0) - new Date(a.updatedAt || a.submittedAt || 0)
    ));
  $("#recentSubmissions").innerHTML = saved.length
    ? saved
        .map((submission) => {
          if (submission.isCalendarNoteSubmission) {
            const noteKind = calendarNoteKindLabel(submission);
            const noteAction = submission.isGroupedCalendarNote ? "view-calendar-note-group" : "view-calendar-note";
            const ids = submission.ids?.length ? submission.ids.join(",") : submission.id;
            const noteClass = noteKind === "Staff Note" ? " is-staff-note" : " is-special-note";
            return \`<article class="submission-item clickable-card\${noteClass}" data-action="\${noteAction}" data-id="\${escapeHtml(submission.id)}" data-ids="\${escapeHtml(ids || "")}"><strong>\${escapeHtml(submission.noteDate || submission.date || "")} - \${escapeHtml(noteKind)}</strong><p class="staff-note-message">\${multilineHtml(submission.note || "")}</p><span>Written by \${escapeHtml(calendarNoteAuthorText(submission))}</span></article>\`;
          }
          const completedTasks = completedTasksForRecord(submission);
          const careLogs = submission.structuredCareLogs || submission.careLogs || [];
          const staffSummary = Object.entries(
            completedTasks.reduce((totals, task) => {
              const name = task.completedBy || "Staff";
              totals[name] = (totals[name] || 0) + 1;
              return totals;
            }, {}),
          )
            .map(([name, count]) => \`\${name}: \${count}\`)
            .join(" | ");
          const remaining = Math.max(totalConfiguredTaskCount() - completedTasks.length, 0);
          return \`<article class="submission-item clickable-card" data-action="view-daily" data-id="\${submission.id}"><strong>\${escapeHtml(submission.date || dailySubmissionDate(submission))} - Completed Work</strong><p>\${escapeHtml(submission.dayOfWeek || "")} | \${completedTasks.length} task\${completedTasks.length === 1 ? "" : "s"} done | \${remaining} open | \${careLogs.length} care log\${careLogs.length === 1 ? "" : "s"}</p><p>\${escapeHtml(staffSummary || "No task completions yet.")}</p></article>\`;
        })
        .join("")
    : "<p>No submissions from the last 3 days yet.</p>";
}

function canEditRecentDailyReport(record) {
  if (!isRecentDailySubmission(record)) return false;
  if (currentRole() === "admin") return true;
  return record?.helperEmail === currentUser?.email;
}

function canEditOwnToday(record) {
  if (currentRole() === "admin") return true;
  return record?.date === todayDate() && timesheetBelongsToCurrentUser(record);
}

function matches(record, query) {
  return JSON.stringify(record).toLowerCase().includes(query.trim().toLowerCase());
}

// Extracted to js/boarding.js: boardingDogSearchText


// Extracted to js/boarding.js: boardingDogMatchesSearch


// Extracted to js/daily.js: ownedDogCareTagsHtml


// Extracted to js/daily.js: ownedDogMobileCardHtml


// Extracted to js/daily.js: ownedDogPhotoUploadDialogHtml


// Extracted to js/daily.js: openOwnedDogPhotoUploadPopup


function previewOwnedDogMobilePhoto(input) {
  const file = input?.files?.[0];
  const preview = $("#ownedDogPhotoUploadPreview");
  const initials = $("#ownedDogPhotoUploadInitials");
  if (!file || !preview || !initials) return;
  if (!isSupportedDogPhoto(file)) {
    input.value = "";
    showToast("Choose a JPG, PNG, or WebP profile photo.");
    return;
  }
  const objectUrl = URL.createObjectURL(file);
  preview.onload = () => URL.revokeObjectURL(objectUrl);
  preview.src = objectUrl;
  preview.hidden = false;
  initials.hidden = true;
}

async function submitOwnedDogPhotoUpload(formEl) {
  const record = readRecords("ownedDog").find((item) => item.id === formEl.dataset.id && !item.removed);
  const input = formEl.querySelector("#ownedDogMobilePhotoInput");
  const file = input?.files?.[0];
  if (!record || !file) {
    showToast("Choose a dog photo before uploading.");
    return;
  }
  if (!isSupportedDogPhoto(file)) {
    showToast("Choose a JPG, PNG, or WebP profile photo.");
    return;
  }
  const submitButton = formEl.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Uploading...";
  }
  const photoUpload = await uploadDogPhotoToSupabase(file, record.id);
  const url = photoUpload.url;
  const error = photoUpload.error;
  const storagePath = photoUpload.storagePath;
  if (!url && !storagePath) {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "Upload Photo";
    }
    showToast(error || "The profile photo could not be uploaded.");
    return;
  }
  const updated = upsertRecord("ownedDog", { ...record, profilePhotoUrl: url || "", profilePhotoPath: storagePath || "", profilePhotoData: "", profilePhotoMeta: photoUpload.mediaMeta || {}, updatedAt: new Date().toISOString() });
  await sendPayload(updated);
  await addAuditLog("Uploaded dog profile photo", "ownedDog", updated, ownedDogDisplayName(updated));
  renderOwnedDogs();
  renderDashboard();
  $("#detailDialog").close();
  showToast(\`\${ownedDogDisplayName(updated) || "Dog"} photo uploaded.\`);
}

// Extracted to js/daily.js: renderOwnedDogMobileCards


// Extracted to js/daily.js: renderOwnedDogs


// Extracted to js/daily.js: renderOwnedDogFilterCounts


// Extracted to js/boarding.js: boardingRosterFilters


// Extracted to js/boarding.js: boardingRosterFilterLabel


// Extracted to js/boarding.js: boardingDogMatchesRosterFilter


// Extracted to js/boarding.js: renderBoardingRosterTabs


function sameDateValue(value, date = todayDate()) {
  return dateOnly(value) === date;
}

// Extracted to js/boarding.js: boardingQueueStayMatchesGroup


// Extracted to js/boarding.js: boardingQueueStayForGroup


// Extracted to js/boarding.js: boardingQueueRecordMatchesGroup


// Extracted to js/boarding.js: boardingQueueGroupHtml


// Extracted to js/boarding.js: renderBoardingQueueGroups


var linkedCustomerDogLookupCache = {
  signature: "",
  byId: new Map(),
  byBoardingId: new Map(),
  byOwnerDog: new Map(),
};

function linkedCustomerDogLookup() {
  const signature = recordRevisionSignatureFor(["customerDog"]);
  if (linkedCustomerDogLookupCache.signature === signature) return linkedCustomerDogLookupCache;
  const customerDogs = readRecords("customerDog").filter((dog) => !dog.removed);
  const byId = new Map();
  const byBoardingId = new Map();
  const byOwnerDog = new Map();
  customerDogs.forEach((dog) => {
    if (dog.id) byId.set(dog.id, dog);
    [
      dog.linkedBoardingDogId,
      dog.sourceBoardingDogId,
      ...arrayValue(dog.legacyBoardingDogIds),
    ].filter(Boolean).forEach((id) => {
      const key = String(id).replace(/^boarding:/, "");
      if (!byBoardingId.has(key)) byBoardingId.set(key, dog);
    });
    const dogName = String(dog.dogName || "").trim().toLowerCase();
    [dog.ownerEmail, dog.customerEmail].map(normalizeEmail).filter(Boolean).forEach((email) => {
      const key = email + "|" + dogName;
      if (!byOwnerDog.has(key)) byOwnerDog.set(key, dog);
    });
  });
  linkedCustomerDogLookupCache = { signature, byId, byBoardingId, byOwnerDog };
  return linkedCustomerDogLookupCache;
}

function linkedCustomerDogForBoarding(record = {}) {
  const lookup = linkedCustomerDogLookup();
  if (record.linkedCustomerDogId) {
    const explicitlyLinked = lookup.byId.get(record.linkedCustomerDogId);
    if (explicitlyLinked) return explicitlyLinked;
  }
  const boardingIds = [
    record.id,
    ...arrayValue(record.sourceRecordIds),
    ...arrayValue(record.duplicateProfileIds),
    ...arrayValue(record.legacyBoardingDogIds),
  ].filter(Boolean).map((id) => String(id).replace(/^boarding:/, ""));
  const linkedByBoardingId = boardingIds.map((id) => lookup.byBoardingId.get(id)).find(Boolean);
  if (linkedByBoardingId) return linkedByBoardingId;
  const ownerEmails = boardingOwnerEmails(record);
  if (!ownerEmails.length) return null;
  const dogName = String(record.dogName || "").trim().toLowerCase();
  return ownerEmails.map((email) => lookup.byOwnerDog.get(email + "|" + dogName)).find(Boolean) || null;
}

// Extracted to js/boarding.js: boardingDogForCustomerDog


// Extracted to js/notifications.js: baseBoardingOwnerEmails


// Extracted to js/notifications.js: boardingOwnerEmails


// Extracted to js/boarding.js: boardingDogVisibleToCustomer


// Extracted to js/customer.js: customerDogIdentityKey


function mergeCustomerDogDisplayGroup(records = []) {
  if (records.length <= 1) return records[0] || {};
  const primary = [...records].sort((a, b) => {
    const photoDiff = Number(profilePhotoHasSource(b)) - Number(profilePhotoHasSource(a));
    if (photoDiff) return photoDiff;
    return itemSortTime(b) - itemSortTime(a);
  })[0] || {};
  const merged = {
    ...primary,
    duplicateCustomerDogIds: [...new Set(records.map((record) => record.id).filter((id) => id && id !== primary.id))],
    vaccinationRecords: mergeObjectList(records, "vaccinationRecords", (item) => item.id || item.url || item.dataUrl || item.name || JSON.stringify(item)),
    customerUpdates: mergeObjectList(records, "customerUpdates", (item) => item.id || \`\${item.createdAt || item.submittedAt || ""}|\${item.note || ""}\`),
  };
  ["linkedBoardingDogId", "sourceBoardingDogId"].forEach((field) => {
    if (merged[field]) return;
    const fallback = records.find((record) => record[field]);
    if (fallback) merged[field] = fallback[field];
  });
  canonicalDogProfileFields.forEach((field) => {
    if (merged[field]) return;
    const fallback = records.find((record) => record[field]);
    if (fallback) merged[field] = fallback[field];
  });
  return merged;
}

function mergeCustomerDogDisplayRecords(records = [], email = currentUser?.email) {
  const groups = new Map();
  const ungrouped = [];
  records.forEach((record) => {
    const key = customerDogIdentityKey(record, email);
    if (!key) {
      ungrouped.push(record);
      return;
    }
    groups.set(key, [...(groups.get(key) || []), record]);
  });
  return [...groups.values()].map(mergeCustomerDogDisplayGroup).concat(ungrouped);
}

// Extracted to js/customer.js: customerDogVisibleToCustomer


// Extracted to js/customer.js: customerDogFromBoardingDog


// Extracted to js/customer.js: customerDogsForCurrentUser


// Extracted to js/customer.js: customerDogPhotoHtml


// Extracted to js/customer.js: editableCustomerDogForCurrentUser


// Extracted to js/settings.js: openEditableCustomerDogById


// Extracted to js/customer.js: customerUpdatesForCurrentUser


// Extracted to js/customer.js: renderCustomerUpdates


// Extracted to js/customer.js: customerUploadedFileEntriesForCurrentUser


// Extracted to js/customer.js: renderCustomerFiles


async function mirrorBoardingCustomerUpdateToCustomerDog(boardingRecord = {}, update = {}) {
  const linkedDog = linkedCustomerDogForBoarding(boardingRecord);
  if (!linkedDog?.id || linkedDog.isSharedBoardingDog) return null;
  const existingUpdates = linkedDog.customerUpdates || [];
  const nextUpdate = {
    ...update,
    sourceBoardingDogId: boardingRecord.id || "",
    linkedBoardingDogId: boardingRecord.id || "",
    dogName: boardingRecord.dogName || linkedDog.dogName || "",
  };
  const updates = [nextUpdate, ...existingUpdates.filter((item) => item.id !== update.id)];
  const updatedDog = upsertRecord("customerDog", {
    ...linkedDog,
    customerUpdates: updates,
    linkedBoardingDogId: boardingRecord.id || linkedDog.linkedBoardingDogId || "",
    updatedAt: new Date().toISOString(),
  });
  await sendPayload(updatedDog);
  return updatedDog;
}

// Extracted to js/boarding.js: boardingDraftFromCustomerDog


var canonicalDogProfileFields = [
  "dogName",
  "pricingScopeOverride",
  "breedDescription",
  "registeredName",
  "showRegistrationEnabled",
  "akcRegistrationNumber",
  "microchipNumber",
  "sireName",
  "damName",
  "dateOfBirth",
  "sex",
  "spayNeuterStatus",
  "ownerName",
  "ownerPhone",
  "ownerEmail",
  "customerEmail",
  "secondaryOwnerEmail",
  "emergencyName",
  "emergencyPhone",
  "vetInfo",
  "foodInstructions",
  "specialCare",
  "rabiesDate",
  "dhppDate",
  "bordetellaDate",
  "nextRabiesDate",
  "nextDhppDate",
  "nextBordetellaDate",
  "heartwormDate",
  "leptospirosisDate",
  "rabiesGoodThreeYears",
  "dhppGoodThreeYears",
  "rabiesDuration",
  "dhppDuration",
  "profilePhotoUrl",
  "profilePhotoPath",
  "profilePhotoData",
  "profilePhotoMeta",
  "profilePhotoSourceRecordId",
  "profilePhotoSourceRecordType",
  "vaccinationRecords",
  "vaccinationFiles",
];

function dogProfileFieldPatch(source = {}) {
  return canonicalDogProfileFields.reduce((patch, field) => {
    if (Object.prototype.hasOwnProperty.call(source, field)) patch[field] = source[field];
    return patch;
  }, {});
}

// Extracted to js/boarding.js: boardingDogWithCanonicalProfile


// Extracted to js/boarding.js: boardingDogWithCustomerProfilePatch


function matchingCustomerDogForBoardingProfile(record = {}) {
  const linked = linkedCustomerDogForBoarding(record);
  if (linked?.id && !linked.isSharedBoardingDog) return linked;
  const ownerEmails = boardingOwnerEmails(record);
  const dogName = String(record.dogName || "").trim().toLowerCase();
  if (!dogName || !ownerEmails.length) return null;
  return readRecords("customerDog").find((dog) => {
    if (dog.removed) return false;
    if (record.linkedCustomerDogId && dog.id === record.linkedCustomerDogId) return true;
    const dogEmails = uniqueEmails(dog.ownerEmail, dog.customerEmail);
    return dogEmails.some((email) => ownerEmails.includes(email))
      && String(dog.dogName || "").trim().toLowerCase() === dogName;
  }) || null;
}

// Extracted to js/customer.js: saveCanonicalCustomerDogForBoarding


// Extracted to js/settings.js: stableLegacyPart


// Extracted to js/settings.js: stableLegacyId


function latestRecord(records = []) {
  return [...records].filter(Boolean).sort((a, b) => new Date(b.updatedAt || b.submittedAt || 0) - new Date(a.updatedAt || a.submittedAt || 0))[0] || {};
}

function earliestTimestamp(records = []) {
  return [...records]
    .map((record) => record?.submittedAt || record?.createdAt || record?.updatedAt || "")
    .filter(Boolean)
    .sort()[0] || new Date().toISOString();
}

function legacyDogRecordDiffers(existing = {}, next = {}) {
  const scrub = (record = {}) => {
    const copy = { ...record };
    delete copy.updatedAt;
    return copy;
  };
  return JSON.stringify(scrub(existing)) !== JSON.stringify(scrub(next));
}

async function upsertDerivedRecord(type = "", payload = {}) {
  if (!type || !payload?.id) return null;
  const existing = readRecords(type).find((record) => record.id === payload.id);
  const next = {
    ...(existing || {}),
    ...payload,
    submittedAt: existing?.submittedAt || payload.submittedAt || new Date().toISOString(),
    removed: false,
  };
  if (existing && !legacyDogRecordDiffers(existing, next)) return null;
  const saved = upsertRecord(type, next);
  await sendPayload(saved);
  return saved;
}

function canonicalDogIdForLegacyCustomerDog(customerDog = {}) {
  const existing = readRecords("legacyDogLink").find((link) => !link.removed && link.oldCustomerDogId === customerDog.id);
  return existing?.dogId || stableLegacyId("dog", "customer", customerDog.id);
}

function canonicalDogIdForLegacyBoardingDog(boardingDog = {}) {
  const existing = readRecords("legacyDogLink").find((link) => !link.removed && link.oldBoardingDogId === boardingDog.id);
  return existing?.dogId || stableLegacyId("dog", "boarding", boardingDog.id);
}

// Extracted to js/notifications.js: legacyOwnerEmailsForRecord


// Extracted to js/notifications.js: uniqueEmailNameCustomerMatch


function legacyCustomerDogForBoardingDog(record = {}, customerDogs = []) {
  if (!record?.id) return null;
  if (record.linkedCustomerDogId) {
    const linked = customerDogs.find((dog) => dog.id === record.linkedCustomerDogId && !dog.removed);
    if (linked) return { dog: linked, matchType: "linkedCustomerDogId", needsReview: false };
  }
  const explicit = customerDogs.find((dog) => !dog.removed && customerDogHasBoardingLink(dog, record.id));
  if (explicit) return { dog: explicit, matchType: "customerDogBoardingLink", needsReview: false };
  const uniqueMatch = uniqueEmailNameCustomerMatch(record, customerDogs);
  return uniqueMatch ? { dog: uniqueMatch, matchType: "uniqueEmailAndDogName", needsReview: true } : null;
}

function mergedLegacyVaccinationRecords(records = []) {
  const byKey = new Map();
  records.flatMap((record) => record.vaccinationRecords || []).forEach((item) => {
    const key = item.id || item.url || item.dataUrl || item.name || JSON.stringify(item);
    if (!key || byKey.has(key)) return;
    byKey.set(key, item);
  });
  return [...byKey.values()];
}

function canonicalDogPayloadFromLegacy(dogId = "", sources = {}) {
  const customerDogs = sources.customerDogs || [];
  const boardingDogs = sources.boardingDogs || [];
  const customerDog = latestRecord(customerDogs);
  const boardingDog = chooseBoardingProfilePrimary(boardingDogs) || latestRecord(boardingDogs);
  const ownerEmail = normalizeEmail(customerDog.ownerEmail || customerDog.customerEmail || boardingDog.ownerEmail || boardingDog.customerEmail || boardingDog.linkedOwnerEmail);
  const ownerAccount = ownerEmail ? savedUserFor({ email: ownerEmail }) || {} : {};
  const allSources = [...customerDogs, ...boardingDogs];
  return {
    type: "dog",
    id: dogId,
    submittedAt: earliestTimestamp(allSources),
    dogName: customerDog.dogName || boardingDog.dogName || "Dog",
    pricingScopeOverride: normalizedPricingScope((customerDog.id ? customerDog : boardingDog).pricingScopeOverride) === "member" ? "member" : "non-member",
    ownerUserId: ownerAccount.id || "",
    ownerEmail,
    ownerName: customerDog.ownerName || boardingDog.ownerName || ownerAccount.name || "",
    ownerPhone: customerDog.ownerPhone || boardingDog.ownerPhone || "",
    secondaryOwnerEmail: normalizeEmail(customerDog.secondaryOwnerEmail || boardingDog.secondaryOwnerEmail),
    breed: customerDog.breed || customerDog.breedDescription || boardingDog.breed || boardingDog.breedDescription || "",
    breedDescription: customerDog.breedDescription || boardingDog.breedDescription || "",
    ...dogShowRegistrationPatch(customerDog, boardingDog),
    akcRegistrationNumber: customerDog.akcRegistrationNumber || boardingDog.akcRegistrationNumber || "",
    microchipNumber: customerDog.microchipNumber || boardingDog.microchipNumber || "",
    sireName: customerDog.sireName || boardingDog.sireName || "",
    damName: customerDog.damName || boardingDog.damName || "",
    sex: customerDog.sex || boardingDog.sex || "Unknown",
    birthday: customerDog.birthday || customerDog.dateOfBirth || boardingDog.birthday || boardingDog.dateOfBirth || "",
    weight: customerDog.weight || boardingDog.weight || "",
    notes: customerDog.notes || "",
    feedingInstructions: customerDog.foodInstructions || boardingDog.foodInstructions || "",
    medicationInstructions: customerDog.medicationInstructions || boardingDog.medicationInstructions || "",
    emergencyName: customerDog.emergencyName || boardingDog.emergencyName || "",
    emergencyPhone: customerDog.emergencyPhone || boardingDog.emergencyPhone || "",
    vetInfo: customerDog.vetInfo || boardingDog.vetInfo || "",
    temperamentNotes: boardingDog.temperamentNotes || boardingDog.handlingNotes || "",
    medicalNotes: customerDog.medicalNotes || boardingDog.medicalNotes || customerDog.specialCare || boardingDog.specialCare || "",
    specialInstructions: customerDog.specialInstructions || boardingDog.specialInstructions || customerDog.specialCare || boardingDog.specialCare || "",
    vaccinationRecords: mergedLegacyVaccinationRecords(allSources),
    vaccinationFiles: customerDog.vaccinationFiles || boardingDog.vaccinationFiles || "",
    dhppDate: customerDog.dhppDate || boardingDog.dhppDate || "",
    rabiesDate: customerDog.rabiesDate || boardingDog.rabiesDate || "",
    nextDhppDate: customerDog.nextDhppDate || boardingDog.nextDhppDate || "",
    nextRabiesDate: customerDog.nextRabiesDate || boardingDog.nextRabiesDate || "",
    rabiesDuration: customerDog.rabiesDuration || boardingDog.rabiesDuration || "",
    dhppDuration: customerDog.dhppDuration || boardingDog.dhppDuration || "",
    rabiesGoodThreeYears: customerDog.rabiesGoodThreeYears || boardingDog.rabiesGoodThreeYears || "",
    dhppGoodThreeYears: customerDog.dhppGoodThreeYears || boardingDog.dhppGoodThreeYears || "",
    bordetellaDate: customerDog.bordetellaDate || boardingDog.bordetellaDate || "",
    nextBordetellaDate: customerDog.nextBordetellaDate || boardingDog.nextBordetellaDate || "",
    heartwormDate: customerDog.heartwormDate || boardingDog.heartwormDate || "",
    profilePhotoUrl: customerDog.profilePhotoUrl || profilePhotoDirectSource(boardingDog) || "",
    profilePhotoPath: profilePhotoStoragePath(customerDog) || profilePhotoStoragePath(boardingDog) || "",
    profileStatus: customerDog.id || ownerAccount.id ? "claimed" : "unclaimed",
    source: customerDog.id ? (boardingDog.id ? "legacy_customer_and_boarding" : "legacy_customerDog") : "legacy_boardingDog",
    legacyCustomerDogIds: customerDogs.map((dog) => dog.id).filter(Boolean),
    legacyBoardingDogIds: boardingDogs.map((dog) => dog.id).filter(Boolean),
    migrationVersion: "legacy-dog-model-v1",
    migrationNeedsReview: Boolean(sources.needsReview),
    migrationMatchTypes: [...(sources.matchTypes || new Set())],
    removed: false,
  };
}

// Extracted to js/boarding.js: reservationStatusFromLegacy


function legacyReservationSourcesForBoardingDog(record = {}) {
  const stays = record.stays || [];
  if (stays.length) return stays.map((stay, index) => ({ stay, index, synthetic: false }));
  const needsSynthetic = record.customerRequest || (record.requestedServices || []).length || record.dropoffTime || record.pickupTime || record.estimatedTotal;
  return needsSynthetic ? [{ stay: {}, index: 0, synthetic: true }] : [];
}

function legacyReservationId(record = {}, stay = {}, index = 0) {
  return stableLegacyId("boardingReservation", record.id, stay.id || stay.dropoffTime || "root", stay.pickupTime || index);
}

function canonicalReservationPayload(record = {}, dogId = "", stay = {}, index = 0) {
  const reservationId = legacyReservationId(record, stay, index);
  const ownerEmail = normalizeEmail(record.ownerEmail || record.customerEmail || record.linkedOwnerEmail || record.requestedByEmail);
  const ownerAccount = ownerEmail ? savedUserFor({ email: ownerEmail }) || {} : {};
  return {
    type: "boardingReservation",
    id: reservationId,
    submittedAt: stay.createdAt || record.submittedAt || new Date().toISOString(),
    dogId,
    customerUserId: ownerAccount.id || "",
    customerEmail: ownerEmail,
    status: reservationStatusFromLegacy(record, stay),
    dropoffTime: stay.dropoffTime || record.dropoffTime || "",
    pickupTime: stay.pickupTime || record.pickupTime || "",
    estimatedTotal: Number(stay.estimatedTotal || record.estimatedTotal || 0),
    billingDays: Number(stay.billingDays || record.billingDays || 0),
    stayType: stay.stayType || record.stayType || "Boarding",
    createdBy: record.requestedByEmail || record.createdByEmail || record.ownerEmail || "",
    createdByName: record.requestedByName || record.createdByName || record.ownerName || "",
    notes: stay.stayNotes || record.stayNotes || "",
    legacyBoardingDogId: record.id || "",
    legacyStayId: stay.id || "",
    migrationVersion: "legacy-dog-model-v1",
    removed: false,
  };
}

// Extracted to js/settings.js: structuredReservationServicePayloads


// Extracted to js/customer.js: vaccinationPayloadsForDog


function internalNotePayloadsForLegacyBoardingDog(record = {}, dogId = "") {
  const noteFields = [
    ["boardingHistory", "boarding_history"],
    ["dailyActivity", "daily_activity"],
    ["pickupReadyNote", "pickup_ready"],
    ["checkoutNote", "checkout"],
  ];
  return noteFields
    .filter(([field]) => record[field])
    .map(([field, noteType]) => ({
      type: "dogInternalNote",
      id: stableLegacyId("dogInternalNote", dogId, record.id, field),
      submittedAt: record.submittedAt || new Date().toISOString(),
      dogId,
      createdByStaffId: record.updatedByEmail || record.createdByEmail || "",
      noteType,
      note: record[field],
      visibleToCustomer: false,
      legacyBoardingDogId: record.id || "",
      removed: false,
    }));
}

// Extracted to js/customer.js: customerUpdatePayloadsForLegacyBoardingDog


function userDogAccessPayload(user = {}, dogId = "", role = "owner", source = "legacy") {
  if (!user?.id || !dogId) return null;
  return {
    type: "userDogAccess",
    id: stableLegacyId("userDogAccess", user.id, dogId, role),
    submittedAt: user.submittedAt || new Date().toISOString(),
    userId: user.id,
    userEmail: normalizeEmail(user.email),
    dogId,
    role,
    source,
    removed: false,
  };
}

function dogClaimRequestPayload(dog = {}) {
  const contactKey = dog.ownerEmail || dog.ownerPhone;
  if (!dog?.id || !contactKey || dog.profileStatus !== "unclaimed") return null;
  return {
    type: "dogClaimRequest",
    id: stableLegacyId("dogClaimRequest", dog.id, contactKey),
    submittedAt: dog.submittedAt || new Date().toISOString(),
    dogId: dog.id,
    customerEmail: normalizeEmail(dog.ownerEmail),
    customerPhone: dog.ownerPhone || "",
    status: "pending",
    createdByStaffId: "",
    legacyCustomerDogIds: dog.legacyCustomerDogIds || [],
    legacyBoardingDogIds: dog.legacyBoardingDogIds || [],
    removed: false,
  };
}

function buildLegacyDogModelMigration() {
  const customerDogs = readRecords("customerDog").filter((dog) => !dog.removed);
  const boardingDogs = readRecords("boardingDog").filter((dog) => !dog.removed);
  const settings = settingsUsers().filter((user) => !user.removed);
  const sourcesByDog = new Map();
  const customerDogToDogId = new Map();
  const boardingDogToDogId = new Map();
  const boardingDogMatch = new Map();
  const ensureSource = (dogId) => {
    if (!sourcesByDog.has(dogId)) sourcesByDog.set(dogId, { customerDogs: [], boardingDogs: [], matchTypes: new Set(), needsReview: false });
    return sourcesByDog.get(dogId);
  };

  customerDogs.forEach((customerDog) => {
    const dogId = canonicalDogIdForLegacyCustomerDog(customerDog);
    customerDogToDogId.set(customerDog.id, dogId);
    ensureSource(dogId).customerDogs.push(customerDog);
  });

  boardingDogs.forEach((boardingDog) => {
    const match = legacyCustomerDogForBoardingDog(boardingDog, customerDogs);
    const dogId = match?.dog?.id ? customerDogToDogId.get(match.dog.id) || canonicalDogIdForLegacyCustomerDog(match.dog) : canonicalDogIdForLegacyBoardingDog(boardingDog);
    boardingDogToDogId.set(boardingDog.id, dogId);
    if (match?.dog?.id) {
      customerDogToDogId.set(match.dog.id, dogId);
      boardingDogMatch.set(boardingDog.id, match);
    }
    const source = ensureSource(dogId);
    if (match?.dog?.id && !source.customerDogs.some((dog) => dog.id === match.dog.id)) source.customerDogs.push(match.dog);
    source.boardingDogs.push(boardingDog);
    if (match?.matchType) source.matchTypes.add(match.matchType);
    source.needsReview = source.needsReview || Boolean(match?.needsReview);
  });

  const records = [];
  const reservationsByBoardingDog = new Map();
  sourcesByDog.forEach((sources, dogId) => {
    const dog = canonicalDogPayloadFromLegacy(dogId, sources);
    records.push(["dog", dog]);
    records.push(...vaccinationPayloadsForDog(dog).map((record) => ["dogVaccination", record]));
    sources.customerDogs.forEach((customerDog) => {
      records.push(["legacyDogLink", {
        type: "legacyDogLink",
        id: stableLegacyId("legacyDogLink", dogId, "customer", customerDog.id),
        submittedAt: customerDog.submittedAt || dog.submittedAt,
        dogId,
        oldCustomerDogId: customerDog.id,
        oldBoardingDogId: "",
        matchType: "customerDogSource",
        needsReview: false,
        migrationVersion: "legacy-dog-model-v1",
        removed: false,
      }]);
    });
    sources.boardingDogs.forEach((boardingDog) => {
      const match = boardingDogMatch.get(boardingDog.id);
      records.push(["legacyDogLink", {
        type: "legacyDogLink",
        id: stableLegacyId("legacyDogLink", dogId, "boarding", boardingDog.id, match?.dog?.id || "none"),
        submittedAt: boardingDog.submittedAt || dog.submittedAt,
        dogId,
        oldCustomerDogId: match?.dog?.id || boardingDog.linkedCustomerDogId || "",
        oldBoardingDogId: boardingDog.id,
        matchType: match?.matchType || "boardingDogSource",
        needsReview: Boolean(match?.needsReview),
        migrationVersion: "legacy-dog-model-v1",
        removed: false,
      }]);
      records.push(...internalNotePayloadsForLegacyBoardingDog(boardingDog, dogId).map((record) => ["dogInternalNote", record]));
    });
  });

  boardingDogs.forEach((boardingDog) => {
    const dogId = boardingDogToDogId.get(boardingDog.id);
    if (!dogId) return;
    const reservationSources = legacyReservationSourcesForBoardingDog(boardingDog);
    const reservationIdsByStayId = new Map();
    reservationSources.forEach(({ stay, index }, sourceIndex) => {
      const reservation = canonicalReservationPayload(boardingDog, dogId, stay, index);
      reservation.legacyStayRequests = stay.requests || [];
      records.push(["boardingReservation", reservation]);
      if (stay.id) reservationIdsByStayId.set(stay.id, reservation.id);
      if (sourceIndex === 0) reservationIdsByStayId.set("__first__", reservation.id);
      records.push(...structuredReservationServicePayloads(boardingDog, reservation, sourceIndex === 0).map((record) => ["reservationService", record]));
    });
    reservationsByBoardingDog.set(boardingDog.id, reservationIdsByStayId);
    records.push(...customerUpdatePayloadsForLegacyBoardingDog(boardingDog, dogId, reservationIdsByStayId).map((record) => ["reservationCustomerUpdate", record]));
  });

  settings.forEach((user) => {
    (user.linkedCustomerDogIds || []).forEach((legacyId) => {
      const dogId = customerDogToDogId.get(legacyId);
      const access = userDogAccessPayload(user, dogId, "owner", "legacy_settingsUser_customerDog");
      if (access) records.push(["userDogAccess", access]);
    });
    (user.linkedBoardingDogIds || []).forEach((legacyId) => {
      const dogId = boardingDogToDogId.get(legacyId);
      const access = userDogAccessPayload(user, dogId, "owner", "legacy_settingsUser_boardingDog");
      if (access) records.push(["userDogAccess", access]);
    });
  });

  [...sourcesByDog.entries()].forEach(([dogId, sources]) => {
    const dog = canonicalDogPayloadFromLegacy(dogId, sources);
    const ownerUser = dog.ownerEmail ? savedUserFor({ email: dog.ownerEmail }) || null : null;
    const secondaryUser = dog.secondaryOwnerEmail ? savedUserFor({ email: dog.secondaryOwnerEmail }) || null : null;
    const ownerAccess = userDogAccessPayload(ownerUser, dogId, "owner", "legacy_owner_email");
    const secondaryAccess = userDogAccessPayload(secondaryUser, dogId, "co_owner", "legacy_secondary_owner_email");
    if (ownerAccess) records.push(["userDogAccess", ownerAccess]);
    if (secondaryAccess) records.push(["userDogAccess", secondaryAccess]);
    if (!ownerAccess) {
      const claimRequest = dogClaimRequestPayload(dog);
      if (claimRequest) records.push(["dogClaimRequest", claimRequest]);
    }
  });

  return { records, customerDogToDogId, boardingDogToDogId, reservationsByBoardingDog };
}

async function syncLegacyDogModelRecords() {
  if (localTestMode || !supabaseClient || !isStaffRole()) return null;
  const migration = buildLegacyDogModelMigration();
  let savedCount = 0;
  for (const [type, payload] of migration.records) {
    const saved = await upsertDerivedRecord(type, payload);
    if (saved) savedCount += 1;
  }
  if (savedCount) modeLabel.textContent = "Dog links preserved";
  return { ...migration, savedCount };
}

function ownerAccountForBoarding(record = {}) {
  const ownerEmail = String(record.ownerEmail || "").trim().toLowerCase();
  return ownerEmail ? savedUserFor({ email: ownerEmail }) || null : null;
}

// Extracted to js/boarding.js: boardingOwnerLinkButtonHtml


// Extracted to js/boarding.js: renderBoardingOwnerAccountPanel


// Extracted to js/timesheet.js: boardingScheduleText


// Extracted to js/boarding.js: boardingQuickSortTime


// Extracted to js/boarding.js: boardingQuickActionButtons


// Extracted to js/boarding.js: boardingTableCellHtml


// Extracted to js/boarding.js: boardingStayServiceSummary


// Extracted to js/boarding.js: boardingPickupReviewHtml


function openReadyForPickupReview(record = {}, options = {}) {
  showDetailDialog("Ready For Pickup Review", boardingPickupReviewHtml(record, options));
}

// Extracted to js/boarding.js: boardingInvoiceTotal


// Extracted to js/boarding.js: boardingCheckoutInvoiceHtml


function openCheckoutInvoicePopup(record = {}, options = {}) {
  showDetailDialog("Final Invoice", boardingCheckoutInvoiceHtml(record, options));
}

function paymentMethodHtml(record = {}, options = {}) {
  return \`<form id="paymentMethodForm" class="tracker-form" data-id="\${escapeHtml(record.id || "")}" data-stay-id="\${escapeHtml(options.stayId || "")}" data-request-code="\${escapeHtml(options.requestCode || "")}">
    <input type="hidden" name="checkoutNote" value="\${escapeHtml(options.checkoutNote || '')}">
    <label>Payment method<select name="paymentMethod" required><option value="">Select method</option><option>Cash</option><option>Venmo</option><option>PayPal</option><option>Zelle</option><option>Credit Card</option></select></label>
    <p class="payment-checkout-explanation">Confirm payment has been received. This records the payment method and checks the dog out.</p>
    <div class="button-row"><button type="submit">Pay &amp; Check-out</button><button type="button" class="secondary-button" data-action="close-dialog">Cancel</button></div>
  </form>\`;
}

function openPaymentMethodPopup(record = {}, options = {}) {
  if (typeof openBoardingPaymentPopup === "function") return openBoardingPaymentPopup(record, options);
  showDetailDialog("Payment Method", paymentMethodHtml(record, options));
}

// Extracted to js/boarding.js: boardingDogPhotoSource


async function syncLinkedCustomerDogPhotoFromBoarding(record = {}) {
  const photoUrl = profilePhotoDirectSource(record) || "";
  const photoPath = profilePhotoStoragePath(record) || "";
  const photoData = record.profilePhotoData || "";
  if (!record?.id || (!photoUrl && !photoPath && !photoData)) return null;
  const linked = linkedCustomerDogForBoarding(record);
  if (!linked?.id || linked.isSharedBoardingDog) return null;
  if ((linked.profilePhotoUrl || "") === photoUrl && (linked.profilePhotoPath || "") === photoPath && (linked.profilePhotoData || "") === photoData && (linked.profilePhotoSourceRecordId || "") === record.id && (linked.profilePhotoSourceRecordType || "") === "boardingDog") return linked;
  const updated = upsertRecord("customerDog", {
    ...linked,
    profilePhotoUrl: photoUrl || linked.profilePhotoUrl || "",
    profilePhotoPath: photoPath || linked.profilePhotoPath || "",
    profilePhotoData: photoData || linked.profilePhotoData || "",
    profilePhotoSourceRecordId: record.id,
    profilePhotoSourceRecordType: "boardingDog",
    linkedBoardingDogId: record.id,
    updatedAt: new Date().toISOString(),
  });
  await sendPayload(updated);
  return updated;
}

// Extracted to js/boarding.js: boardingDogMobilePhotoHtml


// Extracted to js/boarding.js: boardingQuickCardHtml


var stayRequestServiceOptions = [
  { value: "Full Bath requested", fallbackServiceName: "Full Bath", matchTerms: ["full premium bath", "full bath", "bath"] },
  { value: "Nail trim requested", fallbackServiceName: "Nail trim", matchTerms: ["nail trim", "nail"] },
  { value: "Paw trim requested", fallbackServiceName: "Paw trim", matchTerms: ["paw trim", "paw"] },
  { value: "Training requested", fallbackServiceName: "Training", matchTerms: ["training"] },
  { value: "Exercise requested", fallbackServiceName: "Exercise", matchTerms: ["treadmill exercise", "exercise", "treadmill"] },
];

// Extracted to js/boarding.js: serviceForStayRequestOption


// Extracted to js/boarding.js: stayRequestOptionSnapshot


// Extracted to js/boarding.js: stayRequestMatchesOption


// Extracted to js/boarding.js: stayRequestCheckboxesHtml


function selectedStayRequestsFromForm(formEl) {
  return [...formEl.querySelectorAll('input[name="stayRequests"]:checked')].map((input) => {
    const quantityInput = input.closest(".service-option")?.querySelector(".service-quantity");
    const rawQuantity = Number(quantityInput?.value || 1);
    const quantity = Number.isFinite(rawQuantity) ? Math.max(1, Math.floor(rawQuantity)) : 1;
    const serviceName = input.dataset.serviceName || boardingServiceTaskDisplayName(input.value);
    return {
      id: input.dataset.serviceId || "",
      serviceId: input.dataset.serviceId || "",
      serviceName,
      label: \`\${serviceName}\${quantity > 1 ? \` x\${quantity}\` : ""} requested\`,
      quantity,
      unitPrice: Number(input.dataset.unitPrice || 0),
      unit: input.dataset.unit || "",
      source: "staff-admin",
    };
  });
}

// Extracted to js/boarding.js: boardingStayEstimatedTotal


// Extracted to js/boarding.js: boardingStayBillingAdjustmentFieldsHtml


// Extracted to js/boarding.js: boardingStayLocationFieldsHtml


// Extracted to js/boarding.js: updateBoardingStayLocationOptions


// Extracted to js/boarding.js: boardingStayFormHtml


// Extracted to js/timesheet.js: boardingSchedulePopupHtml


// Extracted to js/timesheet.js: openBoardingSchedulePopup


function ownerUpdateStayForRecord(record = {}, reference = {}) {
  const referencedStay = boardingStayByReference(record, reference);
  if (ownerUpdateStayIsAvailable(record, referencedStay)) return referencedStay;
  if (referencedStay?.id) return {};
  const activeStay = activeBoardingStay(record);
  if (ownerUpdateStayIsAvailable(record, activeStay)) return activeStay;
  const currentStay = currentOrNextStay(record);
  if (ownerUpdateStayIsAvailable(record, currentStay)) return currentStay;
  return ownerUpdateStaysForRecord(record)[0] || {};
}

function ownerUpdateStayIsAvailable(record = {}, stay = {}) {
  if (!stay?.id) return false;
  if (typeof isServiceRequestStay === "function" && isServiceRequestStay(record, stay)) return false;
  return activeBoardingStayStatuses.includes(boardingStayDisplayStatus(record, stay));
}

function ownerUpdateStaysForRecord(record = {}) {
  return arrayValue(record.stays)
    .filter((stay) => ownerUpdateStayIsAvailable(record, stay))
    .sort((a, b) => new Date(a.pickupTime || a.dropoffTime || 0) - new Date(b.pickupTime || b.dropoffTime || 0));
}

function customerUpdateForStay(record = {}, stay = {}) {
  if (!stay?.id) return null;
  const requestCode = boardingStayRequestCode(record, stay);
  const updates = [record.latestCustomerUpdate, ...arrayValue(record.customerUpdates)].filter(Boolean);
  return updates.find((update) => {
    if (update.stayId && update.stayId === stay.id) return true;
    if (requestCode && update.requestCode === requestCode) return true;
    if (stay.dropoffTime && stay.pickupTime && update.stayDropoffTime === stay.dropoffTime && update.stayPickupTime === stay.pickupTime) return true;
    return false;
  }) || null;
}

// The photo window is separate from posting eligibility. A genuine successor
// replaces the completed stay's display window without deleting its media.
function customerUpdateStayCandidates(record = {}) {
  return arrayValue(record.stays).filter((stay) => stay?.id
    && !isServiceRequestStay(record, stay)
    && !["", "cancelled", "canceled", "declined", "rejected", "removed"].includes(
      String(stay.status || boardingStayDisplayStatus(record, stay) || "").trim().toLowerCase())
    && !stay.cancelledAt && !stay.declinedAt && !stay.removed);
}

function customerUpdateVisibleStays(records = []) {
  const candidates = records.flatMap((record) => customerUpdateStayCandidates(record)
    .map((stay) => ({ record, stay })));
  const time = (value) => Number.isFinite(Date.parse(value || "")) ? Date.parse(value) : 0;
  candidates.sort((a, b) => {
    const dropoff = ({record, stay}) => time(stay.actualDropoffAt || stay.actualCheckInAt || stay.dropoffTime || stay.scheduledDropoffTime || stay.createdAt || record.submittedAt);
    return Number(ownerUpdateStayIsAvailable(b.record, b.stay)) - Number(ownerUpdateStayIsAvailable(a.record, a.stay))
      || dropoff(b) - dropoff(a) || time(b.stay.createdAt) - time(a.stay.createdAt)
      || String(b.stay.id).localeCompare(String(a.stay.id));
  });
  const selected = candidates[0];
  if (!selected) return [];
  if (ownerUpdateStayIsAvailable(selected.record, selected.stay)) return [selected];
  if (!["checked out", "completed"].includes(
    String(boardingStayDisplayStatus(selected.record, selected.stay) || selected.stay.status).trim().toLowerCase())
    && String(selected.stay.status).trim().toLowerCase() !== "completed") return [];
  return [selected];
}

function customerUpdateMatchesVisibleStay(record = {}, stay = {}, update = {}) {
  const code = boardingStayExplicitRequestCode(stay);
  const codeProvided = Boolean(update.requestCode && code);
  const ids = [stay.id, ...arrayValue(stay.sourceStayIds), ...arrayValue(stay.duplicateStayIds)];
  if (update.stayId) return ids.includes(update.stayId) && (!codeProvided || update.requestCode === code);
  if (codeProvided) return update.requestCode === code;
  return Boolean(stay.dropoffTime && stay.pickupTime && update.stayDropoffTime === stay.dropoffTime
    && update.stayPickupTime === stay.pickupTime);
}

function customerUpdateBelongsToCurrentStay(record = {}, update = {}) {
  return customerUpdateVisibleStays([record]).some(({ record: source, stay }) =>
    customerUpdateMatchesVisibleStay(source, stay, update));
}


function ownerUpdateReasonItems(record = {}, stay = {}) {
  const reasons = [];
  const flags = arrayValue(record.flags);
  if (flags.includes("Required update from owner")) {
    reasons.push("Owner update flag is active on this boarding dog.");
  }
  if (stay?.id) {
    const status = boardingStayDisplayStatus(record, stay);
    const requestCode = boardingStayRequestCode(record, stay);
    const latestUpdate = customerUpdateForStay(record, stay);
    if (!latestUpdate && activeBoardingStayStatuses.includes(status)) {
      reasons.push(\`No stay update has been sent for Stay ID: \${requestCode || stay.id}.\`);
    } else if (latestUpdate?.createdAt) {
      reasons.push(\`Last stay update was sent \${formatDateTime(latestUpdate.createdAt)}.\`);
    }
    const pickup = new Date(stay.pickupTime || 0);
    if (!Number.isNaN(pickup.getTime()) && activeBoardingStayStatuses.includes(status) && !stayHasActualPickupEvidence(stay)) {
      const hoursRemaining = Math.ceil((pickup - new Date()) / 3600000);
      if (hoursRemaining <= 0) reasons.push("Pickup time has passed; review the stay before checkout.");
      else if (hoursRemaining <= BOARDING_SERVICE_DUE_WINDOW_HOURS) reasons.push(\`Pickup is in \${hoursRemaining} hour\${hoursRemaining === 1 ? "" : "s"}.\`);
    }
    const openServices = boardingStayServiceStats(record, stay).incompleteTasks;
    if (openServices.length) {
      reasons.push(\`Open stay service\${openServices.length === 1 ? "" : "s"}: \${openServices.map((task) => task.label || task.serviceName || "Service").join(", ")}.\`);
    }
  }
  if (!reasons.length) reasons.push("Review the current stay and owner update history.");
  return reasons;
}

function ownerUpdateReasonHtml(record = {}, stay = {}) {
  const items = ownerUpdateReasonItems(record, stay);
  return \`<ul class="compact-reason-list">\${items.map((item) => \`<li>\${escapeHtml(item)}</li>\`).join("")}</ul>\`;
}

// Extracted to js/notifications.js: openOwnerUpdateAlert


// Extracted to js/boarding.js: openBoardingStayPopup


// Extracted to js/boarding.js: boardingFoodInstructions


// Extracted to js/boarding.js: boardingCheckInServices


// Extracted to js/settings.js: activeCheckInServices


// Extracted to js/settings.js: checkInServiceSnapshot


function captureBoardingCheckInState(formEl = $("#boardingCheckInForm")) {
  if (!formEl || !pendingBoardingCheckIn) return pendingBoardingCheckIn || {};
  pendingBoardingCheckIn.formValues = {
    belongings: formEl.elements.belongings?.value || "",
    foodInstructions: formEl.elements.foodInstructions?.value || "",
    scheduledDropoffTime: formEl.elements.scheduledDropoffTime?.value || "",
    scheduledPickupTime: formEl.elements.scheduledPickupTime?.value || "",
    billingStartPolicy: formEl.elements.billingStartPolicy?.value || "scheduled",
  };
  return pendingBoardingCheckIn;
}

// Extracted to js/boarding.js: boardingCheckInPhotoHtml


// Extracted to js/boarding.js: boardingCheckInHtml


// Extracted to js/boarding.js: openBoardingCheckInPopup


// Extracted to js/boarding.js: boardingCheckInServicePickerHtml


// Extracted to js/boarding.js: openBoardingCheckInServicePicker


// Extracted to js/settings.js: submitBoardingCheckInServiceForm


function previewBoardingCheckInPhoto(input) {
  const file = input.files?.[0];
  if (!file || !isSupportedDogPhoto(file)) {
    if (file) showToast("Use a JPG, PNG, or WebP dog photo.");
    input.value = "";
    return;
  }
  const preview = $("#boardingCheckInPhotoPreview");
  const initials = $("#boardingCheckInPhotoInitials");
  if (!preview) return;
  preview.src = URL.createObjectURL(file);
  preview.hidden = false;
  if (initials) initials.hidden = true;
}

async function submitBoardingCheckIn(formEl) {
  if (!validateForm(formEl)) return;
  const record = boardingDogRecordForDisplay(formEl.dataset.id);
  if (!record) return;
  const targetStay = boardingStatusTargetStay(record, "Checked In", {
    stayId: formEl.dataset.stayId || "",
    requestCode: formEl.dataset.requestCode || "",
  });
  if (!targetStay) {
    showToast("Add a boarding stay before checking this dog in.");
    return;
  }
  const serviceOnly = isServiceRequestStay(record, targetStay);
  const data = formPayload(formEl);
  const timestamp = new Date().toISOString();
  const addedServices = serviceOnly ? [] : pendingBoardingCheckIn?.addedServices || [];
  const checkInPhoto = $("#boardingCheckInPhotoInput")?.files?.[0] || null;
  let profilePhotoUrl = record.profilePhotoUrl || "";
  let profilePhotoPath = record.profilePhotoPath || "";
  let profilePhotoData = record.profilePhotoData || "";
  if (checkInPhoto) {
    try {
      const { url, error, storagePath, mediaMeta } = await uploadDogPhotoToSupabase(checkInPhoto, record.id);
      if (error || (!url && !storagePath)) throw new Error(error || "The profile photo could not be uploaded.");
      profilePhotoUrl = url || "";
      profilePhotoPath = storagePath || "";
      profilePhotoData = "";
      record.profilePhotoMeta = mediaMeta || record.profilePhotoMeta || {};
      await addAuditLog("Uploaded boarding dog profile photo", "boardingDog", record, record.dogName || "");
    } catch (error) {
      showToast(\`Photo upload failed: \${error.message}\`);
      return;
    }
  }
  const foodInstructions = data.foodInstructions || boardingFoodInstructions(record);
  const scheduledDropoffTime = data.scheduledDropoffTime || targetStay.scheduledDropoffTime || targetStay.requestedDropoffTime || targetStay.dropoffTime || "";
  const scheduledPickupTime = data.scheduledPickupTime || targetStay.scheduledPickupTime || targetStay.requestedPickupTime || targetStay.pickupTime || "";
  const billingStartPolicy = data.billingStartPolicy === "actual" ? "actual" : "scheduled";
  const checkInDetails = {
    belongings: data.belongings,
    foodInstructions,
    scheduledDropoffTime,
    scheduledPickupTime,
    actualCheckInAt: timestamp,
    actualDropoffAt: timestamp,
    billingStartPolicy,
    billingStartTime: billingStartPolicy === "actual" ? timestamp : scheduledDropoffTime,
    requestedServices: targetStay.requests || [],
    addedServices,
    addedServiceLabels: addedServices.map((service) => \`\${service.serviceName}\${Number(service.quantity || 1) > 1 ? \` x\${service.quantity}\` : ""} requested\`),
    verifiedAt: timestamp,
    verifiedBy: currentUser?.name || helperName?.value || "",
    verifiedByEmail: currentUser?.email || helperEmail?.value || "",
  };
  const prepared = {
    ...record,
    foodInstructions,
    profilePhotoUrl,
    profilePhotoPath,
    profilePhotoData,
    profilePhotoMeta: record.profilePhotoMeta || {},
    updatedAt: timestamp,
  };
  const updated = await saveBoardingStatusTransition(prepared, formEl.dataset.nextStatus || "Checked In", {
    allowEarly: formEl.dataset.allowEarly === "true",
    early: formEl.dataset.early === "true",
    stayId: formEl.dataset.stayId || "",
    requestCode: formEl.dataset.requestCode || "",
    checkInSubmitted: true,
    checkInDetails,
    requirementsOverride: pendingBoardingCheckIn?.options?.requirementsOverride || null,
  });
  if (!updated) return;
  queueBoardingLifecycleFollowUp("Boarding check-in audit log", () => addAuditLog("Checked in boarding dog", "boardingDog", updated, (updated.dogName || "Dog") + " belongings: " + (data.belongings || "none")));
  if (addedServices.length) {
    queueBoardingLifecycleFollowUp("Boarding check-in service audit log", () => addAuditLog("Added check-in service", "boardingDog", updated, addedServices.map((service) => service.serviceName + " x" + service.quantity).join(", ")));
  }
  pendingBoardingCheckIn = null;
  if (!serviceOnly && data.assignKennelAfterCheckIn === "Yes") {
    openKennelAssignmentPopup(updated, "In Kennel");
    return;
  }
  showDetailDialog("Check-In Complete", \`<p>\${escapeHtml(updated.dogName || "Boarding dog")} has been checked in.</p>\${serviceOnly ? "" : \`<p>Belongings: \${escapeHtml(data.belongings || "None listed")}</p>\`}\`);
}

// Extracted to js/boarding.js: saveBoardingStayFromForm


// Extracted to js/boarding.js: renderBoardingQuickCards


async function linkBoardingDogOwnerAccount(record = {}) {
  if (!record?.id) return;
  const ownerEmail = String(record.ownerEmail || "").trim().toLowerCase();
  if (!ownerEmail) {
    showToast("Add an owner email before creating a customer login link.");
    return;
  }
  const timestamp = new Date().toISOString();
  const existingCustomerDog = linkedCustomerDogForBoarding(record) || {};
  const customerDog = upsertRecord("customerDog", {
    ...existingCustomerDog,
    type: "customerDog",
    id: existingCustomerDog.id || uid("customerDog"),
    submittedAt: existingCustomerDog.submittedAt || timestamp,
    dogName: record.dogName || existingCustomerDog.dogName || "Boarding dog",
    breedDescription: record.breedDescription || existingCustomerDog.breedDescription || "",
    ...dogShowRegistrationPatch(record, existingCustomerDog),
    akcRegistrationNumber: record.akcRegistrationNumber || existingCustomerDog.akcRegistrationNumber || "",
    microchipNumber: record.microchipNumber || existingCustomerDog.microchipNumber || "",
    sireName: record.sireName || existingCustomerDog.sireName || "",
    damName: record.damName || existingCustomerDog.damName || "",
    sex: record.sex || existingCustomerDog.sex || "Unknown",
    spayNeuterStatus: record.spayNeuterStatus || existingCustomerDog.spayNeuterStatus || "Unknown",
    ownerName: record.ownerName || existingCustomerDog.ownerName || "",
    ownerPhone: record.ownerPhone || existingCustomerDog.ownerPhone || "",
    ownerEmail,
    customerEmail: ownerEmail,
    emergencyName: record.emergencyName || existingCustomerDog.emergencyName || "",
    emergencyPhone: record.emergencyPhone || existingCustomerDog.emergencyPhone || "",
    vetInfo: record.vetInfo || existingCustomerDog.vetInfo || "",
    rabiesDate: record.rabiesDate || existingCustomerDog.rabiesDate || "",
    dhppDate: record.dhppDate || existingCustomerDog.dhppDate || "",
    nextRabiesDate: record.nextRabiesDate || existingCustomerDog.nextRabiesDate || "",
    nextDhppDate: record.nextDhppDate || existingCustomerDog.nextDhppDate || "",
    rabiesGoodThreeYears: record.rabiesGoodThreeYears || existingCustomerDog.rabiesGoodThreeYears || (vaccineDurationIsThreeYears(record, "rabies") || vaccineDurationIsThreeYears(existingCustomerDog, "rabies") ? "Yes" : ""),
    dhppGoodThreeYears: record.dhppGoodThreeYears || existingCustomerDog.dhppGoodThreeYears || (vaccineDurationIsThreeYears(record, "dhpp") || vaccineDurationIsThreeYears(existingCustomerDog, "dhpp") ? "Yes" : ""),
    rabiesDuration: record.rabiesDuration || existingCustomerDog.rabiesDuration || (vaccineDurationIsThreeYears(record, "rabies") || vaccineDurationIsThreeYears(existingCustomerDog, "rabies") ? "3 years" : ""),
    dhppDuration: record.dhppDuration || existingCustomerDog.dhppDuration || (vaccineDurationIsThreeYears(record, "dhpp") || vaccineDurationIsThreeYears(existingCustomerDog, "dhpp") ? "3 years" : ""),
    bordetellaDate: record.bordetellaDate || existingCustomerDog.bordetellaDate || "",
    nextBordetellaDate: record.nextBordetellaDate || existingCustomerDog.nextBordetellaDate || "",
    heartwormDate: record.heartwormDate || existingCustomerDog.heartwormDate || "",
    specialCare: record.specialCare || existingCustomerDog.specialCare || "",
    profilePhotoUrl: record.profilePhotoUrl || existingCustomerDog.profilePhotoUrl || "",
    profilePhotoPath: profilePhotoStoragePath(record) || profilePhotoStoragePath(existingCustomerDog) || "",
    profilePhotoData: existingCustomerDog.profilePhotoData || record.profilePhotoData || "",
    profilePhotoMeta: record.profilePhotoMeta || existingCustomerDog.profilePhotoMeta || {},
    profilePhotoSourceRecordId: record.profilePhotoSourceRecordId || record.profilePhotoRecordId || record.sourceRecordId || record.id || existingCustomerDog.profilePhotoSourceRecordId || "",
    profilePhotoSourceRecordType: record.profilePhotoSourceRecordType || record.profilePhotoRecordType || record.sourceRecordType || "boardingDog",
    linkedBoardingDogId: record.id,
    sourceBoardingDogId: record.id,
    sourceType: "boardingDog",
    removed: false,
  });
  await sendPayload(customerDog);

  const existingUser = ownerAccountForBoarding(record) || {};
  const linkedCustomerDogIds = [...new Set([...(existingUser.linkedCustomerDogIds || []), customerDog.id].filter(Boolean))];
  const linkedBoardingDogIds = [...new Set([...(existingUser.linkedBoardingDogIds || []), record.id].filter(Boolean))];
  const userRecord = upsertRecord("settingsUser", {
    ...existingUser,
    type: "settingsUser",
    id: existingUser.id || uid("settingsUser"),
    submittedAt: existingUser.submittedAt || timestamp,
    name: existingUser.name || record.ownerName || ownerEmail,
    email: ownerEmail,
    role: "customer",
    authProvider: existingUser.authProvider || "customer-signup",
    linkedCustomerDogIds,
    linkedBoardingDogIds,
    removed: false,
  });
  await sendPayload(userRecord);

  const updated = upsertRecord("boardingDog", {
    ...record,
    linkedCustomerDogId: customerDog.id,
    linkedOwnerEmail: ownerEmail,
    ownerAccountStatus: "linked",
    ownerAccountLinkedAt: timestamp,
  });
  await sendPayload(updated);
  renderBoardingDogs();
  renderBoardingRequests();
  renderCustomerDogs();
  renderCustomerRequests();
  renderSettingsUsers();
  if (boardingDogFormRecordId() === updated.id) {
    openBoardingDog(updated);
  }
  showDetailDialog("Customer Login Prepared", \`<p>\${escapeHtml(record.ownerName || ownerEmail)} can sign up or sign in with \${escapeHtml(ownerEmail)}. Snuggle Stay will link that customer account to \${escapeHtml(customerDog.dogName || record.dogName || "this dog")}.</p><p>This boarding dog can still have stays added by staff or admin even if the owner has not logged in yet.</p>\`);
}

function normalizedDogIdentityName(record = {}) {
  return String(record.dogName || record.callName || record.showName || "").trim().toLowerCase();
}

function normalizedPhoneToken(value = "") {
  return String(value || "").replace(/\\D/g, "");
}

// Extracted to js/boarding.js: boardingDogIdentityTokens


// Extracted to js/boarding.js: boardingDogIdentityKey


function groupedBoardingDogProfiles(records = []) {
  const groups = new Map();
  const tokenToGroup = new Map();
  const ungrouped = [];
  let groupIndex = 0;

  const createGroup = () => {
    const key = \`boarding-profile-\${groupIndex += 1}\`;
    groups.set(key, []);
    return key;
  };

  const mergeGroups = (targetKey, sourceKey) => {
    if (!targetKey || !sourceKey || targetKey === sourceKey || !groups.has(sourceKey)) return targetKey;
    groups.set(targetKey, [...(groups.get(targetKey) || []), ...(groups.get(sourceKey) || [])]);
    groups.delete(sourceKey);
    tokenToGroup.forEach((groupKey, token) => {
      if (groupKey === sourceKey) tokenToGroup.set(token, targetKey);
    });
    return targetKey;
  };

  records.forEach((record) => {
    const item = boardingDogWithCanonicalProfile({ ...record, sourceType: "boardingDog" });
    const tokens = boardingDogIdentityTokens(item);
    if (!tokens.length) {
      ungrouped.push(item);
      return;
    }
    const existingGroups = [...new Set(tokens.map((token) => tokenToGroup.get(token)).filter(Boolean))];
    const groupKey = existingGroups.reduce((targetKey, sourceKey) => mergeGroups(targetKey, sourceKey), existingGroups[0] || createGroup());
    groups.set(groupKey, [...(groups.get(groupKey) || []), item]);
    tokens.forEach((token) => tokenToGroup.set(token, groupKey));
  });

  return { groups: [...groups.values()], ungrouped };
}

// Extracted to js/boarding.js: boardingStatusPriority


// Extracted to js/boarding.js: boardingRecordSortTime


function chooseBoardingProfilePrimary(records = []) {
  return [...records].sort((a, b) => {
    const priorityDiff = boardingStatusPriority(b) - boardingStatusPriority(a);
    if (priorityDiff) return priorityDiff;
    const activeDiff = Number(Boolean(activeBoardingStay(b) || currentOrNextStay(b))) - Number(Boolean(activeBoardingStay(a) || currentOrNextStay(a)));
    if (activeDiff) return activeDiff;
    return boardingRecordSortTime(b) - boardingRecordSortTime(a);
  })[0] || {};
}

function itemSortTime(item = {}) {
  const value = item.updatedAt || item.createdAt || item.savedAt || item.submittedAt || item.dropoffTime || item.created || 0;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function mergeObjectList(records = [], property = "", keyForItem = (item) => item.id || JSON.stringify(item)) {
  const byKey = new Map();
  records.forEach((record) => {
    arrayValue(record[property]).forEach((item) => {
      const key = keyForItem(item);
      if (!key) return;
      const existing = byKey.get(key);
      if (!existing || itemSortTime(item) >= itemSortTime(existing)) byKey.set(key, item);
    });
  });
  return [...byKey.values()];
}

function mergePrimitiveList(records = [], property = "") {
  return [...new Set(records.flatMap((record) => arrayValue(record[property])).filter(Boolean))];
}

function mergeBoardingStayRequestList(requests = []) {
  const byKey = new Map();
  arrayValue(requests).forEach((request) => {
    const key = boardingServiceTaskNameKey(request);
    if (!key) return;
    const existing = byKey.get(key);
    const existingPrice = existing ? boardingStayRequestUnitPrice(existing) : 0;
    const requestPrice = boardingStayRequestUnitPrice(request);
    if (!existing || (!existingPrice && requestPrice) || (typeof existing === "string" && typeof request === "object")) {
      byKey.set(key, request);
    }
  });
  return [...byKey.values()];
}

// Extracted to js/boarding.js: boardingStayRequestsForMergedItems


// Extracted to js/settings.js: mergeBoardingStayServiceTasksForRequests


// Extracted to js/boarding.js: boardingStayMergeKey


// Extracted to js/boarding.js: boardingStayRequestsKey


// Extracted to js/boarding.js: boardingStaySemanticMergeKey


// Extracted to js/boarding.js: boardingStayMergeKeyForRecord


// Extracted to js/settings.js: shortStableHash


// Extracted to js/boarding.js: boardingStaySourceIds


// Extracted to js/boarding.js: boardingStayRequestCode


// Extracted to js/boarding.js: boardingStayWithRequestCode


// Extracted to js/boarding.js: boardingStayById


// Extracted to js/boarding.js: boardingStayByReference


// Extracted to js/boarding.js: boardingStayReferenceFromAction


// Extracted to js/boarding.js: boardingStaySharesExplicitIdentity


// Extracted to js/boarding.js: boardingStayMatchesIdentity


// Extracted to js/boarding.js: boardingStayMergeTime


function mergeBoardingStays(records = [], primary = {}) {
  const byKey = new Map();
  records.forEach((record) => {
    arrayValue(record.stays).forEach((stay) => {
      const key = boardingStayMergeKeyForRecord(record, stay);
      if (!key) return;
      byKey.set(key, [...(byKey.get(key) || []), { record, stay }]);
    });
  });
  return [...byKey.values()].map((items) => {
    const rankedItems = [...items].sort((a, b) => {
      const timeDiff = boardingStayMergeTime(b.record, b.stay) - boardingStayMergeTime(a.record, a.stay);
      if (timeDiff) return timeDiff;
      const statusDiff = boardingStatusPriority({ ...b.record, stays: [b.stay] }) - boardingStatusPriority({ ...a.record, stays: [a.stay] });
      if (statusDiff) return statusDiff;
      return Number(b.record.id === primary.id) - Number(a.record.id === primary.id);
    });
    const [best] = rankedItems;
    const sourceStayIds = [...new Set(items.flatMap(({ stay }) => boardingStaySourceIds(stay)))];
    const sourceRecordIds = [...new Set(items.flatMap(({ record, stay }) => [record.id, ...(stay.sourceRecordIds || [])]).filter(Boolean))];
    const merged = {
      ...best.stay,
      status: boardingStayDisplayStatus(best.record, best.stay),
      sourceStayIds,
      duplicateStayIds: sourceStayIds.filter((id) => id !== best.stay.id),
      sourceRecordIds,
    };
    items.forEach(({ stay }) => {
      Object.entries(stay).forEach(([field, value]) => {
        if (["status", "requests", "serviceTasks", "sourceStayIds", "duplicateStayIds", "sourceRecordIds"].includes(field)) return;
        if (merged[field]) return;
        merged[field] = value;
      });
    });
    const pricingItem = boardingStayPricingItemForMerge(rankedItems);
    if (pricingItem) {
      // Keep requests, invoice lines, adjustments, and totals from one saved revision.
      // Do not reprice against today's catalog or use status timestamps for pricing.
      for (const field of ["dropoffTime", "pickupTime", "scheduledDropoffTime", "scheduledPickupTime",
        "pricingSnapshot", "billingDays", "groupTotal", "requestGroupTotal",
        "invoiceAdjustments", "invoiceEvents", "stayProgram", "stayProgramId", "stayProgramName", "stayProgramRate"]) {
        if (Object.prototype.hasOwnProperty.call(pricingItem.stay, field)) merged[field] = pricingItem.stay[field];
      }
      merged.estimatedTotal = pricingItem.stay.pricingSnapshot.total;
    }
    const requestSource = pricingItem || best;
    merged.requests = boardingStayRequestsForMergedItems(rankedItems, requestSource);
    merged.serviceTasks = mergeBoardingStayServiceTasksForRequests(rankedItems, requestSource, merged.requests);
    merged.requestCode = boardingStayRequestCode(best.record, merged);
    if (merged.status !== "In Kennel") {
      merged.kennelLocationId = "";
      merged.kennelLocationName = "";
      merged.kennelBuilding = "";
      merged.kennelAssignedAt = "";
    }
    return merged;
  }).sort((a, b) => new Date(b.dropoffTime || b.updatedAt || 0) - new Date(a.dropoffTime || a.updatedAt || 0));
}

// Extracted to js/boarding.js: boardingDogWithMergedStays


function mergeBoardingProfileGroup(records = []) {
  if (records.length <= 1) return boardingDogWithMergedStays(records[0] || {});
  const primary = chooseBoardingProfilePrimary(records);
  const merged = {
    ...primary,
    sourceRecordIds: [...new Set(records.map((record) => record.id).filter(Boolean))],
    duplicateProfileIds: [...new Set(records.map((record) => record.id).filter((id) => id && id !== primary.id))],
    stays: mergeBoardingStays(records, primary),
    statusHistory: mergeObjectList(records, "statusHistory", (item) => item.id || \`\${item.date || ""}|\${item.from || ""}|\${item.to || ""}|\${item.by || ""}\`)
      .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)),
    documents: mergeObjectList(records, "documents", (item) => item.id || item.url || item.dataUrl || item.name || JSON.stringify(item)),
    vaccinationRecords: mergeObjectList(records, "vaccinationRecords", (item) => item.id || item.url || item.dataUrl || item.name || JSON.stringify(item)),
    customerUpdates: mergeObjectList(records, "customerUpdates", (item) => item.id || \`\${item.createdAt || item.submittedAt || ""}|\${item.note || ""}\`),
    requestedServices: mergeObjectList(records, "requestedServices", (item) => item.id || \`\${item.serviceName || ""}|\${item.quantity || ""}|\${item.unitPrice || ""}\`),
    flags: mergePrimitiveList(records, "flags"),
  };
  [
    "dogName", "pricingScopeOverride", "linkedCustomerDogId", "sourceCustomerDogId", "breedDescription", "registeredName", "showRegistrationEnabled", "akcRegistrationNumber", "microchipNumber", "sireName", "damName", "dateOfBirth", "profilePhotoUrl", "profilePhotoPath", "profilePhotoData", "profilePhotoMeta", "profilePhotoSourceRecordId", "profilePhotoSourceRecordType", "sex", "spayNeuterStatus",
    "ownerName", "ownerPhone", "ownerEmail", "customerEmail", "linkedOwnerEmail", "secondaryOwnerEmail",
    "emergencyName", "emergencyPhone", "vetInfo", "foodInstructions", "specialCare", "boardingHistory",
    "rabiesDate", "dhppDate", "bordetellaDate", "nextRabiesDate", "nextDhppDate", "nextBordetellaDate", "heartwormDate", "vaccinationFiles",
  ].forEach((field) => {
    if (merged[field]) return;
    const fallback = records.find((record) => record[field]);
    if (fallback) merged[field] = fallback[field];
  });
  return merged;
}

function consolidatedBoardingDogRecords(records) {
  const mark = efficiencyPerfStart("consolidatedBoardingDogRecords");
  try {
    const usingDefaultRecords = arguments.length === 0;
    const sourceRecords = usingDefaultRecords ? readRecords("boardingDog").filter((record) => !record.removed) : arrayValue(records);

    if (usingDefaultRecords) {
      const signature = recordRevisionSignatureFor(["boardingDog", "customerDog"])
        + \`|count:\${sourceRecords.length}\`
        + \`|first:\${sourceRecords[0]?.id || ""}:\${sourceRecords[0]?.updatedAt || ""}\`;

      if (boardingDogConsolidationCache.signature === signature) {
        return boardingDogConsolidationCache.result.map(cloneConsolidatedBoardingDog);
      }

      const grouped = groupedBoardingDogProfiles(sourceRecords);
      const consolidated = grouped.groups.map(mergeBoardingProfileGroup)
        .concat(grouped.ungrouped)
        .map(boardingDogWithCanonicalProfile)
        .map(boardingDogWithStayStatus);

      boardingDogConsolidationCache = {
        signature,
        result: consolidated.map(cloneConsolidatedBoardingDog),
      };

      return consolidated.map(cloneConsolidatedBoardingDog);
    }

    const grouped = groupedBoardingDogProfiles(sourceRecords);
    return grouped.groups.map(mergeBoardingProfileGroup)
      .concat(grouped.ungrouped)
      .map(boardingDogWithCanonicalProfile)
      .map(boardingDogWithStayStatus);
  } finally {
    efficiencyPerfEnd(mark);
  }
}

// Extracted to js/boarding.js: boardingDogRecordForDisplay


// Extracted to js/boarding.js: boardingStayEntryForRecord


// Extracted to js/boarding.js: boardingStayEntries


// Extracted to js/boarding.js: boardingStayEntryKey


function uniqueBoardingStayEntries(entries = []) {
  const seen = new Set();
  return entries.filter((entry) => {
    const key = boardingStayEntryKey(entry);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Extracted to js/boarding.js: boardingStayEntrySortTime


function findMatchingBoardingDogProfile(record = {}, options = {}) {
  const tokens = new Set(boardingDogIdentityTokens(record));
  if (!tokens.size) return null;
  return consolidatedBoardingDogRecords()
    .filter((item) => item.id !== options.excludeId && !(item.sourceRecordIds || []).includes(options.excludeId))
    .find((item) => boardingDogIdentityTokens(item).some((token) => tokens.has(token))) || null;
}

// Extracted to js/boarding.js: handleBoardingViewToggle


// Extracted to js/boarding.js: renderBoardingDogs


// Extracted to js/boarding.js: boardingStayNeedsDuplicateStatusSync


// Extracted to js/boarding.js: syncDuplicateBoardingStayStatusRecords


// Extracted to js/boarding.js: saveBoardingStatusTransition


function withInlineBoardingStatusTransition(record = {}, nextStatus = "", options = {}) {
  const timestamp = new Date().toISOString();
  const transitioned = withBoardingStatusTransition(record, nextStatus, {
    ...options,
    forceStatusSync: true,
    early: false,
  });
  if (!transitioned) return null;
  const history = [...(transitioned.statusHistory || [])];
  const latestIndex = history.length - 1;
  if (latestIndex >= 0) {
    history[latestIndex] = {
      ...history[latestIndex],
      status: nextStatus,
      changedAt: history[latestIndex].date || timestamp,
      changedBy: currentUser?.email || helperEmail?.value || "",
    };
  }
  return {
    ...transitioned,
    updatedAt: timestamp,
    statusHistory: history,
  };
}

function updateInlineBoardingStatusDom(button, optimisticRecord = {}) {
  const container = button.closest("tr, .mobile-roster-card");
  if (!container) return;
  const statusChip = container.querySelector(".boarding-status-chip");
  if (statusChip) statusChip.outerHTML = boardingStatusChipHtml(optimisticRecord);
  const actions = button.closest("[data-inline-status-actions]");
  if (actions) {
    actions.outerHTML = boardingQuickActionButtons(optimisticRecord);
    const nextActions = container.querySelector(\`[data-inline-status-actions="\${cssEscapeValue(optimisticRecord.id || "")}"]\`);
    nextActions?.querySelectorAll("button").forEach((actionButton) => {
      actionButton.disabled = true;
      actionButton.classList.add("is-loading");
    });
  }
  const message = container.querySelector(\`[data-inline-status-message="\${cssEscapeValue(optimisticRecord.id || "")}"]\`);
  if (message) {
    message.textContent = "Saving...";
    message.classList.remove("is-error", "is-saved");
  }
}

function setInlineBoardingStatusMessage(recordId = "", text = "", className = "") {
  $$(\`[data-inline-status-message="\${cssEscapeValue(recordId)}"]\`).forEach((message) => {
    message.textContent = text;
    message.setAttribute("role", className === "error" ? "alert" : "status");
    message.classList.toggle("is-error", className === "error");
    message.classList.toggle("is-saved", className === "saved");
  });
}

async function handleInlineBoardingStatusClick(button) {
  const record = boardingDogRecordForDisplay(button.dataset.id);
  const nextStatus = button.dataset.nextStatus || "";
  if (!record || !nextStatus) return;
  const reference = boardingStayReferenceFromAction(button);
  const options = reference.stayId ? reference : {};
  if (nextStatus === "Ready For Pickup") {
    openReadyForPickupReview(record, options);
    return;
  }
  if (nextStatus === "Checked Out") {
    openCheckoutInvoicePopup(record, options);
    return;
  }
  if (["Checked In", "In Kennel", "Cancelled"].includes(nextStatus)) {
    if (nextStatus === "Checked In") {
      options.allowEarly = true;
      options.early = boardingTransitionIsEarly(record, nextStatus, options);
    }
    await handleBoardingTransition(record, nextStatus, options);
    return;
  }
  if (nextStatus === "Approved") {
    const targetStay = options.stayId ? boardingStayByReference(record, options) || {} : boardingPrimaryStay(record) || {};
    if (!requireBoardingApprovalPreflight(record, targetStay)) return;
  }
  const optimisticRecord = withInlineBoardingStatusTransition(record, nextStatus, options);
  if (!optimisticRecord) {
    showToast("That boarding status transition is not allowed.");
    return;
  }
  button.disabled = true;
  button.classList.add("is-loading");
  updateInlineBoardingStatusDom(button, optimisticRecord);
  // Display records may be hydrated with a canonical customer-dog link. Detached
  // request rows must keep that link empty or they collide with the customer's
  // existing active boarding profile during the remote upsert.
  const originalRecord = readRecords("boardingDog").find((item) => item.id === record.id && !item.removed) || record;
  const customerNotificationEvent = boardingCustomerRequestStatusEventName(record, nextStatus, options);
  const notificationCandidate = customerNotificationEvent
    ? customerRequestStatusNotificationRecord(optimisticRecord, nextStatus, options)
    : optimisticRecord;
  const persistedRecord = boardingDogForPersistence(notificationCandidate);
  const savedLocal = upsertRecord("boardingDog", persistedRecord);
  try {
    await sendPayload(savedLocal);
    if (options.stayId) {
      await syncDuplicateBoardingStayStatusRecords(record, savedLocal, boardingStayByReference(record, options) || boardingStayByReference(savedLocal, options), nextStatus, options);
    }
    await addAuditLog("Changed boarding status", "boardingDog", savedLocal, \`\${savedLocal.dogName || "Dog"}: \${nextStatus}\`);
    let notificationResult = null;
    if (customerNotificationEvent) {
      try {
        notificationResult = await notifyIfNeeded(savedLocal, customerNotificationEvent);
      } catch (notificationError) {
        console.warn("Boarding status saved, but its customer notification could not be persisted.", notificationError);
        notificationResult = { deliveryStatus: "in-app only", deliveryError: notificationError?.message || String(notificationError) };
      }
    }
    renderBoardingDogs();
    renderBoardingRequests();
    renderCustomerRequests();
    renderDashboard();
    const deliveryStatus = String(notificationResult?.deliveryStatus || "").trim().toLowerCase();
    const deliveryNeedsAttention = Boolean(deliveryStatus && deliveryStatus !== "sent");
    setInlineBoardingStatusMessage(
      savedLocal.id,
      deliveryNeedsAttention ? "Saved; notification delivery needs attention." : "Saved",
      deliveryNeedsAttention ? "error" : "saved",
    );
    if (deliveryNeedsAttention) showToast("Status saved, but notification delivery needs attention in Alerts.");
    else window.setTimeout(() => setInlineBoardingStatusMessage(savedLocal.id, "", ""), 2200);
  } catch (error) {
    upsertRecord("boardingDog", boardingDogForPersistence(originalRecord));
    renderBoardingDogs();
    renderBoardingRequests();
    renderCustomerRequests();
    renderDashboard();
    setInlineBoardingStatusMessage(record.id, "Save failed - retry the status button.", "error");
    showToast(\`Status save failed: \${error.message || error}\`);
  }
}

// Extracted to js/boarding.js: handleBoardingTransition


function dogRosterKey(record) {
  return boardingDogIdentityTokens(record).sort().join("|")
    || \`\${record.dogName || record.callName || record.showName || ""}|\${record.ownerEmail || record.ownerPhone || record.ownerName || record.sourceType || ""}\`.toLowerCase();
}

function combinedBoardingDogRecords() {
  const records = readRecords("boardingDog")
    .filter((record) => !record.removed && !["Cancelled", "Checked Out"].includes(boardingDisplayStatus(record)))
    .map((record) => ({ ...record, sourceType: "boardingDog" }));
  const seen = new Set(records.map(dogRosterKey));
  readRecords("customerDog")
    .filter((dog) => !dog.removed && dog.dogName)
    .forEach((dog) => {
      const mapped = {
        ...dog,
        type: "customerDog",
        sourceType: "customerDog",
        dogTypeLabel: "Customer Dog",
        dogName: dog.dogName,
        flags: [],
        stays: [],
        boardingStatus: "",
      };
      const key = dogRosterKey(mapped);
      if (!seen.has(key)) {
        seen.add(key);
        records.push(mapped);
      }
    });
  readRecords("ownedDog")
    .filter((dog) => !dog.removed && (dog.callName || dog.showName))
    .forEach((dog) => {
      const mapped = {
        ...dog,
        type: "ownedDog",
        sourceType: "ownedDog",
        dogTypeLabel: "Our Dog",
        dogName: dog.callName || dog.showName,
        breedDescription: dog.showName || dog.breedDescription || "",
        ownerName: "Central Texas Husky",
        ownerPhone: "",
        ownerEmail: "",
        emergencyName: "",
        emergencyPhone: "",
        flags: [],
        stays: [],
        boardingStatus: "",
      };
      const key = dogRosterKey(mapped);
      if (!seen.has(key)) {
        seen.add(key);
        records.push(mapped);
      }
    });
  return records;
}

// Extracted to js/boarding.js: boardingRequestStatusFilterStorageKey


function readBoardingRequestStatusFilter() {
  try {
    const raw = localStorage.getItem(boardingRequestStatusFilterStorageKey());
    const parsed = JSON.parse(raw || "[]");
    if (Array.isArray(parsed)) return [...new Set(parsed.filter((status) => boardingLifecycleStatuses.includes(status)))];
    if (typeof parsed === "string" && boardingLifecycleStatuses.includes(parsed)) return [parsed];
  } catch (_error) {
    const legacy = localStorage.getItem(boardingRequestStatusFilterStorageKey()) || "";
    if (boardingLifecycleStatuses.includes(legacy)) return [legacy];
  }
  return [];
}

function writeBoardingRequestStatusFilter(statuses = []) {
  const clean = [...new Set(arrayValue(statuses).filter((status) => boardingLifecycleStatuses.includes(status)))];
  localStorage.setItem(boardingRequestStatusFilterStorageKey(), JSON.stringify(clean));
  return clean;
}

// Extracted to js/boarding.js: boardingRequestFilterLabel


function syncBoardingRequestFilterUi(statuses = readBoardingRequestStatusFilter()) {
  const selected = statuses.filter((status) => boardingLifecycleStatuses.includes(status));
  const count = $("#boardingRequestFilterCount");
  const summary = $("#boardingRequestFilterSummary");
  if (count) count.textContent = boardingRequestFilterLabel(selected);
  if (summary) {
    summary.innerHTML = selected.length
      ? selected.map((status) => \`<span class="status-chip">\${escapeHtml(status)}</span>\`).join("")
      : \`<span class="status-chip">All statuses</span>\`;
  }
}

// Extracted to js/boarding.js: boardingRequestFilterPopupHtml


// Extracted to js/boarding.js: saveBoardingRequestFilterFromForm


// Extracted to js/boarding.js: boardingFamilyOwnerKey


// Extracted to js/boarding.js: boardingFamilyStayKey


// Extracted to js/boarding.js: boardingFamilyGroupKey


// Extracted to js/boarding.js: boardingFamilyName


// Extracted to js/boarding.js: boardingFamilyNameLabel


// Extracted to js/boarding.js: boardingFamilyStatusSummary


// Extracted to js/boarding.js: boardingFamilyGroups


// Extracted to js/boarding.js: boardingRequestCardHtml


// Extracted to js/boarding.js: boardingFamilyGroupHtml


// Extracted to js/boarding.js: renderBoardingRequests


// Extracted to js/customer.js: renderCustomerDogUploadCards


function statusClassForRequest(status = "") {
  const normalized = boardingLifecycleStatuses.includes(status) ? status : normalizeBoardingStatus({ boardingStatus: status });
  if (["Approved", "Checked In", "In Kennel", "Ready For Pickup"].includes(normalized)) return "is-approved";
  if (normalized === "Pending") return "is-pending";
  if (["Cancelled", "Checked Out"].includes(normalized)) return "is-cancelled";
  return "";
}

function inactiveBoardingStayStatus(stay = {}) {
  const status = String(stay.status || "").trim();
  if (!status) return false;
  const normalized = boardingLifecycleStatuses.includes(status) ? status : normalizeBoardingStatus({ boardingStatus: status });
  return ["Cancelled", "Checked Out"].includes(normalized);
}

function explicitBoardingStatus(value = "") {
  const status = String(value || "").trim();
  if (!status) return "";
  return boardingLifecycleStatuses.includes(status) ? status : normalizeBoardingStatus({ boardingStatus: status });
}

// Extracted to js/boarding.js: activeBoardingStay


// Extracted to js/boarding.js: currentOrNextStay


function isCurrentlyBoarding(record) {
  return Boolean(activeBoardingStay(record));
}

// Extracted to js/daily.js: setOwnedDogActiveTab


// Extracted to js/daily.js: syncOwnedDogTabAvailability


// Extracted to js/boarding.js: setBoardingDogActiveTab


// Extracted to js/boarding.js: renderBoardingVaccinationFiles


// Extracted to js/customer.js: customerUpdateMediaHtml


// Extracted to js/boarding.js: renderBoardingCustomerUpdates


// Extracted to js/boarding.js: boardingDogDocumentItems


// Extracted to js/boarding.js: boardingDogFileItem


// Extracted to js/boarding.js: boardingDogFileItems


// Extracted to js/boarding.js: renderBoardingDogFiles


function refreshBoardingDogFileViews(record = activeBoardingDog() || {}) {
  const activeId = boardingDogFormRecordId() || record?.id || "";
  const refreshed = boardingDogRecordForDisplay(activeId) || record;
  renderBoardingDogFiles(refreshed);
  renderBoardingVaccinationFiles(refreshed);
  renderBoardingCustomerUpdates(refreshed);
  renderBoardingDogs();
  renderCustomerDogs();
  return refreshed;
}

// Extracted to js/boarding.js: updateBoardingDogFileName


// Extracted to js/boarding.js: updateBoardingDogDocuments


// Extracted to js/boarding.js: boardingDogFileReferenceFromAction


// Extracted to js/boarding.js: boardingDogFileFromReference


// Extracted to js/boarding.js: boardingDogFileRemoveConfirmHtml


// Extracted to js/boarding.js: openBoardingDogFileRemoveConfirm


// Extracted to js/boarding.js: removeBoardingDogFile


// Extracted to js/boarding.js: saveBoardingCustomerUpdateForStay


// Extracted to js/boarding.js: addBoardingCustomerUpdate


// Extracted to js/daily.js: openOwnedDog


function closeOwnedDogModal(options = {}) {
  if (!options.skipHistory) {
    closeAppSurfaceFromUi("owned-dog-modal", () => closeOwnedDogModal({ skipHistory: true }));
    return;
  }
  const ownedDogDetail = $("#ownedDogDetail");
  if (ownedDogDetail) ownedDogDetail.hidden = true;
  document.body.classList.remove("owned-dog-modal-open");
}

// Extracted to js/daily.js: setOwnedCareEntryVisibility


// Extracted to js/boarding.js: resetBoardingDogFormForRecord


// Extracted to js/boarding.js: openBoardingDog


function closeBoardingDogModal(options = {}) {
  if (!options.skipHistory) {
    closeAppSurfaceFromUi("boarding-dog-modal", () => closeBoardingDogModal({ skipHistory: true }));
    return;
  }
  const boardingDogDetail = $("#boardingDogDetail");
  if (boardingDogDetail) boardingDogDetail.hidden = true;
  document.body.classList.remove("boarding-dog-modal-open");
}

// Extracted to js/boarding.js: openBoardingDogToTab


// Extracted to js/boarding.js: setBoardingFormLocked


// Extracted to js/daily.js: updateOwnedDogConditionalFields


var ownedHealthDueConfig = [
  { field: "nextRabiesDate", label: "Rabies", labelId: "ownedNextRabiesLabel", warningId: "ownedNextRabiesWarning" },
  { field: "nextDhppDate", label: "DHPP", labelId: "ownedNextDhppLabel", warningId: "ownedNextDhppWarning" },
  { field: "nextBordetellaDate", label: "Bordetella", labelId: "ownedNextBordetellaLabel", warningId: "ownedNextBordetellaWarning" },
];

var ownedLoggedVaccinationConfig = [
  { field: "rabiesDate", label: "Rabies" },
  { field: "dhppDate", label: "DHPP" },
  { field: "bordetellaDate", label: "Bordetella" },
];

var HEARTWORM_MEDICATION_INTERVAL_DAYS = 30;

function ownedHealthDueText(label, days, compact = false) {
  if (days === null) return "";
  const absoluteDays = Math.abs(days);
  const dayText = absoluteDays === 1 ? "day" : "days";
  if (days < 0) return compact ? label + " overdue " + absoluteDays + "d" : "Overdue by " + absoluteDays + " " + dayText;
  if (days === 0) return compact ? label + " due today" : "Due today";
  return compact ? label + " due in " + days + "d" : "Due in " + days + " " + dayText;
}

function ownedDogHealthDueItems(record = {}, referenceDate = todayDate()) {
  const missingVaccinations = ownedLoggedVaccinationConfig
    .filter((config) => !dateOnly(record[config.field]))
    .map((config) => ({
      ...config,
      label: "No " + config.label + " Logged",
      className: "is-red-warning",
      missing: true,
    }));
  const vaccineDueItems = ownedHealthDueConfig
    .map((config) => {
      const dueDate = dateOnly(record[config.field]);
      if (!dueDate) return null;
      const days = daysBetweenDates(referenceDate, dueDate);
      if (days === null || days > 30) return null;
      const className = days < 0 ? "is-red-warning" : "is-orange-warning";
      return {
        ...config,
        dueDate,
        days,
        label: ownedHealthDueText(config.label, days, true),
        className,
      };
    })
    .filter(Boolean);
  const heartwormItem = ownedDogHeartwormDueItem(record, referenceDate);
  return [...missingVaccinations, ...vaccineDueItems, ...(heartwormItem ? [heartwormItem] : [])];
}

function ownedDogNextHeartwormDate(record = {}) {
  const lastDate = dateOnly(record.heartwormDate);
  return dateOnly(record.nextHeartwormDate) || (lastDate ? addDays(lastDate, HEARTWORM_MEDICATION_INTERVAL_DAYS) : "");
}

function ownedDogHeartwormDueItem(record = {}, referenceDate = todayDate()) {
  const dueDate = ownedDogNextHeartwormDate(record);
  if (!dueDate) return null;
  const days = daysBetweenDates(referenceDate, dueDate);
  if (days === null || days > 0) return null;
  return {
    field: "heartwormDate",
    label: ownedHealthDueText("Heartworm", days, true),
    dueDate,
    days,
    className: days < 0 ? "is-red-warning" : "is-orange-warning",
  };
}

function ownedDogHealthDueChipsHtml(record = {}, referenceDate = todayDate()) {
  const items = ownedDogHealthDueItems(record, referenceDate);
  return items.length
    ? '<div class="chip-row health-due-chip-row">' + items.map((item) => statusChipHtml(item.label, "health-due-chip " + item.className)).join("") + "</div>"
    : "";
}

function updateOwnedHealthDueWarnings() {
  const formEl = $("#ourDogForm");
  ownedHealthDueConfig.forEach((config) => {
    const input = formEl?.elements?.[config.field];
    const warning = document.getElementById(config.warningId);
    const label = document.getElementById(config.labelId);
    const dueDate = dateOnly(input?.value);
    const days = dueDate ? daysBetweenDates(todayDate(), dueDate) : null;
    const showWarning = days !== null && days <= 30;
    if (warning) warning.textContent = showWarning ? "! " + ownedHealthDueText(config.label, days, false) : "";
    if (label) {
      label.classList.toggle("is-orange-warning", showWarning && days >= 0);
      label.classList.toggle("is-red-warning", showWarning && days < 0);
    }
  });
  const heartwormHint = $("#ownedHeartwormDefaultDate");
  if (heartwormHint) {
    const calculated = ownedDogNextHeartwormDate({ heartwormDate: formEl?.elements.heartwormDate?.value });
    heartwormHint.textContent = formEl?.elements.nextHeartwormDate?.value ? ""
      : calculated ? "Defaults to " + formatDateOnly(calculated) + " (30 days after the last dose)."
        : "Optional override for the 30-day reminder.";
    heartwormHint.hidden = !heartwormHint.textContent;
  }
}

function updateDhppWarning() {
  updateOwnedHealthDueWarnings();
}

function activeOwnedDog() {
  const id = $("#ourDogForm").elements.id.value;
  return readRecords("ownedDog").find((record) => record.id === id && !record.removed);
}

var ownedDogMedicalHistoryFields = [
  { field: "rabiesDate", type: "Rabies Vaccination", label: "Rabies vaccination" },
  { field: "dhppDate", type: "DHPP Vaccination", label: "DHPP vaccination" },
  { field: "bordetellaDate", type: "Bordetella Vaccination", label: "Bordetella vaccination" },
  { field: "heartwormDate", type: "Heartworm Medication", label: "Heartworm medication" },
  { field: "leptospirosisDate", type: "Leptospirosis Vaccination", label: "Leptospirosis vaccination" },
];

function ownedDogMedicalHistoryEntryExists(history = [], field, type, date) {
  return arrayValue(history).some((log) => dateOnly(log.date) === date && (log.sourceField === field || log.type === type));
}

function ownedDogMedicalHistoryEntriesFromProfileSave(existing = {}, formData = {}) {
  const existingHistory = arrayValue(existing.careNotesHistory);
  return ownedDogMedicalHistoryFields
    .map((config) => {
      const date = dateOnly(formData[config.field]);
      if (!date || ownedDogMedicalHistoryEntryExists(existingHistory, config.field, config.type, date)) return null;
      const previousDate = dateOnly(existing[config.field]);
      const note = config.label + " recorded from Our Dogs profile" + (previousDate && previousDate !== date ? " (updated from " + previousDate + ")." : ".");
      return {
        id: uid("care-log"),
        type: config.type,
        date,
        minutes: "",
        note,
        mediaItems: [],
        completedBy: currentUser?.name || helperName?.value || "",
        createdAt: new Date().toISOString(),
        source: "owned-profile-health-date",
        sourceField: config.field,
      };
    })
    .filter(Boolean);
}

// Extracted to js/boarding.js: activeBoardingDog


// Extracted to js/settings.js: selectedBoardingKennelLocation


// Extracted to js/boarding.js: renderBoardingKennelLocationControl


// Extracted to js/boarding.js: updateBoardingKennelLocation


// Extracted to js/daily.js: ownedDogActivityLogs


// Extracted to js/daily.js: ownedDogActivityEntriesHtml


// Extracted to js/daily.js: ownedDogDocumentItems


// Extracted to js/daily.js: renderOwnedDogFiles


// Extracted to js/daily.js: updateOwnedDogDocuments


// Extracted to js/daily.js: ownedDogTrainingHistoryHtml


// Extracted to js/daily.js: ownedDogTimelineHtml


// Extracted to js/daily.js: openOwnedDogTimeline


// Extracted to js/notifications.js: openMedicalCareAlert


// Extracted to js/daily.js: ownedDogOverviewPopupHtml


// Extracted to js/daily.js: openOwnedDogOverviewPopup


// Extracted to js/notifications.js: openVaccineAlert


// Extracted to js/daily.js: renderOwnedActivity


function applyOwnedCareLog(record = {}, type, minutes, note = "") {
  const dog = normalizeOwnedDogCare(record);
  const log = {
    id: uid("log"),
    type,
    date: todayDate(),
    createdAt: new Date().toISOString(),
    minutes,
    note,
    completedBy: currentUser?.name || helperName?.value || "",
  };
  if (type === "Training") {
    dog.trainingLogs = dog.trainingLogs || [];
    dog.trainingLogs.unshift(log);
    dog.lastTrainingDate = log.date;
  } else if (type === "Bath") {
    dog.bathHistory = dog.bathHistory || [];
    dog.bathHistory.unshift(log);
    dog.lastBath = log.date;
    dog.nextBath = nextBathFromFrequency(log.date, dog.bathIntervalDays || careDefaults.bathIntervalDays);
  } else if (type === "Heat Note") {
    dog.heatHistory = dog.heatHistory || [];
    dog.heatHistory.unshift(log);
    dog.lastHeat = log.date;
    const heat = ownedDogHeatCycleEstimate(dog);
    dog.nextHeat = heat.nextHeat;
    dog.heatCycleLengthDays = heat.cycleLengthDays;
  } else if (type === "Medical/Care") {
    dog.careNotesHistory = dog.careNotesHistory || [];
    dog.careNotesHistory.unshift(log);
  } else {
    dog.exerciseLogs = dog.exerciseLogs || [];
    dog.exerciseLogs.unshift(log);
    dog.lastExerciseDate = log.date;
  }
  dog.updatedAt = new Date().toISOString();
  const saved = upsertRecord("ownedDog", dog);
  if (type === "Bath" && typeof syncOwnedDogBathTask === "function") {
    syncOwnedDogBathTask(saved).catch((error) => console.warn("Owned dog bath task sync failed after bath log.", error));
  }
  return saved;
}

// Extracted to js/daily.js: addOwnedLog


function quickOwnedCareInput(type) {
  const exerciseTypes = ["Treadmill", "Scooter", "Yard Run"];
  if (exerciseTypes.includes(type)) {
    const value = window.prompt(\`\${type} minutes\`, "15");
    if (value === null) return null;
    const minutes = Number(value || 0);
    if (Number.isNaN(minutes) || minutes < 0) {
      showToast("Enter valid minutes.");
      return null;
    }
    return { minutes, note: "" };
  }
  const noteLabel = type === "Bath" ? "Bath note (optional)" : type === "Training" ? "Training note (optional)" : type === "Heat Note" ? "Heat note (optional)" : "Care note";
  const note = window.prompt(noteLabel, "");
  if (note === null) return null;
  return { minutes: "", note };
}

// Extracted to js/daily.js: handleOwnedDogRosterAction


// Extracted to js/daily.js: removeOwnedLog


async function markRecordRemoved(type, id) {
  const record = readRecords(type).find((item) => item.id === id);
  if (!record) return null;
  const updated = upsertRecord(type, {
    ...record,
    removed: true,
    removedAt: new Date().toISOString(),
    removedBy: currentUser?.name || "",
  });
  await sendPayload(updated);
  return updated;
}

// Extracted to js/boarding.js: renderBoardingStays


// Extracted to js/boarding.js: boardingStayStatusMenuHtml


// Extracted to js/boarding.js: openBoardingStayStatusMenu


// Extracted to js/boarding.js: saveBoardingStayStatusTransition


// Extracted to js/boarding.js: approveBoardingStay


// Extracted to js/boarding.js: boardingStayLifecycleEvents


// Extracted to js/boarding.js: boardingStayHistoryPopupHtml


// Extracted to js/boarding.js: renderBoardingHistory


// Extracted to js/boarding.js: openBoardingStayHistory


// Extracted to js/boarding.js: boardingStayRemoveConfirmHtml


// Extracted to js/boarding.js: openBoardingStayRemoveConfirm


// Extracted to js/boarding.js: removeBoardingStayFromDog


function bathPlanForStay(stay) {
  if (!boardingStayHasService(stay, "Bath")) return "";
  const pickup = new Date(stay.pickupTime);
  const peak = pickup.getHours() >= 9 && pickup.getHours() < 11;
  return peak ? "Bath should be completed the day prior because pickup is during busy kennel hours." : "Bath can be done day-of if at least two hours are available before pickup.";
}

function renderRequests() {
  if (typeof renderOperationsWorkspace === "function") return renderOperationsWorkspace();
  const showCompleted = $("#showCompletedRequests")?.checked;
  const isAdmin = currentRole() === "admin";
  const records = readRecords("request").filter((record) => !record.removed).filter((record) => showCompleted || !record.completed);
  $("#requestRecords").innerHTML = records.length
    ? records
        .map(
          (record) =>
            \`<article class="record-card clickable-card \${record.urgentNeeds ? "is-urgent" : ""} \${record.completed ? "is-completed" : ""}" data-action="view-request" data-id="\${escapeHtml(record.id)}"><strong>\${record.completed ? "Completed: " : ""}\${record.urgentNeeds ? "Urgent: " : ""}\${escapeHtml(record.category)}</strong><span>\${escapeHtml(record.requestedBy || "Unknown")} | \${formatDateTime(record.submittedAt)}\${record.completedAt ? \` | Completed \${formatDateTime(record.completedAt)}\` : ""}</span><p>\${escapeHtml(record.requestText || "")}</p>\${mediaLinkHtml(record)}<div class="record-actions"><button type="button" class="secondary-button" data-action="toggle-request" data-id="\${escapeHtml(record.id)}">\${record.completed ? "Move Back To Active" : "Mark Completed"}</button>\${isAdmin ? \`<button type="button" class="secondary-button danger-button" data-action="remove-request" data-id="\${escapeHtml(record.id)}">Remove Request</button>\` : ""}</div></article>\`,
        )
        .join("")
    : \`<p>\${showCompleted ? "No requests saved yet." : "No active requests. Turn on completed history to review finished items."}</p>\`;
}

function renderMaintenance() {
  if (typeof renderOperationsWorkspace === "function") return renderOperationsWorkspace();
  const showCompleted = $("#showCompletedMaintenance")?.checked;
  const isAdmin = currentRole() === "admin";
  const records = readRecords("maintenance").filter((record) => !record.removed).filter((record) => showCompleted || !record.completed);
  $("#maintenanceRecords").innerHTML = records.length
    ? records
        .map(
          (record) =>
            \`<article class="record-card clickable-card \${record.urgentAttention ? "is-urgent" : ""} \${record.completed ? "is-completed" : ""}" data-action="view-maintenance" data-id="\${escapeHtml(record.id)}"><strong>\${record.completed ? "Completed: " : ""}\${record.urgentAttention ? "Urgent: " : ""}\${escapeHtml(record.location)}</strong><span>\${escapeHtml(record.reportedBy || "Unknown")} | \${formatDateTime(record.submittedAt)}\${record.completedAt ? \` | Completed \${formatDateTime(record.completedAt)}\` : ""}</span><p>\${escapeHtml(record.issue || "")}</p>\${mediaLinkHtml(record)}<div class="record-actions"><button type="button" class="secondary-button" data-action="toggle-maintenance" data-id="\${escapeHtml(record.id)}">\${record.completed ? "Move Back To Active" : "Mark Completed"}</button>\${isAdmin ? \`<button type="button" class="secondary-button danger-button" data-action="remove-maintenance" data-id="\${escapeHtml(record.id)}">Remove Maintenance</button>\` : ""}</div></article>\`,
        )
        .join("")
    : \`<p>\${showCompleted ? "No maintenance items saved yet." : "No active maintenance items. Turn on completed history to review finished items."}</p>\`;
}

function money(value) {
  const number = Number(value || 0);
  const prefix = number < 0 ? "-$" : "$";
  return \`\${prefix}\${Math.abs(number).toLocaleString("en-US", { maximumFractionDigits: 0 })}\`;
}

function vaccineDurationIsThreeYears(record = {}, vaccineKey = "") {
  const duration = String(record?.[vaccineKey + "Duration"] || "").toLowerCase();
  const flag = String(record?.[vaccineKey + "GoodThreeYears"] || "").toLowerCase();
  return duration.includes("3") || flag === "yes" || flag === "true";
}

function dogNeedsDhppVaccineReview(dog = {}) {
  if (!dog.dhppDate) return false;
  const dhppDays = (new Date() - new Date(String(dog.dhppDate) + "T12:00:00")) / 86400000;
  const reviewThresholdDays = vaccineDurationIsThreeYears(dog, "dhpp") ? 1065 : 335;
  return dhppDays >= reviewThresholdDays;
}

function dashboardMetrics() {
  const ownedDogs = activeOwnedDogRecords();
  const allBoardingDogs = consolidatedBoardingDogRecords();
  const boardingDogs = allBoardingDogs.filter((record) => !["Cancelled", "Checked Out"].includes(boardingDisplayStatus(record)));
  const requests = readRecords("request").filter((record) => !record.removed);
  const maintenance = readRecords("maintenance").filter((record) => !record.removed);
  const selectedDate = $("#dashboardDate")?.value || todayDate();
  const currentBoarding = boardingDogs.filter((dog) => isCurrentlyBoarding(dog) || ["Checked In", "In Kennel", "Ready For Pickup"].includes(boardingDisplayStatus(dog)));
  const arrivals = [];
  const departures = [];
  const arrivalRecords = [];
  const departureRecords = [];
  const boardingBathDue = [];
  const boardingBathDueRecords = [];
  const boardingServiceDue = [];
  const boardingServiceDueKeys = new Set();
  const ownerUpdateDogs = boardingDogs.filter((dog) =>
    (dog.flags || []).includes("Required update from owner")
    && ownerUpdateStaysForRecord(dog).length
  );
  const ownerUpdates = ownerUpdateDogs.length;
  allBoardingDogs.forEach((dog) => {
    (dog.stays || []).forEach((stay) => {
      const status = boardingStayDisplayStatus(dog, stay);
      const dashboardRecord = dashboardBoardingRecordForStay(dog, stay);
      if (stay.dropoffTime?.slice(0, 10) === selectedDate && ["Pending", "Approved", "Checked In"].includes(status)) {
        arrivals.push(dog.dogName);
        arrivalRecords.push(dashboardRecord);
      }
      if (stay.pickupTime?.slice(0, 10) === selectedDate && activeBoardingStayStatuses.includes(status) && !stayHasActualPickupEvidence(stay)) {
        departures.push(dog.dogName);
        departureRecords.push(dashboardRecord);
      }
      if (boardingStayHasService(stay, "Bath") && stay.pickupTime?.slice(0, 10) === selectedDate && !["Cancelled", "Checked Out"].includes(status) && !stayHasActualPickupEvidence(stay)) {
        boardingBathDue.push(dog.dogName);
        boardingBathDueRecords.push(dashboardRecord);
      }
      const serviceDue = boardingStayServiceDueInfo(dog, stay);
      if (serviceDue && activeBoardingStayStatuses.includes(status) && !serviceDue.stats.completed && !stayHasActualPickupEvidence(stay)) {
        const isDueWindow = serviceDue.hoursRemaining === null || serviceDue.hoursRemaining <= BOARDING_SERVICE_DUE_WINDOW_HOURS;
        if (isDueWindow) {
          serviceDue.stats.incompleteTasks.forEach((task) => {
            const dueStay = dashboardRecord.dashboardStay || stay;
            const requestCode = boardingStayRequestCode(dashboardRecord, dueStay);
            const dogKey = boardingDogIdentityTokens(dashboardRecord).sort().join("|")
              || [dashboardRecord.id, ...(dashboardRecord.sourceRecordIds || [])].filter(Boolean).sort().join("|")
              || normalizedDogIdentityName(dashboardRecord);
            const taskKey = boardingServiceTaskKey(task);
            const taskDedupeKey = boardingServiceTaskNameKey(task) || taskKey;
            const semanticDueKey = [dogKey, boardingStayMergeKeyForRecord(dashboardRecord, dueStay), taskDedupeKey].join("|");
            const dueKeys = [
              requestCode ? [requestCode, taskDedupeKey].join("|") : "",
              semanticDueKey,
            ].filter(Boolean);
            if (dueKeys.some((key) => boardingServiceDueKeys.has(key))) return;
            dueKeys.forEach((key) => boardingServiceDueKeys.add(key));
            boardingServiceDue.push({
              record: dashboardRecord,
              stay: dueStay,
              task,
              taskKey,
              dueInfo: serviceDue,
            });
          });
        }
      }
    });
  });
  const exerciseDueDogs = ownedDogs.filter((dog) => ownedDogExerciseDue(dog, selectedDate));
  const trainingDueDogs = ownedDogs.filter((dog) => ownedDogTrainingDue(dog, selectedDate));
  const ownedBathDueDogs = ownedDogs.filter((dog) => ownedDogBathDue(dog, selectedDate));
  const inHeatDogs = ownedDogs.filter((dog) => ownedDogHeatStatus(dog, selectedDate).inHeat);
  const heatSoonDogs = ownedDogs.filter((dog) => {
    const heat = ownedDogHeatStatus(dog, selectedDate);
    return heat.expectedSoon || heat.overdue || heat.state === "unknown";
  });
  const medicalCareDogs = ownedDogs.filter(ownedDogHasCareNote);
  const vaccineIssues = ownedDogs.filter(dogNeedsDhppVaccineReview).length;
  return {
    selectedDate,
    ownedDogs,
    boardingDogs,
    currentBoarding,
    arrivals,
    departures,
    arrivalRecords,
    departureRecords,
    boardingBathDue,
    boardingBathDueRecords,
    boardingServiceDue,
    exerciseDueDogs,
    trainingDueDogs,
    ownedBathDueDogs,
    inHeatDogs,
    heatSoonDogs,
    medicalCareDogs,
    ownerUpdates,
    vaccineIssues,
    ownerUpdateDogs,
    vaccineIssueDogs: ownedDogs.filter(dogNeedsDhppVaccineReview),
    openRequestRecords: requests.filter((record) => !record.completed),
    urgentRequestRecords: requests.filter((record) => !record.completed && record.urgentNeeds),
    urgentMaintenanceRecords: maintenance.filter((record) => !record.completed && record.urgentAttention),
    openMaintenanceRecords: maintenance.filter((record) => !record.completed),
    openRequests: requests.filter((record) => !record.completed).length,
    urgentMaintenance: maintenance.filter((record) => !record.completed && record.urgentAttention).length,
    openMaintenance: maintenance.filter((record) => !record.completed).length,
  };
}

function countSeverityClass(count = 0) {
  if (count <= 0) return "is-count-clear";
  if (count <= 3) return "is-count-watch";
  return "is-count-urgent";
}

// Extracted to js/boarding.js: boardingStayDateMatches


function dashboardPriorityMetrics(metrics = dashboardMetrics()) {
  const allBoardingDogs = consolidatedBoardingDogRecords();
  const selectedDate = metrics.selectedDate || todayDate();
  const dogsInKennelToday = allBoardingDogs.filter((record) => {
    const stay = boardingPrimaryStay(record) || {};
    const status = stay.id ? boardingStayDisplayStatus(record, stay) : normalizeBoardingStatus(record);
    return ["Checked In", "In Kennel"].includes(status) && boardingStayDateMatches(stay, "dropoffTime", selectedDate);
  });
  const pendingRequests = allBoardingDogs.filter((record) => !record.removed && normalizeBoardingStatus(record) === "Pending");
  const vaccinesExpiringSoon = allBoardingDogs.filter((record) => !record.removed && vaccinationExpiresSoon(record, 30));
  return {
    dogsInKennelToday,
    pendingRequests,
    vaccinesExpiringSoon,
    urgentItems: metrics.urgentMaintenanceRecords || [],
  };
}

function renderDashboardPriorities(metrics = dashboardMetrics()) {
  const container = $("#dashboardPriorityCards");
  if (!container) return;
  const priorities = dashboardPriorityMetrics(metrics);
  const cards = [
    ["boarding-in-kennel", "Dogs In Kennel Today", priorities.dogsInKennelToday.length],
    ["boarding-pending", "Pending Requests", priorities.pendingRequests.length],
    ["boarding-vaccines", "Vaccines Expiring Soon", priorities.vaccinesExpiringSoon.length],
    ["maintenance-urgent", "Urgent Items", priorities.urgentItems.length],
  ];
  container.innerHTML = cards.map(([action, label, count]) => \`<button type="button" class="dashboard-priority-card \${countSeverityClass(count)}" data-action="\${escapeHtml(action)}"><strong>\${count}</strong><span>\${escapeHtml(label)}</span></button>\`).join("");
}

function openDashboardPriority(action = "") {
  if (action === "maintenance-urgent") {
    switchPage("maintenancePage");
    return;
  }
  switchPage("boardingDogsPage");
  $("#boardingDogSearch").value = "";
  if (action === "boarding-pending") {
    boardingDogRosterFilter = "Pending";
    boardingDogPriorityFilter = "";
  } else if (action === "boarding-vaccines") {
    boardingDogRosterFilter = "All Boarding Dogs";
    boardingDogPriorityFilter = "vaccines-expiring-soon";
  } else {
    boardingDogRosterFilter = "In Kennel";
    boardingDogPriorityFilter = "";
  }
  renderBoardingDogs();
}

function dashboardExerciseCategory(dog) {
  const routineText = \`\${dog.exerciseRoutine || ""} \${dog.exerciseNotes || ""}\`.toLowerCase();
  if (routineText.includes("scooter")) return "Scooter";
  if (routineText.includes("yard") || routineText.includes("run")) return "Yard Run";
  if (routineText.includes("treadmill")) return "Treadmill";
  return "Treadmill";
}

function dashboardQuickCareSummaryHtml(dog, careType) {
  const heat = ownedDogHeatStatus(dog, $("#dashboardDate")?.value || todayDate());
  const latestExercise = careTypeIsExercise(careType) ? latestExerciseLogForDog(dog, careType) : null;
  const photo = profilePhotoDirectSource(dog);
  const hasPhoto = profilePhotoHasSource(dog);
  const photoHtml = hasPhoto
    ? '<span class="quick-care-photo-frame"' + profilePhotoAccessAttrs(dog, "ownedDog") + '><img class="quick-care-dog-photo is-clickable-photo"' + (photo ? ' src="' + escapeHtml(photo) + '"' : "") + ' alt="' + escapeHtml(ownedDogDisplayName(dog)) + '" data-action="view-dog-photo" data-dog-id="' + escapeHtml(dog.id || "") + '" data-media-name="' + escapeHtml(ownedDogDisplayName(dog) + " profile photo") + '"' + (photo ? "" : " hidden") + ' /><span class="quick-care-dog-photo quick-care-dog-initials" data-profile-photo-initials' + (photo ? " hidden" : "") + '>' + escapeHtml(avatarText(ownedDogDisplayName(dog))) + '</span></span>'
    : \`<div class="quick-care-dog-photo quick-care-dog-initials">\${escapeHtml(avatarText(ownedDogDisplayName(dog)))}</div>\`;
  const rowsByCareType = {
    Training: [
      ["Training status", ownedDogTrainingDue(dog) ? "Training due" : "Current"],
      ["Last training", dog.lastTrainingDate || "Not recorded"],
      ["Training routine", dog.trainingRoutine || dog.trainingGoals || "No routine saved"],
    ],
    Bath: [
      ["Last bath", dog.lastBath || "Not recorded"],
      ["Next bath", dog.nextBath || "Not scheduled"],
      ["Bath interval", \`\${dog.bathIntervalDays || careDefaults.bathIntervalDays} days\`],
    ],
    "Heat Note": [
      ["Sex", dog.sex || ""],
      ["Last heat", dog.lastHeat || "Not recorded"],
      ["Next heat", dog.nextHeat || "Not scheduled"],
      ["Heat status", heat.label],
      ["Heat notes", dog.heatCycleNotes || "No notes saved"],
    ],
    Timeline: [
      ["Care status", ownedDogCareSummary(dog, $("#dashboardDate")?.value || todayDate())],
      ["Last exercise", dog.lastExerciseDate || "Not recorded"],
      ["Last training", dog.lastTrainingDate || "Not recorded"],
      ["Last bath", dog.lastBath || "Not recorded"],
    ],
    Profile: [
      ["Sex", dog.sex || ""],
      ["Care status", ownedDogCareSummary(dog, $("#dashboardDate")?.value || todayDate())],
    ],
    "Medical/Care": [
      ["Care status", dog.careStatus || "Review notes"],
      ["Medical / care alert", ownedDogCareAlertNotes(dog) || "No medical or care alert note saved"],
    ],
  };
  const exerciseRows = [
    ["Exercise type", careType],
    ["Last " + careType, latestExercise ? \`\${latestExercise.minutes || 0} minutes on \${latestExercise.date || "unknown date"}\` : "Not recorded"],
    ["Routine", dog.exerciseRoutine || dog.exerciseNotes || "No routine saved"],
  ];
  const rows = (careTypeIsExercise(careType) ? exerciseRows : rowsByCareType[careType] || rowsByCareType.Profile)
    .filter(([, value]) => value)
    .map(([label, value]) => \`<div><span>\${escapeHtml(label)}</span><strong>\${escapeHtml(value)}</strong></div>\`)
    .join("");
  const healthDueHtml = ownedDogHealthDueChipsHtml(dog, $("#dashboardDate")?.value || todayDate());
  return \`<section class="quick-care-dog-summary">\${photoHtml}<div><h3>\${escapeHtml(ownedDogDisplayName(dog))}</h3><div class="quick-care-dog-facts">\${rows}</div>\${healthDueHtml}</div></section>\`;
}

function dashboardQuickCareFormHtml(dog, careType) {
  const summary = dashboardQuickCareSummaryHtml(dog, careType);
  if (careTypeIsExercise(careType)) {
    return \`\${summary}<form id="dashboardQuickCareForm" class="tracker-form dashboard-quick-care-form" data-care-type="\${escapeHtml(careType)}" data-dog-id="\${escapeHtml(dog.id)}"><label>Minutes<input type="number" name="minutes" min="1" required value="\${escapeHtml(lastExerciseMinutesForDog(dog, careType))}" /></label><div class="button-row"><button type="submit">Log Exercise</button></div></form>\`;
  }
  if (careType === "Training") {
    return \`\${summary}\${ownedDogTrainingHistoryHtml(dog)}<form id="dashboardQuickCareForm" class="tracker-form dashboard-quick-care-form" data-care-type="Training" data-dog-id="\${escapeHtml(dog.id)}"><label>Training note<textarea name="note" rows="4" placeholder="basic training, stacking, gaiting, ring routine"></textarea></label><div class="button-row"><button type="submit">Log Training</button></div></form>\`;
  }
  if (careType === "Bath") {
    return \`\${summary}<form id="dashboardQuickCareForm" class="tracker-form dashboard-quick-care-form" data-care-type="Bath" data-dog-id="\${escapeHtml(dog.id)}"><label>Bath date<input type="date" name="date" required value="\${todayDate()}" /></label><div class="button-row"><button type="submit">Log Bath</button></div></form>\`;
  }
  if (careType === "Heat Note") {
    return \`\${summary}<form id="dashboardQuickCareForm" class="tracker-form dashboard-quick-care-form" data-care-type="Heat Note" data-dog-id="\${escapeHtml(dog.id)}"><label>Heat date<input type="date" name="date" required value="\${todayDate()}" /></label><label>Heat note<textarea name="note" rows="3" placeholder="Heat observation, behavior, separation, or breeding watch note"></textarea></label><div class="button-row"><button type="submit">Log Heat</button></div></form>\`;
  }
  if (careType === "Medical/Behavior Note") {
    return \`\${summary}<form id="dashboardQuickCareForm" class="tracker-form dashboard-quick-care-form" data-care-type="Medical/Behavior Note" data-dog-id="\${escapeHtml(dog.id)}"><label>Note date<input type="date" name="date" required value="\${todayDate()}" /></label><label>Medical/Behavior note<textarea name="note" rows="4" required placeholder="\${escapeHtml(medicalCarePlaceholder)}"></textarea></label><div class="button-row"><button type="submit">Log Medical/Behavior</button></div></form>\`;
  }
  return summary;
}

function openDashboardQuickCare(dogId, careType) {
  const dog = activeOwnedDogRecords().find((record) => record.id === dogId);
  if (!dog) {
    showToast("This dog record is no longer available.");
    return;
  }
  if (careType === "Heat Note" && dog.sex !== "Female") {
    showDetailDialog("Invalid Heat Entry", \`<p>Heat logs can only be saved for female dogs. \${escapeHtml(ownedDogDisplayName(dog))} is saved as \${escapeHtml(dog.sex || "not female")}.</p>\`);
    return;
  }
  const titles = {
    Training: "Log Training",
    Bath: "Log Bath",
    "Heat Note": "Log Heat Cycle",
    "Medical/Behavior Note": "Log Medical/Behavior",
  };
  showDetailDialog(titles[careType] || \`Log \${careType}\`, dashboardQuickCareFormHtml(dog, careType));
}

async function submitDashboardQuickCare(formEl) {
  if (!helperIsLoggedIn()) {
    showToast("Sign in first.");
    return;
  }
  const dog = activeOwnedDogRecords().find((record) => record.id === formEl.dataset.dogId);
  const careType = formEl.dataset.careType || "";
  if (!dog || !careType) {
    showToast("This quick log cannot be saved because the dog or care type is missing.");
    return;
  }
  if (careType === "Heat Note" && dog.sex !== "Female") {
    showDetailDialog("Invalid Heat Entry", \`<p>Heat logs can only be saved for female dogs. \${escapeHtml(ownedDogDisplayName(dog))} is saved as \${escapeHtml(dog.sex || "not female")}.</p>\`);
    return;
  }
  const submitButton = formEl.querySelector('button[type="submit"]');
  setSubmitState(submitButton, true, "Saving...");
  try {
    const formData = new FormData(formEl);
    const minutes = careTypeIsExercise(careType) ? String(formData.get("minutes") || "") : "";
    if (careTypeIsExercise(careType) && Number(minutes || 0) <= 0) {
      showToast("Enter exercise minutes before saving.");
      return;
    }
    const note = ["Training", "Heat Note", "Medical/Behavior Note"].includes(careType) ? String(formData.get("note") || "").trim() : "";
    if (careType === "Medical/Behavior Note" && !note) {
      showToast("Enter a medical or behavior note before saving.");
      return;
    }
    const date = careTypeIsExercise(careType) || careType === "Training" ? todayDate() : String(formData.get("date") || todayDate());
    const defaultNotes = {
      Bath: "Bath logged from dashboard.",
      "Heat Note": "Heat cycle logged from dashboard.",
      "Medical/Behavior Note": medicalCareDefaultNote,
    };
    const log = buildStructuredCareLog(dog, {
      careType,
      minutes,
      note: note || defaultNotes[careType] || "",
      date,
    });
    await saveStructuredCareLog(log);
    showDetailDialog(
      \`\${careTypeIsExercise(careType) ? "Exercise" : careType === "Heat Note" ? "Heat" : careType} Logged\`,
      \`<div class="detail-row"><strong>Dog</strong><span>\${escapeHtml(log.dogName)}</span></div><div class="detail-row"><strong>Date</strong><span>\${escapeHtml(log.date)}</span></div><div class="detail-row"><strong>Care type</strong><span>\${escapeHtml(log.careType)}</span></div>\${log.minutes ? \`<div class="detail-row"><strong>Minutes</strong><span>\${escapeHtml(log.minutes)}</span></div>\` : ""}\${log.note ? \`<div class="detail-row"><strong>Note</strong><span>\${escapeHtml(log.note)}</span></div>\` : ""}<div class="detail-row"><strong>Saved by</strong><span>\${escapeHtml(log.completedBy || "Staff")}</span></div>\`,
    );
  } catch (error) {
    showDetailDialog("Care Log Not Saved", \`<p>The care log could not be saved: \${escapeHtml(error.message)}</p>\`);
  } finally {
    setSubmitState(submitButton, false);
  }
}

// Extracted to js/notifications.js: renderDashboardAlertTabs


// Extracted to js/notifications.js: dashboardAlertButtonLabel


// Extracted to js/notifications.js: dashboardAlertActionAttrs


// Extracted to js/notifications.js: dashboardAlertCardHtml


// Extracted to js/notifications.js: dashboardAlertsForMetrics


// Extracted to js/notifications.js: dashboardFilteredAlerts


// Extracted to js/notifications.js: dashboardAlertsSummaryHtml


// Extracted to js/notifications.js: dashboardAlertPopupHtml


// Extracted to js/notifications.js: openDashboardAlertPopup


var staffHiddenDashboardCardKeys = new Set([
  "needsAction",
  "exerciseDue",
  "trainingDue",
  "baths",
  "careNotes",
  "requests",
  "maintenance",
]);

function dashboardCardVisibleToCurrentRole(key = "") {
  return currentRole() === "admin" || !staffHiddenDashboardCardKeys.has(key);
}

function renderDashboard() {
  if (!$("#dashboardPage")) return;
  $("#dashboardDate").value ||= todayDate();
  const metrics = dashboardMetrics();
  renderDashboardReminders(metrics);
  const alerts = dashboardAlertsForMetrics(metrics);
  const dashboardAlerts = $("#dashboardAlerts");
  if (!dashboardAlerts) {
    renderDashboardTaskCalendar();
    renderDashboardTimeline();
    return;
  }
  dashboardAlerts.innerHTML = dashboardAlertsSummaryHtml(alerts);
  renderDashboardTaskCalendar();
  renderDashboardTimeline();
}

function renderDashboardReminders(metrics = dashboardMetrics()) {
  const panel = $("#dashboardReminderPanel");
  if (!panel) return;
  if (currentRole() !== "admin") {
    panel.hidden = true;
    panel.innerHTML = "";
    return;
  }
  panel.hidden = false;
  const selectedDate = $("#dashboardDate")?.value || todayDate();
  const reminders = [];
  metrics.vaccineIssueDogs.slice(0, 5).forEach((dog) => reminders.push({ label: "Vaccine", text: \`\${ownedDogDisplayName(dog)} needs vaccine date review.\` }));
  metrics.arrivalRecords.slice(0, 5).forEach((record) => {
    const stay = dashboardStayForBoardingRecord(record);
    reminders.push({ label: "Boarding", text: \`\${record.dogName || "Boarding dog"} arrives \${formatDateTime(stay.dropoffTime)}.\` });
  });
  metrics.departureRecords.slice(0, 5).forEach((record) => {
    const stay = dashboardStayForBoardingRecord(record);
    reminders.push({ label: "Pickup", text: \`\${record.dogName || "Boarding dog"} leaves \${formatDateTime(stay.pickupTime)}.\` });
  });
  panel.innerHTML = reminders.length
    ? \`<strong>Reminders for \${escapeHtml(selectedDate)}</strong>\${reminders.map((item) => \`<article><span>\${escapeHtml(item.label)}</span><p>\${escapeHtml(item.text)}</p></article>\`).join("")}\`
    : \`<strong>Reminders for \${escapeHtml(selectedDate)}</strong><p>No vaccine or boarding reminders for this date.</p>\`;
}

function dashboardDailyWorkRecordForDate(date = "") {
  const workDate = dateOnly(date);
  if (!workDate) return null;
  const storedRecords = dailyTaskRecordsForDate(workDate);
  const storedRecord = dailyTaskRecordForDate(workDate) || {};
  const completedTasks = completedTasksForDate(workDate);
  const completionCount = Math.max(completedTasks.length, Number(dailyTaskCompletionCountByDate.get(workDate) || 0));
  const structuredCareLogs = structuredCareLogsForDate(workDate);
  if (!storedRecords.length && !completionCount && !structuredCareLogs.length) return null;
  const activityTimestamps = [
    ...storedRecords.flatMap((record) => [record.updatedAt, record.submittedAt]),
    ...completedTasks.map((completion) => completion.completedAt || completion.updatedAt || completion.insertedAt),
    ...structuredCareLogs.map((log) => log.loggedAt || log.updatedAt || log.createdAt),
  ].filter(Boolean).sort((a, b) => new Date(b) - new Date(a));
  const storedId = storedRecord.id || "";
  return {
    ...storedRecord,
    type: "dailyTask",
    id: storedId || dailyTaskRecordId(workDate),
    date: workDate,
    helperName: "Team completed work",
    completedTasks,
    completedTaskCount: completionCount,
    structuredCareLogs,
    careLogs: structuredCareLogs,
    submittedAt: storedRecord.submittedAt || activityTimestamps[activityTimestamps.length - 1] || activityTimestamps[0] || workDate + "T12:00:00",
    updatedAt: activityTimestamps[0] || storedRecord.updatedAt || storedRecord.submittedAt || workDate + "T12:00:00",
    dashboardStoredRecordId: storedId,
    dashboardDerived: !storedId,
  };
}

function dashboardDailyWorkRecords() {
  const workDates = new Set();
  readRecords("dailyTask").forEach((record) => {
    if (!record.removed) workDates.add(dailySubmissionDate(record));
  });
  readRecords("dailyTaskCompletion").forEach((completion) => {
    if (!completion.removed) workDates.add(dateOnly(completion.date || completion.workDate));
  });
  dailyTaskCompletionCountByDate.forEach((count, date) => {
    if (Number(count || 0) > 0) workDates.add(dateOnly(date));
  });
  return [...workDates]
    .filter(Boolean)
    .map(dashboardDailyWorkRecordForDate)
    .filter(Boolean);
}

function renderDashboardTaskCalendar() {
  const calendar = $("#dashboardTaskCalendar");
  if (!calendar) return;
  const selectedDate = $("#dashboardDate")?.value || todayDate();
  const selected = new Date(\`\${selectedDate}T12:00:00\`);
  const year = selected.getFullYear();
  const month = selected.getMonth();
  const monthName = selected.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const noteCounts = groupedCalendarNotesForDisplay(readRecords("calendarNote")
    .filter((record) => !record.removed && calendarNoteDate(record))
    .filter((record) => calendarNoteKindLabel(record) === "Special Note")
    .map((record) => ({ ...record, noteDate: calendarNoteDate(record) }))).reduce((counts, record) => {
    const noteDate = calendarNoteDate(record);
    counts[noteDate] = (counts[noteDate] || 0) + 1;
    return counts;
  }, {});
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const blanks = Array.from({ length: firstDay }, () => \`<span class="calendar-blank"></span>\`);
  const days = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const date = \`\${year}-\${String(month + 1).padStart(2, "0")}-\${String(day).padStart(2, "0")}\`;
    const noteCount = noteCounts[date] || 0;
    const badge = noteCount ? \`<small class="calendar-note-count" aria-label="\${noteCount} special note\${noteCount === 1 ? "" : "s"}">\${noteCount}</small>\` : "";
    return \`<button type="button" class="calendar-day \${date === selectedDate ? "is-selected" : ""} \${noteCount ? "has-records has-notes" : ""}" data-date="\${date}"><span>\${day}</span>\${badge}</button>\`;
  });
  calendar.innerHTML = \`<div class="calendar-title"><strong>Task Calendar</strong><span>\${monthName}</span></div><div class="calendar-weekdays"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div><div class="calendar-grid">\${blanks.join("")}\${days.join("")}</div>\`;
  renderCalendarNotes();
}

// Extracted to js/daily.js: calendarNoteAuthorText


// Extracted to js/daily.js: calendarNoteDate


// Extracted to js/daily.js: calendarNoteCreatedByCurrentUser


function canRemoveCalendarNote(note) {
  return currentRole() === "admin" || calendarNoteCreatedByCurrentUser(note);
}

function canCreateCalendarNote() {
  return isStaffRole();
}

function renderCalendarNotes() {
  const list = $("#calendarNotesList");
  const formEl = $("#calendarNoteForm");
  if (!list || !formEl) return;
  const selectedDate = $("#dashboardDate")?.value || todayDate();
  formEl.hidden = !canCreateCalendarNote();
  if (!formEl.elements.noteDate.value) formEl.elements.noteDate.value = selectedDate;
  const notes = groupedCalendarNotesForDisplay(readRecords("calendarNote")
    .filter((note) => !note.removed)
    .map((note) => ({ ...note, noteDate: calendarNoteDate(note) }))
    .filter((note) => note.noteDate === selectedDate));
  const emptyMessage = "No staff notes or special notes for the selected date.";
  list.innerHTML = notes.length
    ? notes
        .map((note) => {
          const isSelected = note.noteDate === selectedDate;
          const groupedIds = note.ids?.length ? note.ids : [note.id].filter(Boolean);
          const isGroupedCalendarNote = note.isGroupedCalendarNote && groupedIds.length > 1;
          const editAction = currentRole() === "admin" && !isGroupedCalendarNote ? \`<button type="button" class="secondary-button" data-action="edit-calendar-note" data-id="\${note.id}">Edit</button>\` : "";
          const removeAction = canRemoveCalendarNote(note) ? \`<button type="button" class="secondary-button danger-button" data-action="\${isGroupedCalendarNote ? "remove-calendar-note-group" : "remove-calendar-note"}" data-id="\${note.id}" data-ids="\${escapeHtml(groupedIds.join(","))}">Remove</button>\` : "";
          const actions = editAction || removeAction ? \`<div class="record-actions">\${editAction}\${removeAction}</div>\` : "";
          const noteKind = calendarNoteKindLabel(note);
          return \`<article class="record-card \${isSelected ? "is-approved" : ""} \${noteKind === "Staff Note" ? "is-staff-note" : "is-special-note"}"><strong>\${escapeHtml(noteKind)} - \${escapeHtml(note.noteDate || "")}</strong><span>Written by \${escapeHtml(calendarNoteAuthorText(note))}</span><p>\${multilineHtml(note.note || "")}</p>\${actions}</article>\`;
        })
        .join("")
    : \`<p>\${emptyMessage}</p>\`;
}

function renderDashboardTimeline() {
  const selectedDate = $("#dashboardDate")?.value || todayDate();
  if (dashboardTimelineRequestedDate !== selectedDate) {
    $("#dashboardTimeline").innerHTML = "<p>Select a date in the Task Calendar to load its Daily Timeline.</p>";
    return;
  }
  const items = dashboardDailyWorkRecords()
    .filter((record) => record.date === selectedDate)
    .map((record) => ({ type: "dailyTask", record, timestamp: record.updatedAt || record.submittedAt }));
  items.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
  $("#dashboardTimeline").innerHTML = items.length
    ? items
        .map(({ type, record, timestamp }) => {
          const helper = record.helperName || record.requestedBy || record.reportedBy || currentUser?.name || "Unknown";
          const title = type === "dailyTask" ? "Daily completed work" : type === "timesheet" ? "Timesheet" : type === "request" ? "Request" : type === "maintenance" ? "Maintenance" : type === "boardingDog" ? "Boarding dog update" : type === "service" ? "Service/pricing update" : "Dog update";
          const completedCount = type === "dailyTask" ? Number(record.completedTaskCount || completedTasksForDate(record.date).length) : 0;
          const careCount = type === "dailyTask" ? (record.structuredCareLogs || record.careLogs || []).length : 0;
          const summary = record.requestText || record.issue || record.dogName || record.callName || record.serviceName || (type === "dailyTask" ? \`\${completedCount} tasks completed, \${careCount} care logs\` : \`\${record.dailyTasks?.length || 0} AM tasks, \${record.pmTasks?.length || 0} PM tasks checked\`);
          const notes = record.ownerNotes || record.reason || record.suggestedAction || record.pricingNotes || "";
          const safeType = escapeHtml(type);
          const safeId = escapeHtml(record.id);
          const safeDate = escapeHtml(record.date || "");
          const removeAction = currentRole() === "admin" && record.dashboardStoredRecordId ? \`<div class="record-actions"><button type="button" class="secondary-button danger-button" data-action="remove-timeline-record" data-type="\${safeType}" data-id="\${escapeHtml(record.dashboardStoredRecordId)}">Remove</button></div>\` : "";
          return \`<article class="record-card clickable-card" data-action="view-record" data-type="\${safeType}" data-id="\${safeId}" data-date="\${safeDate}"><strong>\${formatDateTime(timestamp)} - \${escapeHtml(title)}</strong><span>\${escapeHtml(helper)}</span><p>\${escapeHtml(summary || "")}</p>\${notes ? \`<p>\${escapeHtml(notes)}</p>\` : ""}\${mediaLinkHtml(record)}\${removeAction}</article>\`;
        })
        .join("")
    : "<p>No activity recorded for this date yet.</p>";
}

function dashboardDetailRecords(key) {
  const metrics = dashboardMetrics();
  const map = {
    needsAction: [...metrics.exerciseDueDogs, ...metrics.trainingDueDogs, ...metrics.ownedBathDueDogs, ...metrics.boardingServiceDue, ...metrics.inHeatDogs, ...metrics.heatSoonDogs, ...metrics.medicalCareDogs, ...metrics.ownerUpdateDogs, ...metrics.openRequestRecords, ...metrics.openMaintenanceRecords],
    exerciseDue: metrics.exerciseDueDogs,
    trainingDue: metrics.trainingDueDogs,
    boardingServices: metrics.boardingServiceDue,
    arrivals: metrics.arrivalRecords,
    departures: metrics.departureRecords,
    activeBoarders: metrics.currentBoarding,
    baths: [...metrics.ownedBathDueDogs, ...metrics.boardingBathDueRecords],
    inHeat: metrics.inHeatDogs,
    heatSoon: metrics.heatSoonDogs,
    careNotes: metrics.medicalCareDogs,
    vaccines: metrics.vaccineIssueDogs,
    ownerUpdates: metrics.ownerUpdateDogs,
    requests: metrics.openRequestRecords,
    maintenance: metrics.openMaintenanceRecords,
  };
  return map[key] || [];
}

function dashboardImagePreviewHtml(src = "", alt = "") {
  return src ? \`<img class="dashboard-detail-thumb" src="\${escapeHtml(src)}" alt="\${escapeHtml(alt)}" />\` : "";
}

function firstRecordImage(record = {}) {
  const media = arrayValue(record.mediaItems).find((item) => String(item.type || "").startsWith("image/") && (item.url || item.dataUrl));
  return media?.url || media?.dataUrl || profilePhotoDirectSource(record);
}

function dashboardBoardingRecordForStay(record = {}, stay = {}) {
  const codedStay = boardingStayWithRequestCode(record, stay || {});
  return {
    ...record,
    dashboardStay: codedStay,
    dashboardStayId: codedStay.id || "",
    dashboardStayRequestCode: codedStay.id ? boardingStayRequestCode(record, codedStay) : "",
  };
}

function dashboardStayForBoardingRecord(record = {}) {
  return record.dashboardStay
    || boardingStayByReference(record, { stayId: record.dashboardStayId || "", requestCode: record.dashboardStayRequestCode || "" })
    || currentOrNextStay(record)
    || activeBoardingStay(record)
    || (record.stays || [])[0]
    || {};
}

function dashboardOwnedDogReason(record = {}, category = "") {
  const heat = ownedDogHeatStatus(record, $("#dashboardDate")?.value || todayDate());
  if (category === "Exercise") return \`Exercise due\${record.lastExerciseDate ? \` - last logged \${record.lastExerciseDate}\` : ""}\`;
  if (category === "Training") return \`Training due\${record.lastTrainingDate ? \` - last logged \${record.lastTrainingDate}\` : ""}\`;
  if (category === "Bath") return \`Bath due\${record.lastBath ? \` - last bath \${record.lastBath}\` : ""}\`;
  if (category === "Heat") return heat.label || "Heat watch";
  if (category === "Medical/Care") return record.careStatus || "Review medical or care notes";
  if (category === "Vaccine") return \`DHPP date: \${record.dhppDate || "Not recorded"}\`;
  return ownedDogCareSummary(record);
}

function dashboardOwnedDogNote(record = {}, category = "") {
  if (category === "Exercise") return record.exerciseRoutine || record.exerciseNotes || "Log exercise today.";
  if (category === "Training") return record.trainingRoutine || record.trainingGoals || record.trainingSessionNotes || "Log a training session.";
  if (category === "Bath") return record.bathRoutine || record.bathProducts || record.coatNotes || "Bath is due.";
  if (category === "Heat") return record.heatCycleNotes || record.heatCycle || "Review heat cycle status.";
  if (category === "Medical/Care") return ownedDogCareAlertNotes(record) || "Review care notes.";
  if (category === "Vaccine") return "Review and update vaccine date.";
  return record.generalCareNotes || record.notes || "";
}

function dashboardMedicalCareItems(record = {}) {
  const candidates = [
    ["Medical / care alert", ownedDogCareAlertNotes(record), "Review the instruction, complete the applicable care, and update the note when the alert is no longer active."],
  ];
  const seen = new Set();
  return candidates.filter(([, note]) => {
    const key = String(note || "").trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function dashboardMedicalCareCardHtml(record = {}) {
  const name = ownedDogDisplayName(record) || "Dog";
  const items = dashboardMedicalCareItems(record);
  const notes = items.length
    ? items.map(([label, note, action]) => \`<div class="dashboard-care-note"><strong>\${escapeHtml(label)}</strong><p>\${escapeHtml(note)}</p><span>\${escapeHtml(action)}</span></div>\`).join("")
    : '<div class="dashboard-care-note"><strong>Care review</strong><p>No detailed note is saved.</p><span>Confirm the dog\\'s current condition and log an update.</span></div>';
  return \`<article class="record-card compact-record-card dashboard-detail-card dashboard-medical-care-card">
    \${dashboardImagePreviewHtml(firstRecordImage(record), name)}
    <div>
      <strong>\${escapeHtml(name)}</strong>
      <span>\${escapeHtml(record.careStatus || "Medical, behavior, or special-care review")}</span>
      <div class="dashboard-care-note-list">\${notes}</div>
      <div class="dashboard-care-next-step"><strong>Required follow-up</strong><span>Review the instructions, complete the applicable care, then log today's condition or response.</span></div>
      <div class="record-actions"><button type="button" data-action="dashboard-log-medical-care" data-id="\${escapeHtml(record.id)}">Log Medical/Behavior Update</button></div>
    </div>
  </article>\`;
}

function dashboardOwnedDogCardHtml(record = {}, category = "Care") {
  const name = ownedDogDisplayName(record) || "Dog";
  return \`<article class="record-card compact-record-card clickable-card dashboard-detail-card" data-action="dashboard-open-owned" data-id="\${escapeHtml(record.id)}">
    \${dashboardImagePreviewHtml(firstRecordImage(record), name)}
    <div>
      <strong>\${escapeHtml(name)}</strong>
      <span>\${escapeHtml(dashboardOwnedDogReason(record, category))}</span>
      <p>\${escapeHtml(dashboardOwnedDogNote(record, category))}</p>
      <div class="record-actions"><button type="button" class="secondary-button">Open Dog</button></div>
    </div>
  </article>\`;
}

function dashboardBoardingDogReason(record = {}, category = "") {
  const stay = dashboardStayForBoardingRecord(record);
  if (category === "Arrival") return \`Arrives \${formatDateTime(stay.dropoffTime) || "today"}\`;
  if (category === "Departure") return \`Leaves \${formatDateTime(stay.pickupTime) || "today"}\`;
  if (category === "Owner Update") return ownerUpdateReasonItems(record, stay)[0] || "Owner update needed";
  if (category === "Bath") return \`Bath requested before pickup\${stay.pickupTime ? \` \${formatDateTime(stay.pickupTime)}\` : ""}\`;
  return boardingScheduleText(record);
}

function dashboardBoardingDogCardHtml(record = {}, category = "Boarding") {
  const name = record.dogName || "Boarding dog";
  const stay = dashboardStayForBoardingRecord(record);
  const status = stay?.id ? boardingStayDisplayStatus(record, stay) : boardingDisplayStatus(record);
  const kennel = status === "In Kennel" ? boardingKennelLocationLabel(record, stay) : "";
  const stayAttrs = stay?.id ? boardingStayDataAttrs(record, stay) : "";
  const note = [
    record.ownerName ? \`Owner: \${record.ownerName}\` : "",
    status ? \`Status: \${status}\` : "",
    kennel ? \`Kennel: \${kennel}\` : "",
  ].filter(Boolean).join(" | ");
  const flagText = arrayValue(record.flags).join(", ");
  return \`<article class="record-card compact-record-card clickable-card dashboard-detail-card" data-action="dashboard-open-boarding" data-id="\${escapeHtml(record.id)}"\${stayAttrs}>
    \${dashboardImagePreviewHtml(firstRecordImage(record), name)}
    <div>
      <strong>\${escapeHtml(name)}</strong>
      <span>\${escapeHtml(dashboardBoardingDogReason(record, category))}</span>
      <p>\${escapeHtml(note || boardingScheduleText(record))}</p>
      \${flagText ? \`<p>\${escapeHtml(flagText)}</p>\` : ""}
      <div class="record-actions"><button type="button" class="secondary-button">Open Boarding Dog</button></div>
    </div>
  </article>\`;
}

// Extracted to js/settings.js: dashboardBoardingServiceCardHtml


function dashboardMaintenanceCardHtml(record = {}) {
  const title = record.issue || record.location || "Maintenance item";
  const image = firstRecordImage(record);
  return \`<article class="record-card compact-record-card clickable-card dashboard-detail-card" data-action="dashboard-open-maintenance" data-id="\${escapeHtml(record.id)}">
    \${dashboardImagePreviewHtml(image, title)}
    <div>
      <strong>\${record.urgentAttention ? "Urgent: " : ""}\${escapeHtml(title)}</strong>
      <span>\${escapeHtml([record.location, record.status || "Active"].filter(Boolean).join(" | "))}</span>
      <p>\${escapeHtml(record.reportedBy ? \`Reported by \${record.reportedBy}\` : "Reporter not recorded")}</p>
      <div class="record-actions"><button type="button" class="secondary-button">View Details</button></div>
    </div>
  </article>\`;
}

function dashboardRequestCardHtml(record = {}) {
  return \`<article class="record-card compact-record-card clickable-card dashboard-detail-card" data-action="dashboard-open-request" data-id="\${escapeHtml(record.id)}">
    <div>
      <strong>\${record.urgentNeeds ? "Urgent: " : ""}\${escapeHtml(record.category || "Request")}</strong>
      <span>\${escapeHtml([record.requestedBy, record.status || "Active"].filter(Boolean).join(" | "))}</span>
      <p>\${escapeHtml(record.requestText || record.reason || "No request details saved.")}</p>
      <div class="record-actions"><button type="button" class="secondary-button">View Details</button></div>
    </div>
  </article>\`;
}

function dashboardActionGroupHtml(title, records = [], renderItem, emptyText = "No items in this group.") {
  const visible = records.slice(0, 4);
  const overflow = records.length - visible.length;
  return \`<section class="popup-record-section dashboard-action-group">
    <h3>\${escapeHtml(title)} <span>\${records.length}</span></h3>
    \${visible.length ? visible.map(renderItem).join("") : \`<p>\${escapeHtml(emptyText)}</p>\`}
    \${overflow > 0 ? \`<p class="dashboard-group-more">\${overflow} more item\${overflow === 1 ? "" : "s"} in this group.</p>\` : ""}
  </section>\`;
}

function dashboardNeedsActionHtml(metrics = dashboardMetrics()) {
  const selectedDate = metrics.selectedDate || ($("#dashboardDate")?.value || todayDate());
  return \`
    <p class="dashboard-detail-summary">Condensed action list for \${escapeHtml(selectedDate)}. Open a card when you need the full dog, request, or maintenance record.</p>
    \${dashboardActionGroupHtml("Care Due", [...metrics.exerciseDueDogs.map((dog) => ({ dog, category: "Exercise" })), ...metrics.trainingDueDogs.map((dog) => ({ dog, category: "Training" })), ...metrics.ownedBathDueDogs.map((dog) => ({ dog, category: "Bath" }))], (item) => dashboardOwnedDogCardHtml(item.dog, item.category))}
    \${dashboardActionGroupHtml("Stay Services Due", metrics.boardingServiceDue, dashboardBoardingServiceCardHtml)}
    \${dashboardActionGroupHtml("Heat Watch", [...metrics.inHeatDogs, ...metrics.heatSoonDogs], (dog) => dashboardOwnedDogCardHtml(dog, "Heat"))}
    \${dashboardActionGroupHtml("Owner Updates Needed", metrics.ownerUpdateDogs, (dog) => dashboardBoardingDogCardHtml(dog, "Owner Update"))}
    \${dashboardActionGroupHtml("Arrivals / Departures", [...metrics.arrivalRecords.map((dog) => ({ dog, category: "Arrival" })), ...metrics.departureRecords.map((dog) => ({ dog, category: "Departure" }))], (item) => dashboardBoardingDogCardHtml(item.dog, item.category))}
    \${dashboardActionGroupHtml("Active Boarders", metrics.currentBoarding, (dog) => dashboardBoardingDogCardHtml(dog, "Active"))}
    \${dashboardActionGroupHtml("Open Maintenance", metrics.openMaintenanceRecords, dashboardMaintenanceCardHtml)}
    \${dashboardActionGroupHtml("Open Requests", metrics.openRequestRecords, dashboardRequestCardHtml)}
  \`;
}

function dashboardDetailHtml(key) {
  const metrics = dashboardMetrics();
  if (key === "needsAction") return dashboardNeedsActionHtml(metrics);
  const records = dashboardDetailRecords(key);
  if (!records.length) return "<p>No open items in this category.</p>";
  if (key === "careNotes") return records.map(dashboardMedicalCareCardHtml).join("");
  if (["exerciseDue", "trainingDue", "inHeat", "heatSoon", "careNotes", "vaccines"].includes(key)) {
    const categories = {
      exerciseDue: "Exercise",
      trainingDue: "Training",
      inHeat: "Heat",
      heatSoon: "Heat",
      careNotes: "Medical/Care",
      vaccines: "Vaccine",
    };
    return records.map((record) => dashboardOwnedDogCardHtml(record, categories[key])).join("");
  }
  if (["arrivals", "departures", "activeBoarders", "ownerUpdates"].includes(key)) {
    const categories = {
      arrivals: "Arrival",
      departures: "Departure",
      activeBoarders: "Active",
      ownerUpdates: "Owner Update",
    };
    return records.map((record) => dashboardBoardingDogCardHtml(record, categories[key])).join("");
  }
  if (key === "baths") {
    const owned = metrics.ownedBathDueDogs.map((record) => dashboardOwnedDogCardHtml(record, "Bath")).join("");
    const boarding = metrics.boardingBathDueRecords.map((record) => dashboardBoardingDogCardHtml(record, "Bath")).join("");
    return owned + boarding || "<p>No bath work due.</p>";
  }
  if (key === "boardingServices") return records.map(dashboardBoardingServiceCardHtml).join("");
  if (key === "requests") return records.map(dashboardRequestCardHtml).join("");
  if (key === "maintenance") return records.map(dashboardMaintenanceCardHtml).join("");
  return "<p>No open items in this category.</p>";
}

function showDashboardDetail(key) {
  const labels = {
    needsAction: "Needs Action Today",
    exerciseDue: "Exercise Due",
    trainingDue: "Training Due",
    arrivals: "Arrivals Today",
    departures: "Departures Today",
    activeBoarders: "Active Boarders",
    baths: "Baths Due",
    inHeat: "Females In Heat",
    heatSoon: "Heat Expected Soon",
    careNotes: "Medical/Care Notes",
    vaccines: "Vaccine Warnings",
    ownerUpdates: "Owner Updates Needed",
    requests: "Open Requests",
    maintenance: "Open Maintenance",
  };
  showDetailDialog(labels[key] || "Dashboard Details", dashboardDetailHtml(key));
}

// Extracted to js/settings.js: renderFinancials


// Extracted to js/settings.js: renderCfoNotes


var settingsUserTabLabels = {
  admin: "Admin",
  staff: "Staff",
  customer: "Customer",
  member: "Customer Member",
};

function userMemberFlag(user = {}) {
  return user.isMember === true || user.isMember === "on" || user.isMember === "true" || user.member === true;
}

// Extracted to js/settings.js: settingsUserTabFor


// Extracted to js/settings.js: settingsUserDisplayRole


// Extracted to js/settings.js: settingsUserPasswordText


// Extracted to js/settings.js: defaultSettingsUserForActiveTab


// Extracted to js/settings.js: settingsUserSortValue


// Extracted to js/settings.js: sortedSettingsUsers


// Extracted to js/settings.js: setSettingsUserSort


// Extracted to js/settings.js: renderSettingsUserTabs


// Extracted to js/settings.js: renderSettingsUserSortHeaders


// Extracted to js/settings.js: renderSettingsUsers


// Extracted to js/notifications.js: alertManagedUsers


// Extracted to js/notifications.js: customerAlertUsers


// Extracted to js/notifications.js: notificationPreferences


// Extracted to js/notifications.js: alertPreferenceForEmail


// Extracted to js/notifications.js: defaultAlertTypesForUser


// Extracted to js/notifications.js: alertTypesForUser


// Extracted to js/notifications.js: userReceivesAlertType


// Extracted to js/notifications.js: alertTypeLabel


// Extracted to js/notifications.js: renderSettingsAlertPreferences


// Extracted to js/notifications.js: renderSettingsAlerts


// Extracted to js/notifications.js: urgentAlertEventName


// Extracted to js/notifications.js: urgentAlertAudienceUsers


// Extracted to js/notifications.js: urgentAlertTargetLabel


// Extracted to js/notifications.js: notificationRecordsForEvent


// Extracted to js/notifications.js: alertHistoryHtml


// Extracted to js/notifications.js: urgentAlertPopupHtml


// Extracted to js/notifications.js: openUrgentAlertPopup


// Extracted to js/notifications.js: sendUrgentAlertFromForm


// Extracted to js/notifications.js: urgentAlertResultDialog


// Extracted to js/notifications.js: alertPreferencePopupHtml


// Extracted to js/notifications.js: openAlertPreferencePopup


// Extracted to js/notifications.js: saveAlertPreferenceFromForm


// Extracted to js/settings.js: kennelLocations


// Extracted to js/settings.js: kennelBuildingRecords


// Extracted to js/settings.js: kennelBuildingNames


// Extracted to js/settings.js: kennelBuildings


// Extracted to js/settings.js: activeKennelBuildingName


// Extracted to js/settings.js: renderKennelBuildingTabs


// Extracted to js/settings.js: kennelLocationOptionsForBuilding


// Extracted to js/settings.js: renderKennelLocations


// Extracted to js/settings.js: kennelBuildingFormHtml


// Extracted to js/settings.js: openKennelBuildingPopup


// Extracted to js/settings.js: saveKennelBuildingFromForm


// Extracted to js/settings.js: kennelBuildingRemoveConfirmHtml


// Extracted to js/settings.js: openKennelBuildingRemoveConfirm


// Extracted to js/settings.js: removeKennelBuilding


// Extracted to js/settings.js: addKennelLocationToActiveBuilding


// Extracted to js/settings.js: removeKennelLocationById


// Extracted to js/settings.js: operationBoolean


function formFieldByName(formEl, name = "") {
  const field = formEl?.elements?.namedItem?.(name) || formEl?.elements?.[name] || null;
  return field && !field.tagName && typeof field.length === "number" && typeof field.item === "function" ? field.item(0) : field;
}

// Extracted to js/settings.js: normalizeOperationTime


// Extracted to js/settings.js: operationHoursRecords


// Extracted to js/settings.js: operationHoursForDate


// Extracted to js/settings.js: operationOverrideForDate


// Extracted to js/settings.js: operationWindowForDate


// Extracted to js/settings.js: operationWindowText


// Extracted to js/settings.js: operationDateLabel


// Extracted to js/customer.js: customerBookingAvailabilityForDateTime


// Extracted to js/customer.js: customerBookingAvailabilityChecks


function clearCustomerBookingTimeErrors(formEl = $("#customerBookingForm")) {
  ["dropoffTime", "pickupTime"].forEach((name) => {
    const field = formFieldByName(formEl, name);
    if (field) clearFieldError(field);
  });
}

// Extracted to js/customer.js: customerRequestMode


function parsedCustomerDateTime(value = "") {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

// Extracted to js/customer.js: customerBookingDateOrderError


// Extracted to js/customer.js: customerBookingAvailabilityMessagesHtml


// Extracted to js/customer.js: renderCustomerBookingAvailabilityMessages


function validateCustomerBookingAvailability(formEl = $("#customerBookingForm")) {
  clearCustomerBookingTimeErrors(formEl);
  const dateOrderError = customerBookingDateOrderError(formEl);
  const checks = customerBookingAvailabilityChecks(formEl);
  let firstInvalid = dateOrderError?.field || null;
  if (dateOrderError?.field) setFieldError(dateOrderError.field, dateOrderError.message);
  checks.forEach(({ field, result }) => {
    if (!field || result.valid) return;
    setFieldError(field, result.message);
    firstInvalid = firstInvalid || field;
  });
  renderCustomerBookingAvailabilityMessages();
  if (firstInvalid) {
    firstInvalid.focus({ preventScroll: true });
    firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast(dateOrderError?.message || "Choose a customer request time inside the kennel hours.");
    return false;
  }
  return true;
}

// Extracted to js/customer.js: customerBookingEstimateAvailabilityChecks


// Extracted to js/customer.js: customerBookingEstimateAvailabilityValid


function monthLabel(monthKey = operationCalendarMonth) {
  const date = new Date(\`\${monthKey || todayDate().slice(0, 7)}-01T12:00:00\`);
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

// Extracted to js/settings.js: operationCalendarDates


// Extracted to js/settings.js: operationOverrideSummaryHtml


// Extracted to js/settings.js: renderOperationHoursSettings


// Extracted to js/settings.js: saveOperationHoursSettings


// Extracted to js/settings.js: resetOperationHoursSettings


// Extracted to js/settings.js: operationDateOverrideFormHtml


// Extracted to js/settings.js: openOperationDateOverridePopup


// Extracted to js/settings.js: saveOperationDateOverrideFromForm


// Extracted to js/settings.js: clearOperationDateOverride


// Extracted to js/settings.js: renderAuditLog


// Extracted to js/settings.js: kennelAssignmentPopupHtml


// Extracted to js/settings.js: openKennelAssignmentPopup


// Extracted to js/settings.js: updateKennelAssignmentLocations


// Extracted to js/settings.js: openSettingsUser


// Extracted to js/settings.js: settingsUserLastLoginText


// Extracted to js/settings.js: settingsUserPopupHtml


// Extracted to js/settings.js: openSettingsUserPopup


// Extracted to js/settings.js: settingsUserRemoveConfirmHtml


// Extracted to js/settings.js: openSettingsUserRemoveConfirm


// Extracted to js/settings.js: removeSettingsUserById


// Extracted to js/boarding.js: boardingDogDeleteConfirmHtml


// Extracted to js/boarding.js: openBoardingDogDeleteConfirm


// Extracted to js/boarding.js: deleteBoardingDogById


async function restoreBoardingDogById(id = "") {
  if (currentRole() !== "admin") {
    showToast("Admin access required to restore a boarding dog profile.");
    return null;
  }
  const record = readRecords("boardingDog").find((item) => item.id === id && item.removed);
  if (!record) return null;
  const restored = upsertRecord("boardingDog", {
    ...record,
    removed: false,
    restoredAt: new Date().toISOString(),
    restoredBy: currentUser?.name || "Admin",
  });
  await sendPayload(restored);
  await addAuditLog("Restored boarding dog", "boardingDog", restored, restored.ownerEmail || restored.customerEmail || "");
  renderBoardingDogs();
  renderBoardingRequests();
  renderCustomerRequests();
  renderCustomerDogs();
  renderDashboard();
  renderAuditLog();
  return restored;
}

// Extracted to js/settings.js: activeSettingsUserForm


// Extracted to js/auth.js: settingsFormProfileData


// Extracted to js/auth.js: saveSettingsUserProfile


// Extracted to js/auth.js: adminSetTemporaryPassword


// Extracted to js/notifications.js: adminSendPasswordResetEmail


// Extracted to js/customer.js: fillCustomerDefaults


// === MODULE: CUSTOMER ===
// Extracted to js/customer.js: renderCustomerDogs


// Extracted to js/customer.js: renderCustomerProgress


// Vaccination status is shared by Customer profiles, Boarding rosters, and
// the global dog table controls, so it must be available before page chunks.
function vaccinationExpiryDate(record = {}) {
  const value = record.expires_at || record.expiresAt || record.expirationDate || record.expiration_date || "";
  const date = value ? new Date(\`\${String(value).slice(0, 10)}T12:00:00\`) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

function vaccinationFieldDate(record = {}, keys = []) {
  const value = keys.map((key) => record[key]).find(Boolean) || "";
  const date = value ? new Date(\`\${String(value).slice(0, 10)}T12:00:00\`) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
}

function vaccinationDateExpiry(record = {}, vaccineKey = "", keys = [], defaultYears = 1) {
  const date = vaccinationFieldDate(record, keys);
  if (!date) return null;
  const years = vaccineDurationIsThreeYears(record, vaccineKey) ? 3 : defaultYears;
  const expiry = new Date(date);
  expiry.setFullYear(expiry.getFullYear() + years);
  return expiry;
}

var requiredCustomerVaccines = [
  { key: "dhpp", label: "DHPP", dateField: "dhppDate", dateKeys: ["dhppDate", "dhppVaccinationDate", "lastDhppVaccination"], nextField: "nextDhppDate", nextKeys: ["nextDhppDate", "dhppExpirationDate", "dhppExpiresAt"] },
  { key: "rabies", label: "Rabies", dateField: "rabiesDate", dateKeys: ["rabiesDate", "rabiesVaccinationDate", "lastRabiesVaccination"], nextField: "nextRabiesDate", nextKeys: ["nextRabiesDate", "rabiesExpirationDate", "rabiesExpiresAt"] },
  { key: "bordetella", label: "Bordetella", dateField: "bordetellaDate", dateKeys: ["bordetellaDate", "bordetellaVaccinationDate", "lastBordetellaVaccination"], nextField: "nextBordetellaDate", nextKeys: ["nextBordetellaDate", "bordetellaExpirationDate", "bordetellaExpiresAt"] },
];

function vaccinationDueDate(record = {}, vaccineKey = "") {
  const vaccine = requiredCustomerVaccines.find((item) => item.key === vaccineKey);
  if (!vaccine) return null;
  return vaccinationFieldDate(record, vaccine.nextKeys)
    || vaccinationDateExpiry(record, vaccine.key, vaccine.dateKeys, 1);
}

function legacyVaccinationDateStatus(record = {}, asOfDate = todayDate()) {
  const vaccinationDates = {
    rabies: vaccinationFieldDate(record, ["rabiesDate", "rabiesVaccinationDate", "lastRabiesVaccination"]),
    dhpp: vaccinationFieldDate(record, ["dhppDate", "dhppVaccinationDate", "lastDhppVaccination"]),
    bordetella: vaccinationFieldDate(record, ["bordetellaDate", "bordetellaVaccinationDate", "lastBordetellaVaccination"]),
  };
  const expirations = {
    rabies: vaccinationDueDate(record, "rabies"),
    dhpp: vaccinationDueDate(record, "dhpp"),
    bordetella: vaccinationDueDate(record, "bordetella"),
  };
  if (!Object.values(vaccinationDates).some(Boolean) && !Object.values(expirations).some(Boolean)) return "";
  const today = new Date(\`\${String(asOfDate || todayDate()).slice(0, 10)}T00:00:00\`);
  return Object.keys(expirations).every((key) => vaccinationDates[key] && expirations[key] && expirations[key] >= today) ? "ok" : "incomplete";
}

function vaccinationStatusInfo(record = {}, options = {}) {
  const records = arrayValue(record.vaccinationRecords);
  const asOfDate = String(options.asOfDate || todayDate()).slice(0, 10);
  const today = new Date(\`\${asOfDate}T00:00:00\`);
  const hasVaccinationRecords = records.length > 0;
  const legacyDateStatus = legacyVaccinationDateStatus(record, asOfDate);
  if (legacyDateStatus === "ok") {
    return { label: "Vaccines OK", customerLabel: "Vaccines on file", className: "is-vaccine-ok", customerClassName: "is-vaccine-ok" };
  }
  const requiredVaccines = ["rabies", "dhpp", "bordetella"];
  const currentRecordVaccines = new Set();
  records.forEach((vaccination) => {
    const descriptor = String(vaccination.vaccineType || vaccination.vaccine || vaccination.name || vaccination.label || vaccination.fileName || "").toLowerCase();
    const expiry = vaccinationExpiryDate(vaccination);
    if (!expiry || expiry < today) return;
    requiredVaccines.forEach((vaccine) => {
      const matches = vaccine === "dhpp"
        ? /(dhpp|distemper|da2pp|dapp)/.test(descriptor)
        : descriptor.includes(vaccine);
      if (matches) currentRecordVaccines.add(vaccine);
    });
  });
  if (requiredVaccines.every((vaccine) => currentRecordVaccines.has(vaccine))) {
    return { label: "Vaccines OK", customerLabel: "Vaccines on file", className: "is-vaccine-ok", customerClassName: "is-vaccine-ok" };
  }
  if (hasVaccinationRecords || legacyDateStatus === "incomplete") {
    return { label: "Vaccines Incomplete", customerLabel: "Vaccines need review", className: "is-vaccine-expired", customerClassName: "is-vaccine-needed" };
  }
  const hasLegacyDates = Boolean(record.dhppDate || record.dhppVaccinationDate || record.lastDhppVaccination || record.rabiesDate || record.rabiesVaccinationDate || record.lastRabiesVaccination || record.bordetellaDate || record.bordetellaVaccinationDate || record.lastBordetellaVaccination || record.vaccinationFiles);
  if (hasLegacyDates) return { label: "Vaccines Incomplete", customerLabel: "Vaccines need review", className: "is-vaccine-expired", customerClassName: "is-vaccine-needed" };
  return { label: "No Vaccines on File", customerLabel: "Vaccines needed", className: "is-vaccine-needed", customerClassName: "is-vaccine-needed" };
}

function vaccinationStatusBadgeHtml(record = {}, options = {}) {
  const info = vaccinationStatusInfo(record);
  const label = options.customer ? info.customerLabel : info.label;
  const className = options.customer ? info.customerClassName || info.className : info.className;
  return statusChipHtml(label, \`vaccination-status-chip \${className}\`);
}


// Extracted to js/customer.js: vaccinationStatusInfo


// Extracted to js/customer.js: vaccinationStatusBadgeHtml


// Extracted to js/customer.js: customerFacingVaccineStatus


// Extracted to js/customer.js: vaccinationExpiresSoon


// Extracted to js/customer.js: dogAgeText


// Extracted to js/customer.js: boardingRecordMatchesCustomerDog


// Extracted to js/customer.js: activeCustomerStayForDog


// Extracted to js/customer.js: customerDogSummaryCardHtml


// Extracted to js/customer.js: customerDogDashboardCardHtml


// Extracted to js/customer.js: customerDogWelcomeHtml


// Extracted to js/customer.js: renderCustomerRequests


// Extracted to js/customer.js: customerCanEditStayRequestStatus


// Extracted to js/customer.js: customerRequestEntries


// Extracted to js/customer.js: customerRequestFingerprint


function uniqueCustomerRequestEntries(entries = []) {
  return uniqueBoardingStayEntries(entries.map(({ record, stay }) => boardingStayEntryForRecord(record, stay)));
}

function uniqueCustomerRequestRecords(records = []) {
  const seen = new Set();
  return records.filter((record) => {
    const key = customerRequestFingerprint(record);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Extracted to js/customer.js: customerRequestTimelineHtml


var CUSTOMER_PREMIUM_STAY_UPGRADE_LABEL = "Upgrade Stay";
var CUSTOMER_PREMIUM_STAY_UPGRADE_DESCRIPTION = "Upgrade your dog's stay with a spacious glass-front suite, larger play yards, and extra enrichment featuring obstacle courses and interactive activities.";

// Extracted to js/customer.js: customerServiceIsPremiumStayUpgrade


// Extracted to js/customer.js: customerServiceDisplayName


// Extracted to js/customer.js: customerServiceInfoText


function customerServiceInfoIconHtml(infoText = "") {
  return infoText ? \`<span class="service-info-icon" role="button" tabindex="0" aria-label="\${escapeHtml(infoText)}" title="\${escapeHtml(infoText)}" data-tooltip="\${escapeHtml(infoText)}"><img src="assets/icons/service-info-icon.png?v=20260526-info-icon-replacement" alt="" aria-hidden="true" /></span>\` : "";
}


// Extracted to js/settings.js: serviceInfoTooltipText


// Extracted to js/settings.js: serviceInfoTooltipNode


// Extracted to js/settings.js: positionServiceInfoTooltip


// Extracted to js/settings.js: showServiceInfoTooltip


// Extracted to js/settings.js: hideServiceInfoTooltip


// Extracted to js/customer.js: customerServiceOptionHtml


// Extracted to js/customer.js: customerStayProgramServices


function selectedCustomerStayProgramId() {
  const checked = document.querySelector('#customerStayProgramOptions input[name="customerStayProgram"]:checked');
  return checked?.value && checked.value !== "standard" ? checked.value : "";
}

function selectedCustomerStayProgram() {
  const id = selectedCustomerStayProgramId();
  if (!id) return null;
  return customerStayProgramServices().find((service) => service.id === id) || null;
}

// Extracted to js/customer.js: customerStayProgramSnapshot


// Extracted to js/customer.js: renderCustomerStayProgramOptions


// Extracted to js/customer.js: customerImplicitDependencyIds


// Extracted to js/customer.js: customerDependencyIds


// Extracted to js/customer.js: renderCustomerServiceOptions


function selectedCustomerDogs() {
  const dogs = [...document.querySelectorAll('#customerBookingDogList input[name="customerDogSelect"]:checked')]
    .map((input) => customerDogsForCurrentUser().find((dog) => dog.id === input.value))
    .filter((dog) => dog && !dog.removed);
  return uniqueCustomerBookingDogs(dogs);
}

// Extracted to js/customer.js: renderCustomerCrateShareOptions


// Extracted to js/customer.js: customerBookingSelectionKey


function uniqueCustomerBookingDogs(dogs = []) {
  const seen = new Set();
  return dogs.filter((dog) => {
    const key = customerBookingSelectionKey(dog);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Extracted to js/customer.js: customerBookingDogIdentityTokens


// Extracted to js/customer.js: customerBookingDogMatchesRecord


// Extracted to js/customer.js: customerBookingServiceKey


function existingCustomerBookingEntryForDog(dog = {}, estimate = {}, options = {}) {
  const records = consolidatedBoardingDogRecords(readRecords("boardingDog")
    .filter((record) => !record.removed && (record.customerRequest || (record.stays || []).length))
    .filter((record) => currentRole() === "admin" || boardingDogVisibleToCustomer(record)));
  return uniqueBoardingStayEntries(boardingStayEntries(records)).find(({ record, stay, status }) => {
    if (options.editingRecordId && (record.id === options.editingRecordId || (record.sourceRecordIds || []).includes(options.editingRecordId))) return false;
    if (!customerBookingDogMatchesRecord(dog, record)) return false;
    if (["Cancelled", "Checked Out"].includes(status)) return false;
    if (String(stay.dropoffTime || "") !== String(estimate.dropoffTime || "")) return false;
    const stayPickup = isServiceRequestStay(record, stay) || estimate.isServiceRequest ? "" : stay.pickupTime || "";
    if (String(stayPickup) !== String(estimate.pickupTime || "")) return false;
    return true;
  }) || null;
}

// Extracted to js/customer.js: customerBookingStableId


function customerDogSelectionErrorMessage(count = 0) {
  const isServiceRequest = $("#customerRequestMode")?.value === "service";
  if (count <= 0) return isServiceRequest ? "Select at least one dog for the service request." : "Select at least one dog for the boarding request.";
  if (count > BOARDING_MAX_DOGS_PER_REQUEST) return "Select up to 4 dogs for one request. Please submit a second request for additional dogs.";
  return "";
}

function validateCustomerDogSelection(options = {}) {
  const selected = selectedCustomerDogs();
  const error = $("#customerDogSelectionError");
  const section = $(".customer-dog-selection-step");
  const message = customerDogSelectionErrorMessage(selected.length);
  const valid = !message;
  if (error) error.textContent = message;
  if (error) error.hidden = valid;
  const requestButton = $("#requestBoardingButton");
  if (requestButton) requestButton.disabled = !customerDogsForCurrentUser().length || selected.length > BOARDING_MAX_DOGS_PER_REQUEST;
  section?.classList.toggle("is-invalid", !valid);
  if (!valid && options.focus !== false) {
    section?.scrollIntoView({ block: "center", behavior: "auto" });
    showToast(message);
  }
  return valid;
}

function resetCustomerDogForm() {
  $("#customerDogForm").reset();
  syncDogShowRegistrationForm($("#customerDogForm"), {});
  if (typeof syncCustomerVaccinationDateConstraints === "function") syncCustomerVaccinationDateConstraints($("#customerDogForm"));
  $("#customerDogId").value = "";
  $("#saveCustomerDogButton").textContent = "Save Dog";
  $("#customerDogFormTitle").textContent = "Add Dog";
  fillCustomerDefaults();
  syncAkcBreedControl($("#customerDogForm"), "");
  resetSelectedDogPhoto("customer", {});
  if (typeof setCustomerDogWizardStep === "function") setCustomerDogWizardStep("profile");
}

function restoreCustomerDogFormHome() {
  const formEl = $("#customerDogForm");
  const home = $("#customerDogFormHome");
  if (formEl) formEl.hidden = true;
  if (formEl && home && formEl.parentElement !== home) home.appendChild(formEl);
  const dialog = $("#detailDialog");
  dialog?.classList.remove("is-customer-dog-editor", "has-backdrop-close");
  if (dialog) delete dialog.dataset.backdropClose;
  if (typeof renderCustomerDogs === "function") renderCustomerDogs();
}

function closeCustomerDogModal() {
  restoreCustomerDogFormHome();
  if ($("#detailDialog")?.open) $("#detailDialog").close();
}

// Extracted to js/customer.js: openCustomerDogModal


// Extracted to js/customer.js: openCustomerDogInline


// Extracted to js/customer.js: openCustomerDog


// Extracted to js/customer.js: openCustomerDogRemoveConfirm


async function removeCustomerDogById(id = "") {
  const record = readRecords("customerDog").find((item) => item.id === id);
  if (!record) return null;
  const updated = upsertRecord("customerDog", { ...record, removed: true, removedAt: new Date().toISOString() });
  await sendPayload(updated);
  if ($("#customerDogId")?.value === record.id) {
    resetCustomerDogForm();
    closeCustomerDogModal();
  }
  renderCustomerDogs();
  renderCustomerFiles();
  renderBoardingDogs();
  return updated;
}

function resetCustomerBookingForm() {
  const formEl = $("#customerBookingForm");
  formEl.reset();
  clearCustomerBookingTimeErrors(formEl);
  $("#editingCustomerRequestId").value = "";
  $("#editingCustomerStayId").value = "";
  $("#customerRequestMode").value = "boarding";
  if (typeof setCustomerRequestActionMode === "function") setCustomerRequestActionMode("boarding");
  $("#customerBookingFormTitle").textContent = "Request Boarding";
  $("#customerBookingFormHelp").textContent = "Choose dog(s), requested time, and optional services.";
  setCustomerBookingTimeCopy("boarding");
  $("#requestBoardingButton").textContent = "Review Request";
  pendingCustomerBooking = null;
  customerBookingSubmitInProgress = false;
  if (typeof clearCustomerSignaturePad === "function") clearCustomerSignaturePad();
  if ($("#customerAgreementElectronicConsent")) $("#customerAgreementElectronicConsent").checked = false;
  if ($("#customerAgreementAccepted")) $("#customerAgreementAccepted").checked = false;
  if ($("#customerAgreementArbitrationAccepted")) $("#customerAgreementArbitrationAccepted").checked = false;
  if (typeof syncCustomerAgreementTreatmentAmount === "function") syncCustomerAgreementTreatmentAmount();
  if (typeof syncCustomerAgreementSignatureName === "function") syncCustomerAgreementSignatureName();
  if ($("#confirmBookingRequestButton")) $("#confirmBookingRequestButton").disabled = false;
  $("#bookingConfirmDialog")?.close();
  formEl.hidden = true;
  formEl.scrollTop = 0;
  renderCustomerDogs();
  renderCustomerStayProgramOptions();
  renderCustomerServiceOptions();
  renderCustomerBookingAvailabilityMessages();
  if (typeof setCustomerBookingWizardStep === "function") setCustomerBookingWizardStep("pets");
  updateCustomerEstimate();
  if (typeof updateCustomerStickyBookNow === "function") updateCustomerStickyBookNow();
}

// Extracted to js/customer.js: openCustomerBookingModal


function editCustomerRequest(record, stayId = "") {
  if (!record) return;
  const displayRecord = boardingDogWithStayStatus(record);
  switchPage("customerRequestsPage");
  resetCustomerBookingForm();
  $("#customerBookingForm").hidden = false;
  const stay = boardingStayByReference(displayRecord, stayId) || displayRecord.stays?.[0] || {};
  const status = boardingStayDisplayStatus(displayRecord, stay);
  if (!customerCanEditStayRequestStatus(status)) {
    $("#customerBookingForm").hidden = true;
    showToast("This stay is already active. Ask staff to change an active kennel stay.");
    return;
  }
  const mode = isServiceRequestStay(displayRecord, stay) ? "service" : "boarding";
  $("#editingCustomerRequestId").value = displayRecord.id;
  $("#editingCustomerStayId").value = stay.id || "";
  $("#customerRequestMode").value = mode;
  if (typeof setCustomerRequestActionMode === "function") setCustomerRequestActionMode(mode);
  setCustomerBookingTimeCopy(mode);
  const bookingForm = $("#customerBookingForm");
  formFieldByName(bookingForm, "dropoffTime").value = stay.dropoffTime?.slice(0, 16) || "";
  formFieldByName(bookingForm, "pickupTime").value = mode === "service" ? "" : stay.pickupTime?.slice(0, 16) || "";
  formFieldByName(bookingForm, "requestNotes").value = stay.stayNotes || "";
  clearCustomerBookingTimeErrors(bookingForm);
  const dog = customerDogsForCurrentUser().find((item) => {
    if (item.sourceBoardingDogId && item.sourceBoardingDogId === displayRecord.id) return true;
    return item.dogName === displayRecord.dogName && normalizeEmail(item.ownerEmail || item.customerEmail) === normalizeEmail(displayRecord.ownerEmail || displayRecord.customerEmail);
  });
  if (dog) {
    const checkbox = [...document.querySelectorAll('#customerBookingDogList input[name="customerDogSelect"]')].find((input) => input.value === dog.id);
    if (checkbox) checkbox.checked = true;
  }
  renderCustomerStayProgramOptions();
  const stayProgramId = stay.stayProgramId || stay.pricingSnapshot?.stayProgramId || "";
  $("#customerBookingForm").querySelectorAll('input[name="customerStayProgram"]').forEach((input) => {
    input.checked = stayProgramId ? input.value === stayProgramId : input.value === "standard";
  });
  renderCustomerCrateShareOptions();
  const sharedCrateInput = $("#customerSharedCrateRequested");
  if (sharedCrateInput && stay.pricingSnapshot) sharedCrateInput.checked = Boolean(stay.pricingSnapshot.sharedCrateRequested);
  const serviceQuantities = new Map(arrayValue(stay.requests).map((item) => {
    if (typeof item === "object") return [item.id || item.serviceId || item.serviceName, Number(item.quantity || 1)];
    const cleaned = String(item || "").replace(/\\s+requested$/i, "").trim();
    const match = cleaned.match(/^(.*?)\\s+x(\\d+)$/);
    return [match ? match[1].trim() : cleaned, match ? Number(match[2]) : 1];
  }));
  const applyServiceQuantities = () => {
    const selectedDog = dog || selectedCustomerDogs()[0] || {};
    const serviceFieldName = customerServiceFieldNameForDog(selectedDog);
    $("#customerBookingForm").querySelectorAll(\`input[name="\${serviceFieldName}"]\`).forEach((input) => {
      const service = readRecords("service").find((item) => item.id === input.value);
      const quantity = serviceQuantities.get(service?.id) || serviceQuantities.get(service?.serviceName);
      input.checked = Boolean(quantity);
      const quantityInput = formFieldByName($("#customerBookingForm"), customerServiceQuantityFieldName(input.value, selectedDog));
      if (quantityInput) {
        quantityInput.value = String(quantity || 1);
        quantityInput.disabled = !input.checked;
      }
    });
  };
  renderCustomerServiceOptions();
  applyServiceQuantities();
  renderCustomerServiceOptions();
  applyServiceQuantities();
  $("#requestBoardingButton").textContent = "Review Updates";
  $("#customerBookingFormTitle").textContent = "Update Request";
  $("#customerBookingFormHelp").textContent = mode === "service" ? "Update service time, requested services, or notes." : "Update boarding time, requested services, or notes.";
  renderCustomerBookingAvailabilityMessages();
  if (typeof setCustomerBookingWizardStep === "function") setCustomerBookingWizardStep("pets");
  updateCustomerEstimate();
}

// Extracted to js/boarding.js: boardingDays


function isDayCareStay(dropoffTime, pickupTime) {
  if (!dropoffTime || !pickupTime) return false;
  const drop = new Date(dropoffTime);
  const pick = new Date(pickupTime);
  if (pick <= drop) return false;
  return drop.getFullYear() === pick.getFullYear() && drop.getMonth() === pick.getMonth() && drop.getDate() === pick.getDate();
}

// Extracted to js/boarding.js: boardingBillingLabel


// Extracted to js/customer.js: customerEstimateDetails


// Extracted to js/boarding.js: boardingPricingServiceForCustomer


function customerEstimateBlockingErrors(estimate = {}) {
  return [...new Set(arrayValue(estimate.pricingErrors).filter(Boolean))];
}

function customerEstimateErrorsHtml(estimate = {}) {
  const errors = customerEstimateBlockingErrors(estimate);
  if (!errors.length) return "";
  const hasPricingSetupError = errors.some((error) => !/^Select at least one service/i.test(error));
  return \`<article class="operation-availability-card is-warning"><strong>Request cannot be submitted yet.</strong><ul class="compact-reason-list">\${errors.map((error) => \`<li>\${escapeHtml(error)}</li>\`).join("")}</ul>\${hasPricingSetupError ? "<p>Boarding pricing is not configured yet. Please contact staff.</p>" : ""}</article>\`;
}

function updateCustomerEstimate() {
  if (!$("#customerEstimate")) return;
  const estimate = customerEstimateDetails();
  renderCustomerBookingAvailabilityMessages();
  const pricingErrors = customerEstimateBlockingErrors(estimate);
  const pricingErrorHtml = pricingErrors.length ? customerEstimateErrorsHtml(estimate) : "";
  const dogSummary = estimate.dogs.length ? \`<div class="estimate-line"><span>Dog\${estimate.dogs.length === 1 ? "" : "s"}</span><span>\${escapeHtml(estimate.dogs.map((dog) => dog.dogName || "Dog").join(", "))}</span></div>\` : "";
  const staySummary = estimate.dropoffTime ? \`<div class="estimate-line"><span>\${estimate.isServiceRequest ? "Requested time" : "Drop-off"}</span><span>\${escapeHtml(formatDateTime(estimate.dropoffTime))}</span></div>\${!estimate.isServiceRequest && estimate.pickupTime ? \`<div class="estimate-line"><span>Pick-up</span><span>\${escapeHtml(formatDateTime(estimate.pickupTime))}</span></div>\` : ""}\` : "";
  const boardingLine = estimate.isServiceRequest ? "" : estimate.boardingLines.map((line) => \`<div class="estimate-line \${line.pricingError ? "muted-estimate-line" : ""}"><span>\${escapeHtml(line.dogName)} - \${escapeHtml(boardingLineDisplayLabel(line))}</span><span>\${line.pricingError ? escapeHtml(line.pricingError) : \`\${Number(line.days || 0)} x \${money(line.rate)} = \${money(line.total)}\`}</span></div>\`).join("");
  const serviceLine = estimate.services.length
    ? estimate.services.map((service) => \`<div class="estimate-line \${service.pricingError ? "muted-estimate-line" : ""}"><span>\${escapeHtml(service.dogName || "Dog")} - \${escapeHtml(customerServiceDisplayName(service))}</span><span>\${service.pricingError ? escapeHtml(service.pricingError) : \`\${Number(service.quantity || 1)} x \${money(servicePriceValue(service))} = \${money(service.lineTotal)}\`}</span></div>\`).join("")
    : \`<div class="estimate-line muted-estimate-line"><span>Add-ons</span><span>None selected</span></div>\`;
  $("#customerEstimate").innerHTML = estimate.dogs.length
    ? \`<div class="estimate-heading"><strong>Reservation Summary</strong><span>Final approval comes from staff</span></div>\${pricingErrorHtml}\${dogSummary}\${staySummary}\${estimate.isServiceRequest ? "" : \`<h4>Boarding</h4><strong>\${escapeHtml(boardingBillingLabel(estimate))}</strong>\${boardingLine || \`<div class="estimate-line muted-estimate-line"><span>Boarding subtotal</span><span>Choose dates to estimate</span></div>\`}\`}<h4>\${estimate.isServiceRequest ? "Requested Services" : "Add-ons"}</h4>\${serviceLine}<div class="estimate-total"><strong>\${pricingErrors.length ? "Estimated total unavailable" : "Estimated total"}</strong><span>\${pricingErrors.length ? "Needs staff pricing" : money(estimate.total)}</span></div>\`
    : "Select dog(s), dates, and services to see an estimate.";
  if (typeof renderCustomerAgreementPanel === "function") renderCustomerAgreementPanel(estimate);
  if (typeof updateCustomerStickyBookNow === "function") updateCustomerStickyBookNow();
}

function showBookingConfirmDialog(estimate) {
  const dogSelectionMessage = customerDogSelectionErrorMessage(uniqueCustomerBookingDogs(estimate.dogs || []).length);
  if (dogSelectionMessage) {
    showToast(dogSelectionMessage);
    return;
  }
  const pricingErrors = customerEstimateBlockingErrors(estimate);
  if (pricingErrors.length) {
    showDetailDialog("Request Needs Staff Pricing", customerEstimateErrorsHtml(estimate));
    return;
  }
  if (!customerBookingEstimateAvailabilityValid(estimate)) {
    showToast("Choose a customer request time inside the kennel hours.");
    renderCustomerBookingAvailabilityMessages();
    return;
  }
  if (typeof validateCustomerAgreementForBooking === "function" && !validateCustomerAgreementForBooking(estimate)) return;
  pendingCustomerBooking = { ...estimate, dogs: uniqueCustomerBookingDogs(estimate.dogs), submissionId: uid("customerBooking"), requestGroupId: estimate.requestGroupId || uid("requestGroup") };
  customerBookingSubmitInProgress = false;
  if ($("#confirmBookingRequestButton")) $("#confirmBookingRequestButton").disabled = false;
  const dogList = pendingCustomerBooking.dogs.map((dog) => {
    const line = pendingCustomerBooking.boardingLines.find((item) => item.dogKey === boardingPricingDogKey(dog)) || {};
    const rateText = pendingCustomerBooking.isServiceRequest ? "" : \` - \${escapeHtml(boardingLineDisplayLabel(line))} at \${money(line.rate || 0)}\`;
    return \`<li>\${escapeHtml(dog.dogName)}\${dog.breedDescription ? \` (\${escapeHtml(dog.breedDescription)})\` : ""}\${rateText}</li>\`;
  }).join("");
  const serviceList = pendingCustomerBooking.services.length
    ? pendingCustomerBooking.services.map((service) => {
      const quantity = Number(service.quantity || 1);
      const unitPrice = servicePriceValue(service);
      return \`<li>\${escapeHtml(service.dogName || "Dog")}: \${escapeHtml(customerServiceDisplayName(service))} - \${quantity} x \${money(unitPrice)}\${service.unit ? \` \${escapeHtml(service.unit)}\` : ""} = \${money(service.lineTotal)}</li>\`;
    }).join("")
    : "<li>No added services selected</li>";
  const availabilityHtml = customerBookingAvailabilityMessagesHtml(customerBookingEstimateAvailabilityChecks(pendingCustomerBooking));
  $("#bookingConfirmBody").innerHTML = \`
    <div class="booking-summary">
      <div><strong>Dog(s)</strong><ul>\${dogList}</ul></div>
      <div><strong>\${pendingCustomerBooking.isServiceRequest ? "Requested time" : "Stay"}</strong><p>\${formatDateTime(pendingCustomerBooking.dropoffTime)}\${pendingCustomerBooking.isServiceRequest ? "" : \` to \${formatDateTime(pendingCustomerBooking.pickupTime)}\`}</p>\${pendingCustomerBooking.isServiceRequest ? "" : \`<p>\${boardingBillingLabel(pendingCustomerBooking)}\${pendingCustomerBooking.sharedCrateRequested ? " with shared-crate member pricing requested" : ""}</p><p>Boarding subtotal: \${money(pendingCustomerBooking.boardingCost)}</p>\`}</div>
      \${availabilityHtml ? \`<div class="operation-confirm-notices">\${availabilityHtml}</div>\` : ""}
      <div><strong>\${pendingCustomerBooking.isServiceRequest ? "Requested Services" : "Services"}</strong><ul>\${serviceList}</ul></div>
      \${typeof customerAgreementAppliesToEstimate === "function" && customerAgreementAppliesToEstimate(pendingCustomerBooking) ? \`<div><strong>Agreement</strong><p>\${typeof customerCurrentBoardingAgreement === "function" && customerCurrentBoardingAgreement() ? "Current signed agreement on file." : "Signed agreement will be saved with this request."}</p></div>\` : ""}
      <div class="estimate-total"><strong>Estimated total</strong><span>\${money(pendingCustomerBooking.total)}</span></div>
      \${pendingCustomerBooking.requestNotes ? \`<div><strong>Notes</strong><p>\${escapeHtml(pendingCustomerBooking.requestNotes)}</p></div>\` : ""}
    </div>
  \`;
  $("#bookingConfirmDialog").showModal();
  pushAppSurfaceHistory("booking-confirm-dialog");
}

// Extracted to js/customer.js: submitPendingCustomerBooking


var servicePricingFilters = [
  { key: "all", label: "All Prices" },
  { key: "member", label: "Member Pricing" },
  { key: "regular", label: "Regular Price (Non-Member)" },
];

// Extracted to js/settings.js: servicePricingFilterLabel


// Extracted to js/settings.js: serviceMatchesPricingFilter


// Extracted to js/settings.js: setServicePricingFilter


// Extracted to js/settings.js: serviceEmptyStateText


// Extracted to js/settings.js: renderServicePricingTabs


// Extracted to js/settings.js: renderServices


// Extracted to js/settings.js: openService


// Extracted to js/settings.js: closeServiceModal


// Extracted to js/settings.js: serviceRemoveConfirmHtml


// Extracted to js/settings.js: openServiceRemoveConfirm


async function toggleRecordCompletion(type, id) {
  const record = readRecords(type).find((item) => item.id === id);
  if (!record) return;
  const nextCompleted = !record.completed;
  const updated = upsertRecord(type, {
    ...record,
    status: nextCompleted ? "Completed" : "Active",
    completed: nextCompleted,
    completedAt: nextCompleted ? new Date().toISOString() : "",
    completedBy: nextCompleted ? helperName.value || "Owner" : "",
  });
  await sendPayload(updated);
  if (type === "request") renderRequests();
  if (type === "maintenance") renderMaintenance();
  showToast(nextCompleted ? "Moved to completed history." : "Moved back to active list.");
}

function renderSharedRecords() {
  applyAppBranding();
  renderNotifications();
  updateTimeDisplays();
  renderGlobalSearchResults();
}

function scheduleBoardingPageRecordsRender() {
  if (scheduleBoardingPageRecordsRender.frame) window.cancelAnimationFrame(scheduleBoardingPageRecordsRender.frame);
  setPageActivityProgress("boardingDogsPage", 16, "Loading boarding dogs");
  scheduleBoardingPageRecordsRender.frame = window.requestAnimationFrame(() => {
    scheduleBoardingPageRecordsRender.frame = null;
    if (activePageId() !== "boardingDogsPage") return;
    renderBoardingDogs();
    scheduleBoardingRequestsLazyRender();
  });
}

function scheduleRender(options = {}) {
  if (renderDebounceOptions) {
    renderDebounceOptions = {
      ...renderDebounceOptions,
      ...options,
      activeOnly: renderDebounceOptions.activeOnly !== false && options.activeOnly !== false,
    };
  } else {
    renderDebounceOptions = { ...options };
  }
  if (renderDebounceTimer) return;
  renderDebounceTimer = window.setTimeout(() => {
    const opts = renderDebounceOptions || {};
    renderDebounceOptions = null;
    renderDebounceTimer = null;
    renderAllRecords(opts);
  }, 80);
}

function renderActivePageRecords(pageId = activePageId()) {
  const mark = efficiencyPerfStart(\`renderActivePageRecords:\${pageId}\`);
  const renderers = {
    pedigreePage: () => window.renderPedigree?.(),
    emergencyPage: () => window.renderEmergencyProcedures?.(),
    dashboardPage: () => renderDashboard(),
    dailyPage: () => renderDailyTaskLists(),
    taskSchedulerPage: () => renderTaskScheduler(),
    dogShowPage: () => renderDogShow(),
    ourDogsPage: () => renderOwnedDogs(),
    boardingDogsPage: () => scheduleBoardingPageRecordsRender(),
    requestsPage: () => renderRequests(),
    maintenancePage: () => renderMaintenance(),
    timesheetPage: () => renderTimesheet(),
    servicesPage: () => renderServices(),
    financialsPage: () => { renderFinancials(); renderDemoSubmissions(); },
    settingsSetupPage: () => renderSettingsSetup(),
    settingsUsersPage: () => renderSettingsUsers(),
    settingsKennelLocationsPage: () => renderKennelLocations(),
    settingsHoursPage: () => renderOperationHoursSettings(),
    settingsAlertsPage: () => renderSettingsAlerts(),
    settingsAuditLogPage: () => renderAuditLog(),
    customerPage: () => renderCustomerDogs(),
    customerRequestsPage: () => renderCustomerRequests(),
    customerUpdatesPage: () => renderCustomerUpdates(),
    customerFilesPage: () => renderCustomerFiles(),
  };
  renderers[pageId]?.();
  efficiencyPerfEnd(mark);
}

function renderAllRecords(options = {}) {
  const mark = efficiencyPerfStart(options.activeOnly ? "renderAllRecords:activeOnly" : "renderAllRecords:full");
  if (options.activeOnly) {
    renderActivePageRecords();
    renderSharedRecords();
    efficiencyPerfEnd(mark);
    return;
  }
  renderDailyTaskLists();
  renderTaskScheduler();
  if (activePageId() === "dogShowPage") renderDogShow();
  renderDashboard();
  renderOwnedDogs();
  if (activePageId() === "boardingDogsPage") scheduleBoardingPageRecordsRender();
  renderRequests();
  renderMaintenance();
  renderTimesheet();
  renderServices();
  renderFinancials();
  renderSettingsSetup();
  renderSettingsUsers();
  renderKennelLocations();
  renderOperationHoursSettings();
  renderSettingsAlerts();
  renderAuditLog();
  renderCustomerDogs();
  renderCustomerRequests();
  renderCustomerUpdates();
  renderCustomerFiles();
  renderDemoSubmissions();
  renderSharedRecords();
  efficiencyPerfEnd(mark);
}

// === MODULE: SEARCH ===
// Extracted to js/search.js: globalSearchEntries


// Extracted to js/search.js: renderGlobalSearchResults


// Extracted to js/search.js: openGlobalSearchResult


// === MODULE: NOTIFICATIONS ===
// Extracted to js/notifications.js: currentUserNotificationKey


// Extracted to js/notifications.js: notificationVisibleToCurrentUser


// Extracted to js/notifications.js: notificationIsRead


// Extracted to js/notifications.js: notificationSourceSnapshot


// Extracted to js/notifications.js: notificationEventDisplayLabel


// Extracted to js/notifications.js: notificationSavedTitleIsSpecific


// Extracted to js/notifications.js: notificationSavedMessageIsSpecific


// Extracted to js/notifications.js: notificationStayIdText


// Extracted to js/notifications.js: notificationDisplayTitle


// Extracted to js/notifications.js: notificationDisplayMessage


// Extracted to js/notifications.js: notificationChannelsText


// Extracted to js/notifications.js: customerStayUpdateAudienceEmails


// Extracted to js/notifications.js: notificationEventConfig


// Extracted to js/notifications.js: notificationAudienceEmails


// Extracted to js/notifications.js: createNotificationRecord


async function notifyIfNeeded(record = {}, eventName = "") {
  if (archivedOwnedDogNotificationSource(record.type, record.id, record, eventName === "careLogAdminAlertCreated")) return null;
  const config = notificationEventConfig(eventName, record);
  if (!config) return null;
  let notification = createNotificationRecord(record, eventName, config);
  renderNotifications();
  if (!supabaseClient || localTestMode) {
    return notification;
  }
  if (eventName === "customerDogFileUploaded" && record.id && arrayValue(record.notificationFileItems).length) {
    try {
      const { data, error } = await cuddleStayRequest((db) => db.rpc("queue_customer_dog_file_notification", {
        p_record_id: record.id,
        p_notification_id: notification.id,
        p_file_items: record.notificationFileItems,
      }));
      if (error) throw error;
      if (data && typeof data === "object") notification = upsertRecord("notificationLog", data);
    } catch (error) {
      // The Edge Function still has a service-role persistence fallback. Keep
      // delivery moving while retaining a useful diagnostic for staff.
      console.warn("Customer file alert could not be queued before delivery.", error);
    }
  }
  // Customer-triggered alerts are usually addressed to staff. Those records do
  // not pass the customer's notificationLog RLS check, and the edge function
  // already persists the hydrated notification with its service-role client.
  // Avoid showing a false "Save failed" message before a valid request finishes.
  if (isStaffRole() || notificationVisibleToCurrentUser(notification)) {
    try {
      await sendPayload(notification);
    } catch (error) {
      console.warn("Could not save notification before delivery.", error);
    }
  }
  try {
    const { data, error } = await withRemoteRequestTimeout(
      supabaseClient.functions.invoke("send-notification", {
        body: { eventName, recordId: record.id, notificationId: notification.id },
      }),
      "Notification delivery",
    );
    if (error) throw error;
    const emailSkipped = Boolean(data?.emailResult?.skipped);
    const emailFailed = Boolean(data?.emailResult?.failed);
    const smsRequested = (config.channels || []).some((channel) => String(channel).toLowerCase() === "sms");
    const smsSkipped = Boolean(data?.smsResult?.skipped);
    const smsFailed = Boolean(data?.smsResult?.failed);
    const deliveryStatus = emailFailed
      ? (smsRequested && !smsSkipped && !smsFailed ? "sms sent; email failed" : "failed")
      : emailSkipped
      ? (smsRequested && !smsSkipped && !smsFailed ? "sms sent; email skipped" : "skipped")
      : "sent";
    const updated = upsertRecord("notificationLog", {
      ...notification,
      deliveryStatus,
      emailResult: data?.emailResult || "",
      smsResult: data?.smsResult || "",
      sentAt: new Date().toISOString(),
    });
    if (isStaffRole()) await sendPayload(updated);
    renderNotifications();
    return updated;
  } catch (error) {
    const deliveryError = await edgeFunctionErrorMessage(error, "Notification delivery could not complete.");
    const failed = upsertRecord("notificationLog", { ...notification, deliveryStatus: "in-app only", deliveryError });
    if (isStaffRole()) await sendPayload(failed);
    renderNotifications();
    return failed;
  }
}

async function saveAndNotify(record = {}, eventName = "") {
  const saved = upsertRecord(record.type, record);
  await sendPayload(saved);
  if (eventName) await notifyIfNeeded(saved, eventName);
  return saved;
}

// Extracted to js/notifications.js: renderNotifications


// Extracted to js/notifications.js: markNotificationRead


// Extracted to js/notifications.js: markAllNotificationsRead


// Extracted to js/notifications.js: openNotification


// Extracted to js/notifications.js: emailNow


function normalizeHelperName(value = "") {
  return value.toLowerCase().replace(/^ms\\.?\\s+/, "").replace(/\\s+/g, " ").trim();
}

// === MODULE: TIMESHEET ===
// Extracted to js/timesheet.js: timesheetBelongsToCurrentUser


// Extracted to js/timesheet.js: findOpenClockInForCurrentUser


// Extracted to js/timesheet.js: syncActiveClockInFromOpenRecord


function updateTimeDisplays() {
  if (typeof timesheetBelongsToCurrentUser !== "function" || typeof syncActiveClockInFromOpenRecord !== "function") {
    $("#clockInDisplay").textContent = "Not clocked in";
    $("#clockInButton").textContent = "Clock In";
    return;
  }
  if (activeClockIn?.clockInTime && currentUser?.email) {
    const openRecord = readRecords("timesheet").find((record) => record.id === activeClockIn.id);
    if (openRecord && !timesheetBelongsToCurrentUser(openRecord)) {
      activeClockIn = "";
      localStorage.removeItem("cth-active-clock-in");
    }
  }
  if (!activeClockIn?.clockInTime) syncActiveClockInFromOpenRecord();
  $("#clockInDisplay").textContent = activeClockIn?.clockInTime ? formatDateTime(activeClockIn.clockInTime) : "Not clocked in";
  $("#clockInButton").textContent = activeClockIn?.clockInTime ? "Clock Out" : "Clock In";
}

function weekStart(date) {
  const current = new Date(date);
  const day = current.getDay();
  const diff = current.getDate() - day + (day === 0 ? -6 : 1);
  current.setDate(diff);
  current.setHours(0, 0, 0, 0);
  return current;
}

function inRange(record, start, end) {
  const date = new Date(record.clockInTime);
  return date >= start && date < end;
}

// Extracted to js/timesheet.js: timesheetDefaultRange


// Extracted to js/timesheet.js: timesheetActiveRange


// Extracted to js/timesheet.js: timesheetRecordDate


// Extracted to js/timesheet.js: timesheetRecordTime


// Extracted to js/timesheet.js: timesheetRecordInDateRange


// Extracted to js/timesheet.js: timesheetDateLabel


// Extracted to js/timesheet.js: syncTimesheetRangeUi


function sumHours(records) {
  return records.reduce((total, record) => total + Number(record.hours || 0), 0);
}

// Extracted to js/timesheet.js: renderTimesheet


// Extracted to js/timesheet.js: saveTimeEntry


// Extracted to js/timesheet.js: timesheetStaffChoices


// Extracted to js/timesheet.js: timesheetStaffOptionValue


// Extracted to js/timesheet.js: selectedTimesheetStaff


// Extracted to js/timesheet.js: syncTimesheetStaffFields


// Extracted to js/timesheet.js: timesheetEditFormHtml


// Extracted to js/timesheet.js: openTimesheetEditPopup


// Extracted to js/timesheet.js: openTimesheetDeleteConfirm


// Extracted to js/timesheet.js: removeTimesheetEntryById


function dateRangeText(start = "", end = "") {
  if (!start && !end) return "";
  if (!end || start === end) return start || end;
  return \`\${start} to \${end}\`;
}

// Extracted to js/timesheet.js: scheduleWeekStartString


// Extracted to js/timesheet.js: scheduleWeekDates


// Extracted to js/timesheet.js: setTimesheetTab


// Extracted to js/timesheet.js: renderTimesheetTabs


function staffRecordBelongsToCurrentUser(record = {}) {
  if (!currentUser) return false;
  const email = normalizeEmail(currentUser.email || helperEmail.value);
  const recordEmail = normalizeEmail(record.staffEmail || record.helperEmail || "");
  if (email && recordEmail && email === recordEmail) return true;
  const currentNames = [currentUser.name, helperName.value].filter(Boolean).map(normalizeHelperName);
  return currentNames.includes(normalizeHelperName(record.staffName || record.helperName || ""));
}

// Extracted to js/timesheet.js: staffScheduleRecords


// Extracted to js/timesheet.js: staffScheduleRecordsForWeek


// Extracted to js/timesheet.js: timeOffRequests


// Extracted to js/timesheet.js: holidaysForRange


// Extracted to js/timesheet.js: holidayForDate


function timeToMinutes(value = "") {
  const [hours = "0", minutes = "0"] = String(value).split(":");
  return Number(hours) * 60 + Number(minutes);
}

// Extracted to js/timesheet.js: shiftHours


function displayTime(value = "") {
  if (!value) return "";
  const [hourText, minuteText = "00"] = value.split(":");
  const hour = Number(hourText);
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return \`\${displayHour}:\${minuteText} \${suffix}\`;
}

// Extracted to js/timesheet.js: formatShiftTime


function staffOptionHtml(record = {}) {
  const selectedStaff = selectedTimesheetStaff({ helperName: record.staffName, helperEmail: record.staffEmail });
  return timesheetStaffChoices({ helperName: record.staffName, helperEmail: record.staffEmail }).map((staff) => {
    const value = timesheetStaffOptionValue(staff);
    const selected = value === timesheetStaffOptionValue(selectedStaff);
    return \`<option value="\${escapeHtml(value)}" data-name="\${escapeHtml(staff.name || "")}" data-email="\${escapeHtml(staff.email || "")}" \${selected ? "selected" : ""}>\${escapeHtml(staff.name || staff.email || "Staff")}</option>\`;
  }).join("");
}

function selectedStaffFromSelect(selectEl) {
  const option = selectEl?.selectedOptions?.[0];
  return {
    name: option?.dataset.name || option?.textContent || currentUser?.name || helperName.value || "Unknown staff",
    email: option?.dataset.email || option?.value || currentUser?.email || helperEmail.value || "",
  };
}

function weekIsPublished(start = scheduleWeekStartString()) {
  return readRecords("schedulePublish").some((record) => !record.removed && record.weekStart === start && record.status === "Published");
}

// Extracted to js/timesheet.js: shiftOverlaps


// Extracted to js/timesheet.js: staffTimeOffForDate


// Extracted to js/timesheet.js: scheduleWarningsForShift


// Extracted to js/timesheet.js: renderScheduleTab


// Extracted to js/timesheet.js: renderTimeOffTab


// Extracted to js/timesheet.js: renderHolidayTab


function reviewIssuesForWeek(start = scheduleWeekStartString()) {
  const dates = scheduleWeekDates(start);
  const shifts = staffScheduleRecordsForWeek(start);
  const timesheets = readRecords("timesheet").filter((record) => !record.removed && record.date >= start && record.date < addDays(start, 7));
  const issues = [];
  dates.forEach((date) => {
    if (!shifts.some((shift) => shift.date === date)) issues.push({ title: "Missing coverage", detail: \`No staff shift saved for \${date}.\`, priority: "review" });
  });
  shifts.forEach((shift) => {
    scheduleWarningsForShift(shift).forEach((warning) => issues.push({ title: \`\${shift.staffName || "Staff"} schedule warning\`, detail: warning, priority: "review" }));
    const clocked = timesheets.some((entry) => normalizeEmail(entry.helperEmail) === normalizeEmail(shift.staffEmail) && entry.date === shift.date);
    if (!clocked && shift.date <= todayDate()) issues.push({ title: "Scheduled staff has no clock record", detail: \`\${shift.staffName || "Staff"} was scheduled \${shift.date} \${formatShiftTime(shift)}.\`, priority: "review" });
  });
  timesheets.forEach((entry) => {
    if (entry.clockInTime && !entry.clockOutTime) issues.push({ title: "Open clock-in", detail: \`\${entry.helperName || "Staff"} still has an open clock-in from \${formatDateTime(entry.clockInTime)}.\`, priority: "urgent" });
    const scheduled = shifts.some((shift) => normalizeEmail(shift.staffEmail) === normalizeEmail(entry.helperEmail) && shift.date === entry.date);
    if (!scheduled) issues.push({ title: "Unscheduled clock-in", detail: \`\${entry.helperName || "Staff"} clocked in on \${entry.date} without a saved shift.\`, priority: "review" });
  });
  return issues;
}

// Extracted to js/timesheet.js: renderScheduleReviewTab


// Extracted to js/timesheet.js: scheduleShiftFormHtml


// Extracted to js/timesheet.js: openScheduleShiftPopup


// Extracted to js/timesheet.js: saveScheduleShiftFromForm


// Extracted to js/timesheet.js: timeOffRequestFormHtml


// Extracted to js/timesheet.js: openTimeOffRequestPopup


// Extracted to js/timesheet.js: saveTimeOffRequestFromForm


// Extracted to js/timesheet.js: openTimeOffReviewPopup


// Extracted to js/timesheet.js: reviewTimeOffRequest


// Extracted to js/timesheet.js: holidayFormHtml


// Extracted to js/timesheet.js: openHolidayPopup


// Extracted to js/timesheet.js: saveHolidayFromForm


// Extracted to js/timesheet.js: cancelScheduleShift


// Extracted to js/timesheet.js: publishScheduleWeek


// Extracted to js/timesheet.js: copyLastWeekSchedule


// Extracted to js/timesheet.js: currentShiftForStaff


function exportBoardingQueue() {
  const rows = readRecords("boardingDog")
    .filter((record) => !record.removed && !["Cancelled", "Checked Out"].includes(boardingDisplayStatus(record)))
    .map((record) => {
      const stay = boardingPrimaryStay(record) || {};
      const status = stay?.id ? boardingStayDisplayStatus(record, stay) : normalizeBoardingStatus(record);
      return {
        dog: record.dogName || "",
        owner: record.ownerName || "",
        phone: record.ownerPhone || "",
        status,
        kennel: status === "In Kennel" ? [stay.kennelBuilding || record.kennelBuilding, stay.kennelLocationName || record.kennelLocationName].filter(Boolean).join(" - ") : "",
        dropoff: formatDateTime(stay.dropoffTime),
        pickup: formatDateTime(stay.pickupTime),
        requests: boardingStayServicesText(stay),
      };
    });
  downloadCsv(\`boarding-queue-\${todayDate()}.csv\`, rows);
}

// Extracted to js/timesheet.js: exportTimesheet


function exportCareLogs() {
  const rows = readRecords("dailyTask")
    .filter((record) => !record.removed)
    .flatMap((record) => (record.structuredCareLogs || record.careLogs || []).map((log) => ({
      reportDate: record.date || "",
      dog: log.dogName || "",
      careType: log.careType || "",
      minutes: log.minutes || "",
      note: log.note || "",
      completedBy: log.completedBy || record.helperName || "",
      completedAt: formatDateTime(log.loggedAt || record.updatedAt || record.submittedAt),
    })));
  downloadCsv(\`care-logs-\${todayDate()}.csv\`, rows);
}

function boardingOutstandingCriticalCareTasks(record = {}, stay = {}) {
  if (!record?.id) return [];
  const recordIds = new Set([record.id, ...arrayValue(record.sourceRecordIds)].filter(Boolean).map(String));
  const stayId = String(stay.id || "");
  const requestCode = String(stay.requestCode || record.requestCode || "");
  const now = new Date();
  const today = todayDate();
  const currentTime = now.toTimeString().slice(0, 5);
  const criticalTypes = new Set(["medication", "feeding note", "feeding", "feed"]);

  return readRecords("scheduledCareTask")
    .filter((task) => {
      if (task.removed || ["Completed", "Cancelled"].includes(task.status)) return false;
      if (task.dogType !== "boardingDog" || !recordIds.has(String(task.dogId || task.sourceDogId || ""))) return false;
      const activity = String(task.activityType || task.title || "").toLowerCase().trim();
      if (!criticalTypes.has(activity)) return false;
      if (task.boardingStayId && stayId && String(task.boardingStayId) !== stayId) return false;
      if (task.boardingRequestCode && requestCode && String(task.boardingRequestCode) !== requestCode) return false;
      const taskDate = dateOnly(task.date || "");
      if (!taskDate || taskDate > today) return false;
      if (taskDate === today && task.startTime && String(task.startTime).slice(0, 5) > currentTime) return false;
      return true;
    })
    .sort((left, right) => String(left.date || "").localeCompare(String(right.date || "")) || String(left.startTime || "").localeCompare(String(right.startTime || "")));
}

function showOutstandingCriticalCareBlock(record = {}, tasks = [], transitionLabel = "continue") {
  showDetailDialog(
    "Outstanding Care Must Be Resolved",
    \`<p>\${escapeHtml(record.dogName || "This dog")} cannot \${escapeHtml(transitionLabel)} while due medication or feeding tasks remain open.</p><ul class="compact-reason-list">\${tasks.map((task) => \`<li>\${escapeHtml(task.activityType || task.title || "Care task")} — \${escapeHtml(formatDateOnly(task.date || "") || task.date || "Due")} \${escapeHtml(displayTime(task.startTime || ""))}</li>\`).join("")}</ul><p>Complete and log each task, or have an admin correct/cancel it with an audit note.</p>\`,
  );
}

function initEvents() {
  syncMobileReviewSections();
  $("#boardingRequestsDetails")?.addEventListener("toggle", rememberBoardingRequestsDetailsState);
  window.addEventListener("resize", () => {
    syncMobileReviewSections();
    if (typeof syncBoardingRosterLayoutForViewport === "function") syncBoardingRosterLayoutForViewport();
    if (typeof resetDailyTaskTabPointerDrag === "function") resetDailyTaskTabPointerDrag();
    if (typeof renderDailyTaskTabs === "function") renderDailyTaskTabs();
    if (typeof setDailyTaskTab === "function" && typeof dailyTaskTab !== "undefined") setDailyTaskTab(dailyTaskTab);
    positionServiceInfoTooltip();
  });
  window.addEventListener("scroll", () => {
    lastUserScrollAt = Date.now();
    positionServiceInfoTooltip();
  }, { passive: true });
  document.addEventListener("scroll", () => positionServiceInfoTooltip(), { capture: true, passive: true });
  window.addEventListener("pageshow", (event) => {
    scheduleAppResumeRecovery(event.persisted ? "pageshow-bfcache" : "pageshow");
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      flushHiddenTabRemoteRender();
      scheduleAppResumeRecovery("visibility");
    }
  });
  window.addEventListener("focus", () => scheduleAppResumeRecovery("focus"));
  window.addEventListener("online", () => scheduleAppResumeRecovery("online"));
  window.addEventListener("popstate", handleAppHistoryPopState);
  window.addEventListener("hashchange", () => {
    if (appHistoryNavigationInProgress) return;
    const pageId = pageIdFromHash();
    if (pageId && pageId !== activePageId()) switchPage(pageId, { history: "none" });
  });
  $("#mobileBottomNav").addEventListener("click", (event) => {
    const button = event.target.closest(".mobile-bottom-nav-button");
    if (!button || button.disabled) return;
    if (button.id === "mobileMoreButton") {
      setMobileMoreOpen($("#mobileMoreSheet")?.hidden);
      return;
    }
    if (button.dataset.page) switchPage(button.dataset.page, { history: "push" });
  });
  $("#mobileMoreMenuList").addEventListener("click", (event) => {
    const themeButton = event.target.closest("[data-theme-option]");
    if (themeButton) return;
    const button = event.target.closest(".mobile-more-menu-item[data-page], .mobile-more-item[data-page]");
    if (!button) return;
    switchPage(button.dataset.page, { history: "push" });
  });
  $("#mobileMoreBackdrop").addEventListener("click", () => closeAppSurfaceFromUi("mobile-more", () => setMobileMoreOpen(false)));
  $("#mobileMoreCloseButton").addEventListener("click", () => closeAppSurfaceFromUi("mobile-more", () => setMobileMoreOpen(false)));
  $("#globalQuickSearch")?.addEventListener("input", renderGlobalSearchResults);
  $("#globalSearchResults")?.addEventListener("click", (event) => {
    const button = event.target.closest(".global-search-result");
    if (button) openGlobalSearchResult(button);
  });
  if (typeof setupTaskSchedulerEventListeners === "function") setupTaskSchedulerEventListeners();
  if (typeof setupDogShowEventListeners === "function") setupDogShowEventListeners();
  $("#exportBoardingQueueButton")?.addEventListener("click", exportBoardingQueue);
  $("#exportTimesheetButton")?.addEventListener("click", (...args) => exportTimesheet(...args));
  $("#viewTimesheetButton")?.addEventListener("click", (...args) => openTimesheetViewPopup(...args));
  $("#applyTimesheetDateFilterButton")?.addEventListener("click", () => {
    const start = dateOnly($("#timesheetStartDate")?.value);
    const end = dateOnly($("#timesheetEndDate")?.value);
    if (!start && !end) {
      timesheetFilterStart = "";
      timesheetFilterEnd = "";
    } else {
      timesheetFilterStart = start || end;
      timesheetFilterEnd = end || start;
    }
    renderTimesheet();
  });
  $("#resetTimesheetDateFilterButton")?.addEventListener("click", () => {
    timesheetFilterStart = "";
    timesheetFilterEnd = "";
    renderTimesheet();
  });
  $("#applyPayrollDateFilterButton")?.addEventListener("click", () => {
    const start = dateOnly($("#payrollStartDate")?.value);
    const end = dateOnly($("#payrollEndDate")?.value);
    if (!start && !end) {
      timesheetFilterStart = "";
      timesheetFilterEnd = "";
    } else {
      timesheetFilterStart = start || end;
      timesheetFilterEnd = end || start;
    }
    renderTimesheet();
  });
  $("#resetPayrollDateFilterButton")?.addEventListener("click", () => {
    timesheetFilterStart = "";
    timesheetFilterEnd = "";
    renderTimesheet();
  });
  $("#exportCareLogsButton")?.addEventListener("click", exportCareLogs);
  document.addEventListener("pointerover", (event) => {
    const infoIcon = event.target.closest(".service-info-icon");
    if (infoIcon) showServiceInfoTooltip(infoIcon);
  });
  document.addEventListener("pointerout", (event) => {
    const infoIcon = event.target.closest(".service-info-icon");
    if (infoIcon && !infoIcon.contains(event.relatedTarget)) hideServiceInfoTooltip(infoIcon);
  });
  document.addEventListener("focusin", (event) => {
    const infoIcon = event.target.closest(".service-info-icon");
    if (infoIcon) showServiceInfoTooltip(infoIcon);
  });
  document.addEventListener("focusout", (event) => {
    const infoIcon = event.target.closest(".service-info-icon");
    if (infoIcon) hideServiceInfoTooltip(infoIcon);
  });
  document.addEventListener("click", (event) => {
    const infoIcon = event.target.closest(".service-info-icon");
    if (!infoIcon) {
      hideServiceInfoTooltip();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    infoIcon.focus();
    showServiceInfoTooltip(infoIcon);
  }, true);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMobileMoreOpen(false);
      hideServiceInfoTooltip();
    }
    const infoIcon = event.target.closest?.(".service-info-icon");
    if (infoIcon && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      showServiceInfoTooltip(infoIcon);
    }
  });
  document.addEventListener("click", (event) => {
    const themeButton = event.target.closest?.("[data-theme-option]");
    if (themeButton) handleThemeOptionClick(themeButton);
  });
  $$(".nav-button").forEach((button) => {
    button.addEventListener("click", () => switchPage(button.dataset.page, { history: "push" }));
  });
  syncNowButton.addEventListener("click", () => loadRemoteRecords({ render: true, pageId: activePageId() }));
  clearLocalCacheButton?.addEventListener("click", clearLocalAppCache);
  headerLogoutButton.addEventListener("click", clearHelper);
  $("#dashboardDate").addEventListener("change", () => {
    dashboardTimelineRequestedDate = $("#dashboardDate").value || todayDate();
    dailyTaskCompletionCountByDate.clear();
    $("#calendarNoteForm").elements.noteDate.value = dashboardTimelineRequestedDate;
    renderDashboard();
    refreshDateScopedWorkspace("dashboardPage");
  });
  $("#dashboardTaskCalendar").addEventListener("click", (event) => {
    const button = event.target.closest("[data-date]");
    if (!button) return;
    dashboardTimelineRequestedDate = button.dataset.date;
    dailyTaskCompletionCountByDate.clear();
    $("#dashboardDate").value = dashboardTimelineRequestedDate;
    $("#calendarNoteForm").elements.noteDate.value = dashboardTimelineRequestedDate;
    renderDashboard();
    refreshDateScopedWorkspace("dashboardPage");
  });
  $("#dashboardPriorityCards")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (button) openDashboardPriority(button.dataset.action || "");
  });
  $("#dashboardCards")?.addEventListener("click", (event) => {
    const card = event.target.closest('[data-action="dashboard-detail"]');
    if (!card) return;
    if (!dashboardCardVisibleToCurrentRole(card.dataset.key)) return;
    showDashboardDetail(card.dataset.key);
  });
  $("#dashboardTimeline")?.addEventListener("click", (event) => {
    const removeButton = event.target.closest('[data-action="remove-timeline-record"]');
    if (removeButton) {
      event.stopPropagation();
      if (currentRole() !== "admin") return;
      markRecordRemoved(removeButton.dataset.type, removeButton.dataset.id).then(() => {
        renderDashboard();
        renderDemoSubmissions();
        showToast("Timeline item removed.");
      });
      return;
    }
    const card = event.target.closest('[data-action="view-record"]');
    if (!card) return;
    const record = card.dataset.type === "dailyTask"
      ? dashboardDailyWorkRecordForDate(card.dataset.date || dailySubmissionDate(readRecords("dailyTask").find((item) => item.id === card.dataset.id) || {}))
      : readRecords(card.dataset.type).find((item) => item.id === card.dataset.id);
    if (record) showDetailDialog(titleForRecord(card.dataset.type, record), detailForRecord(card.dataset.type, record));
  });
  $("#dashboardAlerts")?.addEventListener("click", async (event) => {
    const missedNotesButton = event.target.closest('[data-action="open-missed-boarding-notes"]');
    if (missedNotesButton) {
      openMissedBoardingNotesPopup();
      return;
    }
    const alertPopupButton = event.target.closest('[data-action="open-dashboard-alert-popup"]');
    if (alertPopupButton) {
      openDashboardAlertPopup(alertPopupButton.dataset.alertFilter || "All");
      return;
    }
    const showAllButton = event.target.closest('[data-action="show-all-alerts"]');
    if (showAllButton) {
      dashboardShowAllAlerts = true;
      renderDashboard();
      return;
    }
    const mediaButton = event.target.closest('[data-action="view-media"]');
    if (mediaButton) return;
    const quickCareCard = event.target.closest('[data-action="dashboard-quick-care"]');
    if (quickCareCard) {
      openDashboardQuickCare(quickCareCard.dataset.dogId, quickCareCard.dataset.careType);
      return;
    }
    const medicalCard = event.target.closest('[data-action="view-medical-care"]');
    if (medicalCard) {
      openMedicalCareAlert(medicalCard.dataset.dogId);
      return;
    }
    const vaccineCard = event.target.closest('[data-action="view-vaccine-alert"]');
    if (vaccineCard) {
      openVaccineAlert(vaccineCard.dataset.dogId);
      return;
    }
    const ownerUpdateCard = event.target.closest('[data-action="view-owner-update"]');
    if (ownerUpdateCard) {
      openOwnerUpdateAlert(ownerUpdateCard.dataset.id, boardingStayReferenceFromAction(ownerUpdateCard));
      return;
    }
    const stayServiceCard = event.target.closest('[data-action="complete-stay-service"], [data-action="confirm-undo-stay-service"]');
    if (stayServiceCard) {
      const dog = boardingDogRecordForDisplay(stayServiceCard.dataset.dogId || stayServiceCard.dataset.id);
      const reference = boardingStayReferenceFromAction(stayServiceCard);
      if (stayServiceCard.dataset.action === "confirm-undo-stay-service") {
        openBoardingStayServiceUndoConfirmation(dog || {}, reference, stayServiceCard.dataset.taskId || "", stayServiceCard.dataset.taskKey || "", stayServiceCard.dataset.unitIndex || "");
        return;
      }
      const updated = await updateBoardingStayServiceTaskStatus(dog || {}, reference, stayServiceCard.dataset.taskId || "", "completed", stayServiceCard.dataset.taskKey || "", stayServiceCard.dataset.unitIndex || "");
      if (updated) showStayServiceCompletionConfirmation(updated, reference, stayServiceCard.dataset.taskId || "", stayServiceCard.dataset.taskKey || "", dashboardAlertFilter);
      return;
    }
    const card = event.target.closest('[data-action="view-alert"]');
    if (!card) return;
    const record = readRecords(card.dataset.type).find((item) => item.id === card.dataset.id);
    if (record) showDetailDialog(titleForRecord(card.dataset.type, record), detailForRecord(card.dataset.type, record), { type: card.dataset.type, id: record.id });
  });
  $("#dashboardAlertTabs")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-alert-filter]");
    if (!button) return;
    openDashboardAlertPopup(button.dataset.alertFilter);
  });
  $("#calendarNoteForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!canCreateCalendarNote()) return;
    const formEl = event.currentTarget;
    if (!validateForm(formEl)) return;
    const data = formPayload(formEl);
    const authorEmail = currentUser?.email || "";
    const author = currentUser?.name || helperName.value || "Unknown staff";
    const noteDate = data.noteDate || todayDate();
    const noteKey = calendarNoteGroupKey({
      noteDate,
      noteKind: "special",
      createdByEmail: authorEmail,
      createdBy: author,
    });
    const existing = data.id
      ? readRecords("calendarNote").find((note) => note.id === data.id)
      : readRecords("calendarNote").find((note) => !note.removed
        && calendarNoteKind(note) === "special"
        && calendarNoteGroupKey({ ...note, noteDate: calendarNoteDate(note) }) === noteKey);
    const now = new Date().toISOString();
    const noteText = data.id ? data.note : specialNoteEntryText(data.note, now);
    const existingNoteText = existing ? calendarNoteDisplayText(existing) : "";
    const payload = {
      ...existing,
      ...data,
      type: "calendarNote",
      id: existing?.id || data.id || uid("calendarNote"),
      submittedAt: existing?.submittedAt || now,
      createdBy: existing?.createdBy || author,
      createdByEmail: existing?.createdByEmail || authorEmail,
      updatedBy: author,
      updatedByEmail: authorEmail,
      noteKind: existing?.noteKind || "special",
      noteDate,
      note: data.id ? noteText : [existingNoteText, noteText].filter(Boolean).join("\\n"),
      updatedAt: now,
      removed: false,
    };
    const record = upsertRecord("calendarNote", payload);
    await sendPayload(record);
    const savedDate = noteDate;
    formEl.reset();
    formEl.elements.id.value = "";
    formEl.elements.noteDate.value = savedDate;
    formEl.elements.note.value = "";
    renderDashboardTaskCalendar();
    renderDemoSubmissions();
    showDetailDialog("Special Note Saved", \`<p>The special note has been saved for \${escapeHtml(savedDate)}.</p>\`);
  });
  $("#newCalendarNoteButton").addEventListener("click", () => {
    $("#calendarNoteForm").reset();
    $("#calendarNoteForm").elements.noteDate.value = $("#dashboardDate").value || todayDate();
  });
  $("#dailyStaffNoteForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!canCreateCalendarNote()) return;
    const formEl = event.currentTarget;
    if (!validateForm(formEl)) return;
    const data = formPayload(formEl);
    const now = new Date().toISOString();
    const noteDate = data.noteDate || currentDailyDate();
    const authorEmail = currentUser?.email || helperEmail.value || "";
    const authorName = currentUser?.name || helperName.value || "Unknown staff";
    const noteEntry = \`\${staffNoteTimePrefix(now)}- \${data.note.trim()}\`;
    const staffKey = staffNoteGroupKey({ noteDate, createdByEmail: authorEmail, createdBy: authorName });
    const existing = readRecords("calendarNote").find((note) => !note.removed
      && (note.noteKind === "staff" || note.source === "daily-staff-note")
      && staffNoteGroupKey(note) === staffKey);
    const payload = {
      ...existing,
      type: "calendarNote",
      id: existing?.id || uid("calendarNote"),
      submittedAt: existing?.submittedAt || now,
      updatedAt: now,
      noteDate,
      note: [existing?.note, noteEntry].filter(Boolean).join("\\n"),
      noteKind: "staff",
      source: "daily-staff-note",
      createdBy: existing?.createdBy || authorName,
      createdByEmail: existing?.createdByEmail || authorEmail,
      removed: false,
    };
    const record = upsertRecord("calendarNote", payload);
    await sendPayload(record);
    formEl.reset();
    formEl.elements.noteDate.value = currentDailyDate();
    renderDashboardTaskCalendar();
    renderDemoSubmissions();
    showDetailDialog("Staff Note Saved", \`<p>The note was saved for \${escapeHtml(record.noteDate)} and added to recent submissions.</p>\`);
  });
  $("#calendarNotesList").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const note = readRecords("calendarNote").find((item) => item.id === button.dataset.id);
    if (!note) return;
    if (button.dataset.action === "edit-calendar-note") {
      if (currentRole() !== "admin") return;
      setFormValues($("#calendarNoteForm"), note);
      $("#calendarNoteForm").hidden = false;
      $("#calendarNoteForm").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (button.dataset.action === "remove-calendar-note") {
      if (!canRemoveCalendarNote(note)) {
        showToast("Only admins or the staff member who created this note can remove it.");
        return;
      }
      await markRecordRemoved("calendarNote", note.id);
      renderDashboardTaskCalendar();
      renderDemoSubmissions();
      showToast("Calendar note removed.");
    }
    if (button.dataset.action === "remove-calendar-note-group") {
      const ids = (button.dataset.ids || "").split(",").filter(Boolean);
      if (!ids.length) return;
      const notes = readRecords("calendarNote").filter((item) => ids.includes(item.id));
      if (notes.some((item) => !canRemoveCalendarNote(item))) {
        showToast("Only admins or the staff member who created this note can remove it.");
        return;
      }
      await Promise.all(notes.map((item) => markRecordRemoved("calendarNote", item.id)));
      renderDashboardTaskCalendar();
      renderDemoSubmissions();
      showToast("Calendar notes removed.");
    }
  });

  $("#googleLoginButton").addEventListener("click", () => loginWithProvider("google"));
  $("#facebookLoginButton").addEventListener("click", () => loginWithProvider("facebook"));
  $("#passwordLoginForm").addEventListener("submit", loginWithPassword);
  $("#toggleLoginPasswordButton").addEventListener("click", () => {
    const passwordInput = $("#loginPasswordInput");
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    $("#toggleLoginPasswordButton").textContent = isHidden ? "Hide" : "Show";
    $("#toggleLoginPasswordButton").setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
  });
  $("#showPasswordRecoveryButton").addEventListener("click", () => {
    openPasswordRecoveryForm($("#passwordLoginForm").elements.email.value || "");
  });
  $("#showCustomerSignupButton").addEventListener("click", async () => {
    if (typeof fillCustomerDefaults !== "function" && typeof window.loadAppPageModule === "function") {
      await window.loadAppPageModule("customerPage");
    }
    $("#customerSignupForm").hidden = false;
    $("#customerSignupForm").elements.firstName.focus();
  });
  $("#cancelCustomerSignupButton")?.addEventListener("click", () => {
    $("#customerSignupForm").reset();
    $("#customerSignupForm").hidden = true;
  });
  $("#customerSignupForm").addEventListener("submit", createCustomerLogin);
  $("#sendRecoveryCodeButton").addEventListener("click", sendRecoveryCode);
  $("#passwordRecoveryForm").addEventListener("submit", completePasswordRecovery);
  $("#cancelPasswordRecoveryButton").addEventListener("click", () => {
    $("#passwordRecoveryForm").reset();
    $("#passwordRecoveryForm").hidden = true;
  });
  $("#forcePasswordChangeForm").addEventListener("submit", completeForcedPasswordChange);
  $("#passwordChangeDialog").addEventListener("cancel", (event) => {
    if (passwordChangeRequiredForUser()) event.preventDefault();
  });
  $("#signOutPasswordChangeButton").addEventListener("click", async () => {
    $("#passwordChangeDialog").close();
    await clearHelper();
  });
  $("#clearHelperButton").addEventListener("click", clearHelper);
  $("#addDailyTaskButton").addEventListener("click", addCustomTask);
  $("#addPmTaskButton").addEventListener("click", addPmCustomTask);
  $("#addCareQuickLog").addEventListener("click", addPendingCareLog);
  $("#careQuickDogId").addEventListener("change", updateCareQuickFields);
  $("#careQuickType").addEventListener("change", updateCareQuickFields);
  bindTaskFilterToggle(ensureTaskFilterToggleRow());
  $("#structuredCareLogList").addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="remove-care-log"], [data-action="edit-care-log"]');
    if (!button) return;
    if (button.dataset.action === "remove-care-log") await removeDailyCareLog(button.dataset.id);
    if (button.dataset.action === "edit-care-log") {
      const log = structuredCareLogsForDate(currentDailyDate()).find((item) => item.id === button.dataset.id);
      if (!log || !canModifyCareLog(log)) {
        showToast("Only admins or the staff member who logged this can edit it.");
        return;
      }
      showDetailDialog(\`Edit \${log.careType || "Care Log"}\`, careLogEditFormHtml(log));
    }
  });
  $("#addWeeklyTaskButton").addEventListener("click", () => addManagedTask("weekly", "#newWeeklyTaskText"));
  $("#addTuesdayTaskButton").addEventListener("click", () => addManagedTask("tuesday", "#newTuesdayTaskText"));
  $("#addMonthlyTaskButton").addEventListener("click", () => addManagedTask("monthly", "#newMonthlyTaskText"));
  form.addEventListener("click", (event) => {
    const removeTab = event.target.closest('[data-action="remove-task-tab"]');
    if (removeTab) {
      event.preventDefault();
      openTaskTabRemoveConfirm(removeTab.dataset.taskTabId);
      return;
    }
    const toggle = event.target.closest('[data-action="toggle-section"]');
    if (!toggle) return;
    const section = toggle.closest("[data-collapsible-section]");
    if (!section) return;
    section.classList.toggle("is-collapsed");
    toggle.textContent = section.classList.contains("is-collapsed") ? "Expand" : "Minimize";
  });
  $("#closeDetailDialog").addEventListener("click", () => {
    if ($("#customerDogForm")?.parentElement?.id === "customerDogPopupMount") {
      closeAppSurfaceFromUi("detail-dialog", closeCustomerDogModal);
      return;
    }
    closeAppSurfaceFromUi("detail-dialog", () => $("#detailDialog").close());
  });
  $("#detailDialog").addEventListener("cancel", (event) => {
    event.preventDefault();
    if ($("#customerDogForm")?.parentElement?.id === "customerDogPopupMount") {
      closeAppSurfaceFromUi("detail-dialog", closeCustomerDogModal);
      return;
    }
    closeAppSurfaceFromUi("detail-dialog", () => $("#detailDialog").close());
  });
  $("#detailDialog").addEventListener("click", (event) => {
    const dialog = event.currentTarget;
    if (event.target !== dialog || dialog.dataset.backdropClose !== "true") return;
    closeAppSurfaceFromUi("detail-dialog", () => dialog.close());
  });
  $("#detailDialog").addEventListener("close", restoreCustomerDogFormHome);
  $("#detailDialogBody").addEventListener("submit", async (event) => {
    const quickCareForm = event.target.closest("#dashboardQuickCareForm");
    const stayPopupForm = event.target.closest("#boardingStayPopupForm");
    const settingsPopupForm = event.target.closest("#settingsUserPopupForm");
    const ownerUpdateForm = event.target.closest("#ownerUpdatePopupForm");
    const vaccineUpdateForm = event.target.closest("#vaccineUpdateForm");
    const careLogEditForm = event.target.closest("#careLogEditForm");
    const kennelAssignmentForm = event.target.closest("#kennelAssignmentForm");
    const timesheetEditForm = event.target.closest("#timesheetEditForm");
    const scheduleShiftForm = event.target.closest("#scheduleShiftForm");
    const bulkScheduleForm = event.target.closest("#bulkScheduleForm");
    const bulkScheduleConfirmForm = event.target.closest("#bulkScheduleConfirmForm");
    const copyLastWeekConfirmForm = event.target.closest("#copyLastWeekConfirmForm");
    const copyShiftDaysForm = event.target.closest("#copyShiftDaysForm");
    const copyDayScheduleForm = event.target.closest("#copyDayScheduleForm");
    const scheduleCopyConfirmForm = event.target.closest("#scheduleCopyConfirmForm");
    const applyScheduleTemplateConfirmForm = event.target.closest("#applyScheduleTemplateConfirmForm");
    const scheduleTemplateForm = event.target.closest("#scheduleTemplateForm");
    const clockExceptionForm = event.target.closest("#clockExceptionForm");
    const timeOffRequestForm = event.target.closest("#timeOffRequestForm");
    const timeOffCancellationForm = event.target.closest("#timeOffCancellationForm");
    const holidayForm = event.target.closest("#holidayForm");
    const operationDateOverrideForm = event.target.closest("#operationDateOverrideForm");
    const taskTabForm = event.target.closest("#taskTabForm");
    const dailyTaskEditForm = event.target.closest("#dailyTaskEditForm");
    const kennelBuildingTabForm = event.target.closest("#kennelBuildingTabForm");
    const ownedDogPhotoUploadForm = event.target.closest("#ownedDogPhotoUploadForm");
    const boardingRequirementOverrideForm = event.target.closest("#boardingRequirementOverrideForm");
    const boardingCheckInForm = event.target.closest("#boardingCheckInForm");
    const boardingCheckInServiceForm = event.target.closest("#boardingCheckInServiceForm");
    const boardingDeclineRequestForm = event.target.closest("#boardingDeclineRequestForm");
    const boardingMedicalBehaviorNoteForm = event.target.closest("#boardingMedicalBehaviorNoteForm");
    const paymentMethodForm = event.target.closest("#paymentMethodForm");
    const urgentAlertForm = event.target.closest("#urgentAlertForm");
    const alertPreferenceForm = event.target.closest("#alertPreferenceForm");
    const boardingRequestFilterForm = event.target.closest("#boardingRequestFilterForm");
    const customerCancellationReasonForm = event.target.closest("#customerCancellationReasonForm");
    const handledDetailForms = [quickCareForm, stayPopupForm, settingsPopupForm, ownerUpdateForm, vaccineUpdateForm, careLogEditForm, kennelAssignmentForm, timesheetEditForm, scheduleShiftForm, bulkScheduleForm, bulkScheduleConfirmForm, copyLastWeekConfirmForm, copyShiftDaysForm, copyDayScheduleForm, scheduleCopyConfirmForm, applyScheduleTemplateConfirmForm, scheduleTemplateForm, clockExceptionForm, timeOffRequestForm, timeOffCancellationForm, holidayForm, operationDateOverrideForm, taskTabForm, dailyTaskEditForm, kennelBuildingTabForm, ownedDogPhotoUploadForm, boardingRequirementOverrideForm, boardingCheckInForm, boardingCheckInServiceForm, boardingDeclineRequestForm, boardingMedicalBehaviorNoteForm, paymentMethodForm, urgentAlertForm, alertPreferenceForm, boardingRequestFilterForm, customerCancellationReasonForm];
    if (!handledDetailForms.some(Boolean)) return;
    event.preventDefault();
    if (customerCancellationReasonForm) {
      if (!validateForm(customerCancellationReasonForm)) return;
      await submitCustomerCancellationReason(customerCancellationReasonForm);
      return;
    }
    if (boardingDeclineRequestForm) {
      if (!validateForm(boardingDeclineRequestForm)) return;
      await submitBoardingDeclineRequest(boardingDeclineRequestForm);
      return;
    }
    if (boardingRequestFilterForm) {
      saveBoardingRequestFilterFromForm(boardingRequestFilterForm);
      return;
    }
    if (urgentAlertForm) {
      const notification = await sendUrgentAlertFromForm(urgentAlertForm);
      if (notification) urgentAlertResultDialog(notification);
      return;
    }
    if (alertPreferenceForm) {
      const saved = await saveAlertPreferenceFromForm(alertPreferenceForm);
      if (saved) {
        $("#detailDialog").close();
        showToast("Alert preferences updated.");
      }
      return;
    }
    if (paymentMethodForm) {
      if (!validateForm(paymentMethodForm)) return;
      const record = boardingDogRecordForDisplay(paymentMethodForm.dataset.id);
      if (!record) return;
      const transitionOptions = {
        stayId: paymentMethodForm.dataset.stayId || "",
        requestCode: paymentMethodForm.dataset.requestCode || "",
        allowEarly: true,
      };
      transitionOptions.early = boardingTransitionIsEarly(record, "Checked Out", transitionOptions);
      const paid = {
        ...record,
        checkoutNote: paymentMethodForm.elements.checkoutNote.value.trim() || record.checkoutNote || "",
        paymentStatus: "Paid",
        paymentMethod: paymentMethodForm.elements.paymentMethod.value,
        paidAt: new Date().toISOString(),
        paidBy: currentUser?.name || helperName?.value || "",
      };
      await runPopupOperation(event.submitter || paymentMethodForm.querySelector('button[type="submit"]'), "Checking out...", async () => {
        const updated = await saveBoardingStatusTransition(paid, "Checked Out", transitionOptions);
        if (!updated) return null;
        queueBoardingLifecycleFollowUp("Boarding payment audit log", () => addAuditLog("Marked boarding invoice paid", "boardingDog", updated, (updated.dogName || "Dog") + " | " + (updated.paymentMethod || "")));
        showDetailDialog("Payment Recorded", \`<p>\${escapeHtml(updated.dogName || "Dog")} was marked paid by \${escapeHtml(updated.paymentMethod)} and checked out.</p>\`);
        return updated;
      }, "Checkout could not be completed");
      return;
    }
    if (boardingRequirementOverrideForm) {
      await runPopupOperation(
        event.submitter || boardingRequirementOverrideForm.querySelector('button[type="submit"]'),
        "Saving override...",
        () => submitBoardingRequirementOverride(boardingRequirementOverrideForm),
        "Boarding requirement override could not be saved",
      );
      return;
    }
    if (boardingCheckInForm) {
      await runPopupOperation(event.submitter || boardingCheckInForm.querySelector('button[type="submit"]'), "Checking in...", () => submitBoardingCheckIn(boardingCheckInForm), "Check-in could not be completed");
      return;
    }
    if (boardingCheckInServiceForm) {
      await submitBoardingCheckInServiceForm(boardingCheckInServiceForm);
      return;
    }
    if (boardingMedicalBehaviorNoteForm) {
      if (!validateForm(boardingMedicalBehaviorNoteForm)) return;
      const updated = await saveBoardingMedicalBehaviorNoteFromForm(boardingMedicalBehaviorNoteForm);
      if (updated) {
        showDetailDialog("Medical/Behavior Note Saved", '<p>The staff note was saved to ' + escapeHtml(updated.dogName || "this dog") + "'s boarding history.</p>");
      }
      return;
    }
    if (ownedDogPhotoUploadForm) {
      await submitOwnedDogPhotoUpload(ownedDogPhotoUploadForm);
      return;
    }
    if (quickCareForm) {
      await submitDashboardQuickCare(quickCareForm);
      return;
    }
    if (bulkScheduleForm) {
      if (!validateForm(bulkScheduleForm)) return;
      const records = bulkScheduleRecordsFromForm(bulkScheduleForm);
      showDetailDialog("Preview Bulk Shifts", bulkSchedulePreviewFormHtml(records));
      return;
    }
    if (bulkScheduleConfirmForm) {
      await saveBulkScheduleConfirmForm(bulkScheduleConfirmForm);
      return;
    }
    if (copyLastWeekConfirmForm) {
      await saveCopyLastWeekConfirmForm(copyLastWeekConfirmForm);
      return;
    }
    if (copyShiftDaysForm) {
      const records = copyShiftDaysRecordsFromForm(copyShiftDaysForm);
      showDetailDialog("Preview Shift Copies", scheduleCopyPreviewFormHtml(records));
      return;
    }
    if (copyDayScheduleForm) {
      const records = copyDayScheduleRecordsFromForm(copyDayScheduleForm);
      showDetailDialog("Preview Day Copy", scheduleCopyPreviewFormHtml(records));
      return;
    }
    if (scheduleCopyConfirmForm || applyScheduleTemplateConfirmForm) {
      await saveScheduleCopyConfirmForm(scheduleCopyConfirmForm || applyScheduleTemplateConfirmForm);
      return;
    }
    if (scheduleTemplateForm) {
      await saveScheduleTemplateFromForm(scheduleTemplateForm);
      return;
    }
    if (clockExceptionForm) {
      await submitClockExceptionForm(clockExceptionForm);
      return;
    }
    if (scheduleShiftForm) {
      const saved = await saveScheduleShiftFromForm(scheduleShiftForm);
      if (saved) {
        $("#detailDialog").close();
        showToast("Shift saved.");
      }
      return;
    }
    if (timeOffRequestForm) {
      const saved = await saveTimeOffRequestFromForm(timeOffRequestForm);
      if (saved) {
        $("#detailDialog").close();
        showToast(timeOffRequestForm.dataset.id ? "Time off revision submitted for review." : "Time off request saved.");
      }
      return;
    }
    if (timeOffCancellationForm) {
      const saved = await cancelTimeOffRequestFromForm(timeOffCancellationForm);
      if (saved) {
        $("#detailDialog").close();
        showToast("Time off request cancelled.");
      }
      return;
    }
    if (holidayForm) {
      const saved = await saveHolidayFromForm(holidayForm);
      if (saved) {
        $("#detailDialog").close();
        showToast("Holiday saved.");
      }
      return;
    }
    if (operationDateOverrideForm) {
      const saved = await saveOperationDateOverrideFromForm(operationDateOverrideForm);
      if (saved) {
        $("#detailDialog").close();
        showToast("Date hours saved.");
      }
      return;
    }
    if (taskTabForm) {
      const tab = await saveTaskTabFromForm(taskTabForm);
      if (tab) {
        $("#detailDialog").close();
        showToast("Task tab saved.");
      }
      return;
    }
    if (dailyTaskEditForm) {
      if (!validateForm(dailyTaskEditForm)) return;
      const updated = await editTask(
        dailyTaskEditForm.dataset.shift,
        dailyTaskEditForm.dataset.id,
        dailyTaskEditForm.elements.taskText.value,
        dailyTaskEditForm.elements.taskText,
      );
      if (updated) $("#detailDialog").close();
      return;
    }
    if (kennelBuildingTabForm) {
      const saved = await saveKennelBuildingFromForm(kennelBuildingTabForm);
      if (saved) {
        $("#detailDialog").close();
        showToast("Building tab added.");
      }
      return;
    }
    if (stayPopupForm) {
      const serviceOnly = stayPopupForm.elements.stayType?.value === "Service Request";
      const record = await saveBoardingStayFromForm(stayPopupForm);
      if (record) {
        showDetailDialog(serviceOnly ? "Service Request Saved" : "Boarding Request Saved", \`<p>The \${serviceOnly ? "service request" : "boarding request"} was saved for \${escapeHtml(record.dogName || "this dog")}.</p>\`);
      }
      return;
    }
    if (settingsPopupForm) {
      const formData = settingsFormProfileData(settingsPopupForm);
      const wasExisting = Boolean(formData.id || savedUserFor({ email: formData.email })?.id);
      const record = await saveSettingsUserProfile({}, settingsPopupForm);
      if (record) {
        await addAuditLog(wasExisting ? "Updated user" : "Created user", "settingsUser", record, roleLabel(record.role));
        if (settingsUserPayloadBelongsToCurrentSession(record)) {
          setHelper({
            ...currentUser,
            ...record,
            key: currentUser?.key || record.authId || record.id,
            authProvider: currentUser?.authProvider || record.authProvider,
          }, { switchAfterLogin: false });
        }
        showDetailDialog("User Saved", \`<p>\${escapeHtml(record.name || record.email)} has been saved.</p>\`);
      }
      return;
    }
    if (ownerUpdateForm) {
      if (ownerUpdateForm.dataset.ownerUpdateSubmitting === "true") {
        showToast("Owner update is already saving. Wait for confirmation.");
        return;
      }
      const note = String(ownerUpdateForm.elements.dailyActivity?.value || "").trim();
      const photoInput = ownerUpdateForm.elements.ownerUpdatePhoto;
      const selectedFileCount = [...(photoInput?.files || [])].filter((file) => file?.name || file?.size).length;
      if (!note && !selectedFileCount) {
        setOwnerUpdateSubmitState(ownerUpdateForm, "error", "Add a note, photo, or video before saving.");
        showToast("Add a note, photo, or video before saving a customer update.");
        return;
      }
      setOwnerUpdateSubmitState(ownerUpdateForm, "saving", "Saving owner update. Please wait...");
      showToast("Saving owner update...");
      try {
        const record = boardingDogRecordForDisplay(ownerUpdateForm.dataset.id) || readRecords("boardingDog").find((item) => item.id === ownerUpdateForm.dataset.id);
        if (!record) {
          setOwnerUpdateSubmitState(ownerUpdateForm, "error", "This boarding dog record could not be found.");
          showToast("This boarding dog record could not be found.");
          return;
        }
        const data = formPayload(ownerUpdateForm);
        const reference = boardingStayReferenceFromAction(ownerUpdateForm);
        const stay = ownerUpdateStayForRecord(record, reference);
        const updated = await saveBoardingCustomerUpdateForStay(record, stay, {
          note: note || data.dailyActivity,
          input: photoInput,
          clearOwnerUpdate: Boolean(ownerUpdateForm.elements.clearOwnerUpdate?.checked),
          reference,
        });
        if (updated) {
          const delivery = boardingCustomerUpdateDeliverySummary(updated.ownerUpdateNotification);
          setOwnerUpdateSubmitState(ownerUpdateForm, delivery.sent ? "success" : "error", delivery.statusMessage);
          showDetailDialog(
            delivery.title,
            \`<p>\${escapeHtml(delivery.message)}</p><p>Dog: \${escapeHtml(updated.dogName || "this dog")} | Stay ID: \${escapeHtml(stay.id ? boardingStayRequestCode(updated, stay) : "")}</p>\${delivery.reason ? \`<p>Reason: \${escapeHtml(delivery.reason)}</p>\` : ""}\`,
          );
        } else {
          setOwnerUpdateSubmitState(ownerUpdateForm, "error", "Owner update was not saved. Add a note, photo, or video and try again.");
        }
      } catch (error) {
        const message = "Owner update could not be saved: " + friendlyNetworkError(error);
        setOwnerUpdateSubmitState(ownerUpdateForm, "error", message);
        showToast(message);
      }
      return;
    }
    if (vaccineUpdateForm) {
      const dog = readRecords("ownedDog").find((item) => item.id === vaccineUpdateForm.dataset.dogId && !item.removed);
      if (!dog) return;
      const data = formPayload(vaccineUpdateForm);
      const normalizedDog = normalizeOwnedDogCare(dog);
      const profileHealthLogs = ownedDogMedicalHistoryEntriesFromProfileSave(normalizedDog, data);
      const updated = upsertRecord("ownedDog", {
        ...dog,
        dhppDate: dateOnly(data.dhppDate),
        rabiesDate: dateOnly(data.rabiesDate),
        careNotesHistory: [...profileHealthLogs, ...arrayValue(normalizedDog.careNotesHistory)],
        updatedAt: new Date().toISOString(),
      });
      await sendPayload(updated);
      renderOwnedDogs();
      renderDashboard();
      showDetailDialog("Vaccine Update Saved", \`<p>The vaccine dates for \${escapeHtml(ownedDogDisplayName(updated))} were saved.</p>\`);
      return;
    }
    if (careLogEditForm) {
      const data = formPayload(careLogEditForm);
      const updated = await updateDailyCareLog(careLogEditForm.dataset.id, {
        date: data.date,
        minutes: data.minutes,
        note: data.note,
      });
      if (updated) showDetailDialog("Care Log Updated", \`<p>\${escapeHtml(updated.dogName || "Care log")} was updated.</p>\`);
    }
    if (kennelAssignmentForm) {
      const record = boardingDogRecordForDisplay(kennelAssignmentForm.dataset.dogId);
      const location = kennelLocations({ activeOnly: true }).find((item) => item.id === kennelAssignmentForm.elements.kennelLocationId.value);
      if (!record || !location) {
        showToast("Choose a kennel location before assigning this dog.");
        return;
      }
      const updated = await runPopupOperation(event.submitter || kennelAssignmentForm.querySelector('button[type="submit"]'), "Assigning...", () => saveBoardingStatusTransition(record, kennelAssignmentForm.dataset.nextStatus || "In Kennel", {
        allowEarly: kennelAssignmentForm.dataset.allowEarly === "true",
        early: kennelAssignmentForm.dataset.early === "true",
        stayId: kennelAssignmentForm.dataset.stayId || "",
        requestCode: kennelAssignmentForm.dataset.requestCode || "",
        kennelLocation: location,
      }), "Kennel assignment could not be completed");
      if (updated) showDetailDialog("Kennel Assigned", \`<p>\${escapeHtml(updated.dogName || "Dog")} is now In Kennel at \${escapeHtml(location.building)} - \${escapeHtml(location.name)}.</p>\`);
    }
    if (timesheetEditForm) {
      if (!validateForm(timesheetEditForm)) return;
      syncTimesheetStaffFields(timesheetEditForm);
      const payload = formPayload(timesheetEditForm);
      const existing = payload.manualTimeId ? readRecords("timesheet").find((record) => record.id === payload.manualTimeId) : null;
      if (existing && currentRole() !== "admin" && !canEditOwnToday(existing)) {
        showToast("Only today's time entry can be edited by the staff member. Admin can edit older entries.");
        return;
      }
      try {
        const record = await saveTimeEntry({
          id: payload.manualTimeId,
          helperName: payload.manualHelper || helperName.value || "Unknown staff",
          helperEmail: payload.manualHelperEmail || existing?.helperEmail || helperEmail.value || currentUser?.email || "",
          clockInTime: payload.manualClockIn,
          clockOutTime: payload.manualClockOut,
          note: payload.manualNote,
        }, { silent: true });
        $("#detailDialog").close();
        showToast(record.clockOutTime
          ? \`Timesheet saved with \${Number(record.hours || 0).toFixed(2)} hours recorded.\`
          : "Open clock-in saved. Add the clock-out time after the shift ends.");
      } catch (error) {
        console.warn("Timesheet edit save failed.", error);
      }
    }
  });
  $("#detailDialogBody").addEventListener("click", async (event) => {
    const alertTab = event.target.closest("[data-alert-popup-tab]");
    if (alertTab) {
      const formEl = alertTab.closest("#detailDialogBody")?.querySelector("#urgentAlertForm");
      const selectedPanel = alertTab.dataset.alertPopupTab;
      $$("#detailDialogBody [data-alert-popup-tab]").forEach((button) => {
        const active = button.dataset.alertPopupTab === selectedPanel;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", active ? "true" : "false");
      });
      $$("#detailDialogBody [data-alert-panel]").forEach((panel) => {
        if (panel === formEl) return;
        panel.hidden = panel.dataset.alertPanel !== selectedPanel;
      });
      return;
    }
    const checkInMode = event.target.closest("[data-checkin-mode]");
    if (checkInMode) {
      const checkInForm = checkInMode.closest("#boardingCheckInForm");
      if (checkInForm?.elements.assignKennelAfterCheckIn) {
        checkInForm.elements.assignKennelAfterCheckIn.value = checkInMode.dataset.checkinMode === "assign-kennel" ? "Yes" : "No";
      }
    }
    const action = event.target.closest("[data-action]");
    if (!action) return;
    if (action.dataset.action === "confirm-owned-dog-archive") {
      if (action.disabled) return;
      const archived = action.dataset.archive === "true";
      const saved = await runPopupOperation(action, archived ? "Archiving..." : "Restoring...",
        () => setOwnedDogArchived(action.dataset.id, archived), "Archive change could not be saved");
      if (saved) {
        $("#detailDialog").close();
        closeOwnedDogModal();
        showToast(ownedDogDisplayName(saved) + (archived ? " moved to Archived." : " restored to active care."));
      }
      return;
    }
    if (action.dataset.action === "open-boarding-requirement-override") {
      const record = boardingDogRecordForDisplay(action.dataset.id);
      const stay = record ? boardingStayByReference(record, boardingStayReferenceFromAction(action)) : null;
      if (record && stay) openBoardingRequirementOverride(record, stay, action.dataset.nextStatus || "Approved");
      return;
    }
    if (action.dataset.action === "open-customer-vaccine-update") {
      const record = editableCustomerDogForCurrentUser(action.dataset.id || "", action.dataset.boardingId || "");
      if (!record) {
        showToast("This dog profile could not be opened for vaccination updates.");
        return;
      }
      openCustomerDogModal(record);
      setCustomerDogWizardStep("records");
      syncCustomerVaccinationDateConstraints($("#customerDogForm"));
      return;
    }
    if (action.dataset.action === "close-detail-dialog") {
      $("#detailDialog").close();
      return;
    }
    if (action.dataset.action === "open-dog-show-alert-planner") {
      $("#detailDialog").close();
      switchPage("dogShowPage");
      if (typeof setDogShowView === "function") setDogShowView("planner");
      else if (typeof renderDogShow === "function") renderDogShow();
      return;
    }
    if (action.dataset.action === "mark-dog-show-alert-booked") {
      const eventId = action.dataset.eventId || "";
      if (!eventId || typeof saveDogShowTableStatuses !== "function") return;
      action.disabled = true;
      const saved = await saveDogShowTableStatuses([eventId], "Going");
      if (saved) {
        $("#detailDialog").close();
        renderNotifications();
        showToast("Show marked Going — Booked/Paid. Daily closing alerts are resolved.");
      } else {
        action.disabled = false;
      }
      return;
    }
    if (action.dataset.action === "open-customer-notification-file") {
      event.preventDefault();
      event.stopPropagation();
      await openMediaFromButton(action);
      return;
    }
    if (action.dataset.action === "open-bulk-schedule") {
      event.preventDefault();
      openBulkSchedulePopup();
      return;
    }
    if (action.dataset.action === "apply-schedule-template") {
      event.preventDefault();
      openApplyScheduleTemplatePreview(action.dataset.id);
      return;
    }
    if (action.dataset.action === "delete-schedule-template") {
      event.preventDefault();
      await deleteScheduleTemplate(action.dataset.id);
      return;
    }
    if (action.dataset.action === "open-dashboard-alert-popup") {
      openDashboardAlertPopup(action.dataset.alertFilter || "All");
      return;
    }
    if (action.dataset.action === "open-missed-boarding-notes") {
      openMissedBoardingNotesPopup();
      return;
    }
    if (action.dataset.action === "mark-missed-boarding-notes-read") {
      await markMissedBoardingNotesRead();
      $("#detailDialog").close();
      renderDashboard();
      showToast("Summary alert marked read.");
      return;
    }
    if (action.dataset.action === "read-later-missed-boarding-notes") {
      $("#detailDialog").close();
      showToast("Summary alert left unread.");
      return;
    }
    if (action.dataset.action === "clear-boarding-request-filter") {
      writeBoardingRequestStatusFilter([]);
      syncBoardingRequestFilterUi([]);
      renderBoardingRequests();
      $("#detailDialog").close();
      showToast("Showing all boarding requests.");
      return;
    }
    if (action.dataset.action === "dashboard-quick-care") {
      openDashboardQuickCare(action.dataset.dogId, action.dataset.careType);
      return;
    }
    if (action.dataset.action === "dashboard-log-medical-care") {
      openDashboardQuickCare(action.dataset.id, "Medical/Behavior Note");
      return;
    }
    if (action.dataset.action === "view-medical-care") {
      openMedicalCareAlert(action.dataset.dogId);
      return;
    }
    if (action.dataset.action === "view-vaccine-alert") {
      openVaccineAlert(action.dataset.dogId);
      return;
    }
    if (action.dataset.action === "view-owner-update") {
      openOwnerUpdateAlert(action.dataset.id, boardingStayReferenceFromAction(action));
      return;
    }
    if (action.dataset.action === "view-customer-cancellation") {
      await openCustomerCancellationAlertById(action.dataset.notificationId);
      return;
    }
    if (action.dataset.action === "view-alert") {
      const record = readRecords(action.dataset.type).find((item) => item.id === action.dataset.id);
      if (record) showDetailDialog(alertTitleForRecord(action.dataset.type, record), alertDetailForRecord(action.dataset.type, record), { type: action.dataset.type, id: record.id });
      return;
    }
    if (action.dataset.action === "dashboard-open-owned") {
      const dog = readRecords("ownedDog").find((record) => record.id === action.dataset.id && !record.removed);
      if (dog) openOwnedDogOverviewPopup(dog);
      return;
    }
    if (action.dataset.action === "dashboard-open-boarding") {
      const dog = readRecords("boardingDog").find((record) => record.id === action.dataset.id && !record.removed);
      if (dog) {
        $("#detailDialog").close();
        switchPage("boardingDogsPage");
        openBoardingDog(dog);
        setBoardingFormLocked(false);
      }
      return;
    }
    if (action.dataset.action === "dashboard-open-maintenance") {
      const record = readRecords("maintenance").find((item) => item.id === action.dataset.id && !item.removed);
      if (record) showDetailDialog(titleForRecord("maintenance", record), maintenanceDetailHtml(record), { type: "maintenance", id: record.id });
      return;
    }
    if (action.dataset.action === "dashboard-open-request") {
      const record = readRecords("request").find((item) => item.id === action.dataset.id && !item.removed);
      if (record) showDetailDialog(titleForRecord("request", record), requestDetailHtml(record), { type: "request", id: record.id });
      return;
    }
    if (action.dataset.action === "view-dog-photo") {
      const dog = readRecords("ownedDog").find((record) => record.id === action.dataset.dogId && !record.removed);
      if (dog && profilePhotoHasSource(dog)) {
        openDogProfilePhoto(dog, "ownedDog");
      } else {
        showMediaDialog(
          action.dataset.src,
          "image/jpeg",
          action.dataset.mediaName || "Dog profile photo",
          action.dataset.dogId ? { type: "ownedDogPhoto", id: action.dataset.dogId } : null,
        );
      }
      return;
    }
    if (action.dataset.action === "edit-stay-popup") {
      const dog = boardingDogRecordForDisplay(action.dataset.dogId);
      openBoardingStayPopup(dog, boardingStayReferenceFromAction(action));
      return;
    }
    if (action.dataset.action === "open-stay-status-menu") {
      const dog = boardingDogRecordForDisplay(action.dataset.dogId);
      openBoardingStayStatusMenu(dog, boardingStayReferenceFromAction(action));
      return;
    }
    if (action.dataset.action === "open-owner-update-for-stay") {
      const dog = boardingDogRecordForDisplay(action.dataset.dogId || action.dataset.id);
      if (dog) openOwnerUpdateAlert(dog.id, boardingStayReferenceFromAction(action));
      return;
    }
    if (action.dataset.action === "open-boarding-medical-behavior-note") {
      const dog = boardingDogRecordForDisplay(action.dataset.dogId || action.dataset.id);
      if (dog) openBoardingMedicalBehaviorNotePopup(dog, boardingStayReferenceFromAction(action));
      return;
    }
    if (action.dataset.action === "transition-boarding-family-group") {
      const updated = await runPopupOperation(action, "Updating family request...", () => (
        saveBoardingFamilyGroupStatus(action.dataset.groupKey || "", action.dataset.nextStatus || "Approved")
      ), "Family request update could not be completed");
      if (updated?.length) $("#detailDialog").close();
      return;
    }
    if (action.dataset.action === "transition-boarding-stay") {
      const updated = await runPopupOperation(action, "Updating...", async () => {
        const dog = boardingDogRecordForDisplay(action.dataset.dogId);
        const options = boardingStayReferenceFromAction(action);
        const stay = boardingStayByReference(dog || {}, options) || {};
        const currentStayStatus = boardingStayDisplayStatus(dog, stay);
        if (action.dataset.nextStatus === "Ready For Pickup") {
          openReadyForPickupReview(dog, options);
          return null;
        }
        if (action.dataset.nextStatus === "Checked Out") {
          openCheckoutInvoicePopup(dog, options);
          return null;
        }
        if (action.dataset.nextStatus === "Checked In") {
          options.allowEarly = true;
          options.early = boardingTransitionIsEarly(dog, "Checked In", options);
        }
        if (action.dataset.nextStatus === "Checked In" && currentStayStatus === "In Kennel") {
          return saveBoardingStayStatusTransition(dog, options.stayId, action.dataset.nextStatus, options);
        }
        if (["Checked In", "In Kennel"].includes(action.dataset.nextStatus)) {
          return saveBoardingStatusTransition(dog, action.dataset.nextStatus, options);
        }
        return saveBoardingStayStatusTransition(dog, options.stayId, action.dataset.nextStatus, options);
      }, "Status update could not be completed");
      if (updated) $("#detailDialog").close();
      return;
    }
    if (action.dataset.action === "open-checkin-service-picker") {
      openBoardingCheckInServicePicker();
      return;
    }
    if (action.dataset.action === "complete-stay-service") {
      const dog = boardingDogRecordForDisplay(action.dataset.dogId || action.dataset.id);
      const alertFilter = action.closest("[data-dashboard-alert-popup]")?.dataset.dashboardAlertPopup || "";
      const reference = boardingStayReferenceFromAction(action);
      const refreshServicesPopup = Boolean(action.closest("[data-boarding-services-popup]"));
      const updated = await updateBoardingStayServiceTaskStatus(dog || {}, reference, action.dataset.taskId || "", "completed", action.dataset.taskKey || "", action.dataset.unitIndex || "");
      if (updated && refreshServicesPopup) openBoardingServicesPopup(updated, reference);
      else if (updated) showStayServiceCompletionConfirmation(updated, reference, action.dataset.taskId || "", action.dataset.taskKey || "", alertFilter);
      return;
    }
    if (action.dataset.action === "confirm-undo-stay-service") {
      const dog = boardingDogRecordForDisplay(action.dataset.dogId || action.dataset.id);
      const reference = boardingStayReferenceFromAction(action);
      openBoardingStayServiceUndoConfirmation(dog || {}, reference, action.dataset.taskId || "", action.dataset.taskKey || "", action.dataset.unitIndex || "");
      return;
    }
    if (action.dataset.action === "undo-stay-service") {
      const dog = boardingDogRecordForDisplay(action.dataset.dogId || action.dataset.id);
      const reference = boardingStayReferenceFromAction(action);
      const updated = await updateBoardingStayServiceTaskStatus(dog || {}, reference, action.dataset.taskId || "", "pending", action.dataset.taskKey || "", action.dataset.unitIndex || "");
      if (updated) openBoardingServicesPopup(updated, reference);
      return;
    }
    if (action.dataset.action === "confirm-ready-for-pickup") {
      await runPopupOperation(action, "Updating...", async () => {
        const record = boardingDogRecordForDisplay(action.dataset.id);
        const options = action.dataset.stayId ? boardingStayReferenceFromAction(action) : {};
        const targetStay = record ? (boardingStayByReference(record, options) || activeBoardingStay(record) || currentOrNextStay(record) || {}) : {};
        const serviceStats = record ? boardingStayServiceStats(record, targetStay) : { incompleteTasks: [] };
        if (serviceStats.incompleteTasks.length) {
          showToast("Complete requested stay services before marking ready.");
          return null;
        }
        const outstandingCare = record ? boardingOutstandingCriticalCareTasks(record, targetStay) : [];
        if (outstandingCare.length) {
          showOutstandingCriticalCareBlock(record, outstandingCare, "ready for pickup");
          return null;
        }
        const note = $("#pickupReadyNote")?.value.trim() || "";
        const noteRecord = record && note ? { ...record, pickupReadyNote: note, updatedAt: new Date().toISOString() } : record;
        const updated = noteRecord ? await saveBoardingStatusTransition(noteRecord, "Ready For Pickup", options) : null;
        if (updated) showDetailDialog("Ready For Pickup", \`<p>\${escapeHtml(updated.dogName || "Dog")} is marked ready for pickup.</p>\`);
        return updated;
      }, "Ready-for-pickup update could not be completed");
      return;
    }
    if (action.dataset.action === "checkout-paid-method") {
      const record = boardingDogRecordForDisplay(action.dataset.id);
      if (record) openPaymentMethodPopup(record, { ...boardingStayReferenceFromAction(action), checkoutNote: $("#checkoutNote")?.value.trim() || "" });
      return;
    }
    if (action.dataset.action === "confirm-check-out") {
      await runPopupOperation(action, "Checking out...", async () => {
        const record = boardingDogRecordForDisplay(action.dataset.id);
        const options = action.dataset.stayId ? boardingStayReferenceFromAction(action) : {};
        const targetStay = record ? (boardingStayByReference(record, options) || activeBoardingStay(record) || currentOrNextStay(record) || {}) : {};
        const outstandingCare = record ? boardingOutstandingCriticalCareTasks(record, targetStay) : [];
        if (outstandingCare.length) {
          showOutstandingCriticalCareBlock(record, outstandingCare, "check out");
          return null;
        }
        const note = $("#checkoutNote")?.value.trim() || "";
        const noteRecord = record && note ? { ...record, checkoutNote: note, updatedAt: new Date().toISOString() } : record;
        options.allowEarly = true;
        options.early = boardingTransitionIsEarly(noteRecord || {}, "Checked Out", options);
        const updated = noteRecord ? await saveBoardingStatusTransition(noteRecord, "Checked Out", options) : null;
        if (updated) showDetailDialog("Checked Out", \`<p>\${escapeHtml(updated.dogName || "Dog")} has been checked out.</p>\`);
        return updated;
      }, "Checkout could not be completed");
      return;
    }
    if (action.dataset.action === "return-to-checkin") {
      const state = pendingBoardingCheckIn;
      const record = boardingDogRecordForDisplay(state?.dogId);
      if (record) openBoardingCheckInPopup(record, state.nextStatus, state.options, state);
      return;
    }
    if (action.dataset.action === "close-dialog") {
      $("#detailDialog").close();
    }
    if (action.dataset.action === "delete-timesheet") {
      const record = readRecords("timesheet").find((item) => item.id === action.dataset.id && !item.removed);
      if (record) openTimesheetDeleteConfirm(record);
    }
    if (action.dataset.action === "confirm-delete-timesheet") {
      const removed = await removeTimesheetEntryById(action.dataset.id);
      $("#detailDialog").close();
      if (removed) showToast("Timesheet entry deleted.");
    }
    if (action.dataset.action === "cancel-shift") {
      const cancelled = await cancelScheduleShift(action.dataset.id);
      $("#detailDialog").close();
      if (cancelled) showToast("Shift cancelled.");
    }
    if (action.dataset.action === "approve-time-off" || action.dataset.action === "deny-time-off") {
      const updated = await reviewTimeOffRequest(action.dataset.id, action.dataset.action === "approve-time-off" ? "Approved" : "Denied");
      $("#detailDialog").close();
      if (updated) showToast(\`Time off \${updated.status.toLowerCase()}.\`);
    }
    if (action.dataset.action === "popup-quick-care") {
      openDashboardQuickCare(action.dataset.id, action.dataset.careType);
    }
    if (action.dataset.action === "toggle-owned-activity-group") {
      const groupSection = action.closest(".collapsed-activity-group");
      const content = groupSection?.querySelector("[data-activity-group-content]");
      const expanded = action.getAttribute("aria-expanded") === "true";
      if (!groupSection || !content) return;
      if (!expanded && content.dataset.loaded !== "true") {
        const dog = readRecords("ownedDog").find((record) => record.id === action.dataset.id && !record.removed);
        content.innerHTML = dog ? ownedDogActivityGroupEntriesHtml(dog, action.dataset.group || "") : "<p>This dog record is no longer available.</p>";
        content.dataset.loaded = "true";
      }
      action.setAttribute("aria-expanded", expanded ? "false" : "true");
      content.hidden = expanded;
      groupSection.classList.toggle("is-open", !expanded);
      return;
    }
    if (action.dataset.action === "open-customer-dog-editor") {
      openCustomerDogEditorForRequest(action.dataset.id);
      return;
    }
    if (action.dataset.action === "open-boarding-dog-editor") {
      const dog = boardingDogRecordForDisplay(action.dataset.id);
      if (!dog) return;
      $("#detailDialog").close();
      switchPage("boardingDogsPage");
      openBoardingDogToTab(dog, action.dataset.tab || "Dog Info");
      return;
    }
    if (action.dataset.action === "confirm-remove-task-tab") {
      const removed = await removeTaskTab(action.dataset.taskTabId);
      $("#detailDialog").close();
      if (removed) showToast("Task tab removed.");
    }
    if (action.dataset.action === "confirm-remove-kennel-building-tab") {
      const removed = await removeKennelBuilding(action.dataset.building);
      $("#detailDialog").close();
      if (removed) showToast("Building tab removed.");
    }
    if (action.dataset.action === "clear-operation-date-override") {
      const removed = await clearOperationDateOverride(action.dataset.id);
      $("#detailDialog").close();
      if (removed) showToast("Date override cleared.");
    }
    if (action.dataset.action === "confirm-remove-service") {
      const removed = await markRecordRemoved("service", action.dataset.id);
      $("#detailDialog").close();
      closeServiceModal();
      if (removed) {
        await addAuditLog("Removed service", "service", removed, removed.serviceName || "");
        renderServices();
        renderFinancials();
        renderDashboard();
        showToast("Service removed.");
      }
    }
    if (action.dataset.action === "open-owned-timeline") {
      openOwnedDogTimeline(action.dataset.id);
    }
    if (action.dataset.action === "open-owned-editor") {
      const dog = readRecords("ownedDog").find((record) => record.id === action.dataset.id && !record.removed);
      if (dog) {
        $("#detailDialog").close();
        switchPage("ourDogsPage");
        openOwnedDog(dog);
        setOwnedFormLocked(false);
        showToast("Dog record opened for editing.");
      }
    }
    if (action.dataset.action === "open-boarding-editor") {
      const dog = boardingDogRecordForDisplay(action.dataset.id);
      if (dog) {
        $("#detailDialog").close();
        switchPage("boardingDogsPage");
        openBoardingDogToTab(dog, action.dataset.tab || "Dog Info");
      }
    }
    if (action.dataset.action === "popup-set-password") await adminSetTemporaryPassword(action.closest("form"), action);
    if (action.dataset.action === "popup-send-reset") await adminSendPasswordResetEmail(action.closest("form"), action);
    if (action.dataset.action === "popup-impersonate-user") {
      const user = readRecords("settingsUser").find((item) => item.id === action.dataset.id && !item.removed);
      if (user) startUserImpersonation(user);
      return;
    }
    if (action.dataset.action === "popup-remove-user") {
      const user = readRecords("settingsUser").find((item) => item.id === action.dataset.id && !item.removed);
      if (user) openSettingsUserRemoveConfirm(user, { returnToUser: true });
    }
    if (action.dataset.action === "view-settings-user-agreement") {
      if (typeof openSettingsUserAgreement === "function") openSettingsUserAgreement(action.dataset.id || "");
      return;
    }
    if (action.dataset.action === "cancel-remove-settings-user") {
      const user = readRecords("settingsUser").find((item) => item.id === action.dataset.id && !item.removed);
      if (user) openSettingsUserPopup(user);
    }
    if (action.dataset.action === "confirm-remove-settings-user") {
      const removed = await removeSettingsUserById(action.dataset.id);
      $("#detailDialog").close();
      if (removed) showToast("User access removed.");
    }
    if (action.dataset.action === "confirm-remove-customer-dog") {
      const removed = await removeCustomerDogById(action.dataset.id);
      $("#detailDialog").close();
      if (removed) showToast(\`\${removed.dogName || "Dog"} removed.\`);
      return;
    }
    if (action.dataset.action === "confirm-delete-boarding-dog") {
      const removed = await deleteBoardingDogById(action.dataset.id);
      $("#detailDialog").close();
      if (removed) showToast("Boarding dog profile deleted.");
    }
    if (action.dataset.action === "confirm-remove-boarding-stay") {
      const updated = await removeBoardingStayFromDog(action.dataset.dogId, action.dataset.id, boardingStayReferenceFromAction(action));
      $("#detailDialog").close();
      if (updated) showToast("Boarding stay removed.");
    }
    if (action.dataset.action === "confirm-remove-boarding-file") {
      const removed = await removeBoardingDogFile(boardingDogFileReferenceFromAction(action));
      $("#detailDialog").close();
      if (removed) showToast("File removed.");
    }
  });
  $("#detailDialogBody").addEventListener("change", (event) => {
    const ownedDogMobilePhotoInput = event.target.closest("#ownedDogMobilePhotoInput");
    if (ownedDogMobilePhotoInput) {
      previewOwnedDogMobilePhoto(ownedDogMobilePhotoInput);
      return;
    }
    const boardingCheckInPhotoInput = event.target.closest("#boardingCheckInPhotoInput");
    if (boardingCheckInPhotoInput) {
      previewBoardingCheckInPhoto(boardingCheckInPhotoInput);
      return;
    }
    const checkInServiceToggle = event.target.closest('#boardingCheckInServiceForm input[name="checkInServices"]');
    if (checkInServiceToggle) {
      const quantityInput = checkInServiceToggle.closest(".service-option")?.querySelector(".service-quantity");
      if (quantityInput) quantityInput.disabled = !checkInServiceToggle.checked;
      return;
    }
    const stayRequestToggle = event.target.closest('#boardingStayPopupForm input[name="stayRequests"]');
    if (stayRequestToggle) {
      const quantityInput = stayRequestToggle.closest(".service-option")?.querySelector(".service-quantity");
      if (quantityInput) {
        quantityInput.disabled = !stayRequestToggle.checked;
        if (stayRequestToggle.checked && !quantityInput.value) quantityInput.value = "1";
      }
      return;
    }
    const kennelBuilding = event.target.closest("#kennelAssignmentBuilding");
    if (kennelBuilding) {
      updateKennelAssignmentLocations(kennelBuilding.closest("#kennelAssignmentForm"));
      return;
    }
    const boardingStayLocationBuilding = event.target.closest("#boardingStayLocationBuilding");
    if (boardingStayLocationBuilding) {
      updateBoardingStayLocationOptions(boardingStayLocationBuilding.closest("#boardingStayPopupForm"));
      return;
    }
    const alertPreferenceUser = event.target.closest("#alertPreferenceUserSelect");
    if (alertPreferenceUser) {
      openAlertPreferencePopup(alertPreferenceUser.value);
      return;
    }
    const timesheetStaff = event.target.closest("#timesheetStaffSelect");
    if (timesheetStaff) {
      syncTimesheetStaffFields(timesheetStaff.closest("#timesheetEditForm"));
      return;
    }
    const operationOpenToggle = event.target.closest('#operationDateOverrideForm input[name="isOpen"]');
    if (operationOpenToggle) {
      const formEl = operationOpenToggle.closest("#operationDateOverrideForm");
      ["openTime", "closeTime"].forEach((name) => {
        const field = formFieldByName(formEl, name);
        if (field) field.disabled = !operationOpenToggle.checked;
      });
      return;
    }
    const filter = event.target.closest("#ownedTimelinePopupFilter");
    if (!filter) return;
    const dog = readRecords("ownedDog").find((record) => record.id === filter.dataset.dogId && !record.removed);
    if (!dog) return;
    $("#ownedTimelinePopupHistory").innerHTML = ownedDogActivityEntriesHtml(dog, filter.value);
  });
  $("#completeDetailTaskButton").addEventListener("click", async () => {
    if (!detailDialogContext) return;
    await toggleRecordCompletion(detailDialogContext.type, detailDialogContext.id);
    $("#detailDialog").close();
    renderDashboard();
  });
  $("#detailDialogHeaderAction")?.addEventListener("click", () => {
    const action = $("#detailDialogHeaderAction");
    if (action?.dataset.action === "open-boarding-dog-editor") {
      const dog = boardingDogRecordForDisplay(action.dataset.id);
      if (!dog) return;
      $("#detailDialog").close();
      switchPage("boardingDogsPage");
      openBoardingDogToTab(dog, action.dataset.tab || "Dog Info");
      showToast("Boarding dog profile opened.");
      return;
    }
    if (action?.dataset.action === "open-customer-dog-editor") {
      openCustomerDogEditorForRequest(action.dataset.id);
      return;
    }
    if (action?.dataset.action !== "open-owned-editor") return;
    const dog = readRecords("ownedDog").find((record) => record.id === action.dataset.id && !record.removed);
    if (!dog) return;
    $("#detailDialog").close();
    switchPage("ourDogsPage");
    openOwnedDog(dog);
    setOwnedFormLocked(false);
    showToast("Dog record opened for editing.");
  });
  $("#closeMediaDialog").addEventListener("click", () => closeAppSurfaceFromUi("media-dialog", () => $("#mediaDialog").close()));
  $("#mediaDialog").addEventListener("cancel", (event) => {
    event.preventDefault();
    closeAppSurfaceFromUi("media-dialog", () => $("#mediaDialog").close());
  });
  $("#replaceOwnedDogPhotoButton")?.addEventListener("click", () => {
    const dogId = $("#replaceOwnedDogPhotoButton")?.dataset.id || "";
    const dog = readRecords("ownedDog").find((record) => record.id === dogId && !record.removed);
    if (!dog) return;
    $("#mediaDialog").close();
    openOwnedDogPhotoUploadPopup(dog);
  });
  $("#mediaDialog").addEventListener("click", (event) => {
    const zoomButton = event.target.closest("[data-action]");
    if (!zoomButton) return;
    if (zoomButton.dataset.action === "media-zoom-in") mediaZoomLevel = Math.min(mediaZoomLevel + 0.25, 3);
    if (zoomButton.dataset.action === "media-zoom-out") mediaZoomLevel = Math.max(mediaZoomLevel - 0.25, 0.5);
    updateMediaZoom();
  });
  document.addEventListener("click", (event) => {
    const mediaButton = event.target.closest('[data-action="view-media"]');
    if (!mediaButton) return;
    event.preventDefault();
    event.stopPropagation();
    openMediaFromButton(mediaButton);
  });
  form.addEventListener("change", () => {
    updateCompletionCount();
    updateConditionalSections();
    updateRotationBanner();
  });
  $("#dailyTaskTabs")?.addEventListener("click", (event) => {
    if (suppressDailyTaskTabClick) {
      event.preventDefault();
      event.stopPropagation();
      suppressDailyTaskTabClick = false;
      return;
    }
    const action = event.target.closest("[data-action]");
    if (action?.dataset.action === "add-task-tab") {
      openTaskTabPopup();
      return;
    }
    if (action?.dataset.action === "remove-task-tab") {
      openTaskTabRemoveConfirm(action.dataset.taskTabId);
      return;
    }
    const button = event.target.closest("[data-task-tab]");
    if (!button) return;
    setDailyTaskTab(button.dataset.taskTab);
  });
  $("#dailyTaskTabs")?.addEventListener("dragstart", (event) => {
    const button = event.target.closest('[data-task-tab][draggable="true"]');
    if (!button || !adminTaskTabDragEnabled()) return;
    button.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", button.dataset.taskTab || "");
  });
  $("#dailyTaskTabs")?.addEventListener("dragover", (event) => {
    const button = event.target.closest('[data-task-tab][draggable="true"]');
    if (!button || !adminTaskTabDragEnabled()) return;
    event.preventDefault();
    markTaskTabDropTarget(button, taskTabDropPositionFromEvent(event, button));
  });
  $("#dailyTaskTabs")?.addEventListener("dragleave", (event) => {
    const button = event.target.closest("[data-task-tab]");
    if (button) {
      button.classList.remove("is-drag-over", "is-drag-over-before", "is-drag-over-after");
      delete button.dataset.dropPosition;
    }
  });
  $("#dailyTaskTabs")?.addEventListener("drop", async (event) => {
    const target = event.target.closest('[data-task-tab][draggable="true"]');
    if (!target || !adminTaskTabDragEnabled()) return;
    event.preventDefault();
    const sourceId = event.dataTransfer.getData("text/plain");
    const position = target.dataset.dropPosition || taskTabDropPositionFromEvent(event, target);
    clearTaskTabDragTargets();
    await reorderTaskTabByDrag(sourceId, target.dataset.taskTab || "", position);
  });
  $("#dailyTaskTabs")?.addEventListener("dragend", () => {
    $$("#dailyTaskTabs [data-task-tab]").forEach((button) => button.classList.remove("is-dragging"));
    clearTaskTabDragTargets();
  });
  $("#dailyTaskTabs")?.addEventListener("pointerdown", (event) => {
    const button = event.target.closest('[data-task-tab][draggable="true"]');
    if (!button || !adminTaskTabDragEnabled() || event.button !== 0) return;
    dailyTaskTabPointerDrag = {
      sourceButton: button,
      sourceId: button.dataset.taskTab || "",
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false,
      targetButton: null,
      position: "before",
    };
    button.setPointerCapture?.(event.pointerId);
  });
  $("#dailyTaskTabs")?.addEventListener("pointermove", (event) => {
    const drag = dailyTaskTabPointerDrag;
    if (!drag || drag.pointerId !== event.pointerId || !adminTaskTabDragEnabled()) return;
    const moved = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
    if (!drag.dragging && moved < 6) return;
    if (!drag.dragging) {
      drag.dragging = true;
      suppressDailyTaskTabClick = true;
      drag.sourceButton?.classList.add("is-dragging");
      document.body.classList.add("is-task-tab-dragging");
    }
    event.preventDefault();
    const target = taskTabButtonFromPoint(event.clientX, event.clientY);
    if (!target || target.dataset.taskTab === drag.sourceId) {
      clearTaskTabDragTargets();
      drag.targetButton = null;
      return;
    }
    drag.targetButton = target;
    drag.position = taskTabDropPositionFromEvent(event, target);
    markTaskTabDropTarget(target, drag.position);
  });
  $("#dailyTaskTabs")?.addEventListener("pointerup", async (event) => {
    const drag = dailyTaskTabPointerDrag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag.sourceButton?.releasePointerCapture?.(event.pointerId);
    if (drag.dragging) {
      event.preventDefault();
      suppressDailyTaskTabClick = true;
      const target = taskTabButtonFromPoint(event.clientX, event.clientY) || drag.targetButton;
      const position = target ? taskTabDropPositionFromEvent(event, target) : drag.position;
      if (target && target.dataset.taskTab !== drag.sourceId) await reorderTaskTabByDrag(drag.sourceId, target.dataset.taskTab || "", position);
      window.setTimeout(() => {
        suppressDailyTaskTabClick = false;
      }, 0);
    }
    resetDailyTaskTabPointerDrag();
  });
  $("#dailyTaskTabs")?.addEventListener("pointercancel", () => {
    suppressDailyTaskTabClick = false;
    resetDailyTaskTabPointerDrag();
  });
  $("#customTaskPanels")?.addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="add-custom-tab-task"]');
    if (button) await addCustomTabTask(button);
  });
  form.elements.date.addEventListener("change", () => {
    updateDayFromDate();
    updateConditionalSections();
    if ($("#dailyStaffNoteForm")) $("#dailyStaffNoteForm").elements.noteDate.value = form.elements.date.value || todayDate();
    if ($("#careQuickDate") && !$("#careQuickDate").value) $("#careQuickDate").value = form.elements.date.value || todayDate();
    renderDailyTaskLists();
    refreshDateScopedWorkspace("dailyPage");
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showToast("Daily work saves automatically when staff tap Done or log care.");
  });
  $("#recentSubmissions").addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="edit-daily"]');
    const noteGroupCard = event.target.closest('[data-action="view-calendar-note-group"]');
    if (noteGroupCard) {
      const ids = String(noteGroupCard.dataset.ids || "").split(",").filter(Boolean);
      const notes = ids.map((id) => readRecords("calendarNote").find((item) => item.id === id)).filter(Boolean);
      if (notes.length) {
        const groupedNote = groupedCalendarNotesForDisplay(notes)[0] || notes[0];
        showDetailDialog(calendarNoteKindLabel(groupedNote), \`<div class="detail-row"><strong>Date</strong><span>\${escapeHtml(calendarNoteDate(groupedNote) || "")}</span></div><div class="detail-row"><strong>Written by</strong><span>\${escapeHtml(calendarNoteAuthorText(groupedNote))}</span></div><div class="detail-row"><strong>Note</strong><span>\${multilineHtml(groupedNote.note || "")}</span></div>\`);
      }
      return;
    }
    const noteCard = event.target.closest('[data-action="view-calendar-note"]');
    if (noteCard) {
      const note = readRecords("calendarNote").find((item) => item.id === noteCard.dataset.id);
      if (note) showDetailDialog(titleForRecord("calendarNote", note), \`<div class="detail-row"><strong>Date</strong><span>\${escapeHtml(note.noteDate || "")}</span></div><div class="detail-row"><strong>Written by</strong><span>\${escapeHtml(calendarNoteAuthorText(note))}</span></div><div class="detail-row"><strong>Note</strong><span>\${multilineHtml(calendarNoteDisplayText(note))}</span></div>\`);
      return;
    }
    const card = event.target.closest('[data-action="view-daily"]');
    if (!button && card) {
      const record = readRecords("dailyTask").find((item) => item.id === card.dataset.id);
      if (record) showDetailDialog(titleForRecord("dailyTask", record), dailyDetailHtml(record));
      return;
    }
    if (!button) return;
    const record = readRecords("dailyTask").find((item) => item.id === button.dataset.id);
    if (!record || !canEditRecentDailyReport(record)) {
      showToast("Only reports from the last 3 days can be edited by the submitting staff member.");
      return;
    }
    form.reset();
    renderDailyTaskLists(record);
    setFormValues(form, record);
    $("#dailyTaskId").value = record.id;
    ["dailyTasks", "pmTasks", "weeklyTasks", "tuesdayTasks", "monthlyTasks"].forEach((name) => {
      form.querySelectorAll(\`input[name="\${name}"]\`).forEach((input) => {
        input.checked = (record[name] || []).includes(input.value);
      });
    });
    updateCompletionCount();
    updateConditionalSections();
    updateRotationBanner();
    showToast("Today's report loaded for editing.");
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  async function startClockInWithContext(context = {}) {
    const clockInTime = context.clockInTime || new Date().toISOString();
    const shift = context.shift || null;
    const exception = context.exception || { type: "", varianceMinutes: 0 };
    const reason = String(context.reason || "").trim();

    if (exception.requiresReason && !reason) {
      showToast("Reason is required for an unscheduled clock-in.");
      return null;
    }

    const noteParts = ["Open clock-in"];
    if (shift) noteParts.push("Scheduled shift: " + formatShiftTime(shift));
    if (exception.type) noteParts.push(exception.type);
    if (reason) noteParts.push("Reason: " + reason);

    const record = {
      type: "timesheet",
      id: uid("timesheet"),
      submittedAt: clockInTime,
      date: localDateFromStoredDateTime(clockInTime),
      helperName: helperName.value || currentUser.name,
      helperEmail: helperEmail.value || currentUser.email,
      clockInTime,
      clockOutTime: "",
      hours: 0,
      note: noteParts.join(" | "),
      scheduleShiftId: shift?.id || "",
      scheduleException: shift ? "" : "Unscheduled clock-in",
      clockInException: exception.type || "",
      clockInVarianceMinutes: exception.varianceMinutes || 0,
      clockInExceptionReason: reason,
      syncStatus: "",
      syncError: "",
    };

    const localRecord = upsertRecord("timesheet", record);
    activeClockIn = { id: localRecord.id, clockInTime, helperEmail: localRecord.helperEmail };
    localStorage.setItem("cth-active-clock-in", JSON.stringify(activeClockIn));

    try {
      await sendPayload(localRecord);
      renderTimesheet();
      updateTimeDisplays();
      const shiftText = shift ? " for " + formatShiftTime(shift) : "";
      showToast("Clock-in confirmed" + shiftText + ": " + formatDateTime(clockInTime) + ".");
      return localRecord;
    } catch (error) {
      console.warn("Clock-in save failed", error);
      const failedRecord = upsertRecord("timesheet", {
        ...localRecord,
        syncStatus: "failed",
        syncError: error.message || "Sync failed",
        updatedAt: new Date().toISOString(),
      });
      activeClockIn = { id: failedRecord.id, clockInTime, helperEmail: failedRecord.helperEmail };
      localStorage.setItem("cth-active-clock-in", JSON.stringify(activeClockIn));
      renderTimesheet();
      updateTimeDisplays();
      showToast("Clock-in could not sync. Please retry before leaving this page.");
      return failedRecord;
    }
  }

  async function completeClockOutWithContext(openRecord = {}, context = {}) {
    const clockOutTime = context.clockOutTime || new Date().toISOString();
    const shift = context.shift || readRecords("staffSchedule").find((item) => item.id === openRecord.scheduleShiftId);
    const exception = context.exception || clockOutExceptionForShift(shift, new Date(clockOutTime));
    const reason = String(context.reason || "").trim();

    const existingNote = String(openRecord.note || "").replace(/^Open clock-in\s*\|\s*/, "");
    const noteParts = [existingNote];
    if (exception.type) noteParts.push(exception.type);
    if (reason) noteParts.push("Clock-out reason: " + reason);

    const record = await saveTimeEntry({
      id: openRecord.id,
      helperName: openRecord.helperName || helperName.value || currentUser?.name || "Unknown staff",
      helperEmail: openRecord.helperEmail || helperEmail.value || currentUser?.email || "",
      clockInTime: openRecord.clockInTime || activeClockIn.clockInTime,
      clockOutTime,
      note: noteParts.filter(Boolean).join(" | "),
      scheduleShiftId: openRecord.scheduleShiftId || shift?.id || "",
      scheduleException: openRecord.scheduleException || "",
      clockInException: openRecord.clockInException || "",
      clockInVarianceMinutes: openRecord.clockInVarianceMinutes || 0,
      clockInExceptionReason: openRecord.clockInExceptionReason || "",
      clockOutException: exception.type || "",
      clockOutVarianceMinutes: exception.varianceMinutes || 0,
      clockOutExceptionReason: reason,
    }, { silent: true });

    activeClockIn = "";
    localStorage.removeItem("cth-active-clock-in");
    updateTimeDisplays();
    const shiftText = shift ? " for " + formatShiftTime(shift) : "";
    showToast("Timesheet submitted" + shiftText + " with " + Number(record.hours || 0).toFixed(2) + " hours recorded.");
    return record;
  }

  async function submitClockExceptionForm(formEl) {
    const mode = formEl.dataset.mode || "in";
    const reason = String(formEl.elements.reason?.value || "").trim();
    const shift = readRecords("staffSchedule").find((item) => item.id === formEl.dataset.shiftId);
    const exception = {
      type: formEl.dataset.exceptionType || "",
      varianceMinutes: Number(formEl.dataset.varianceMinutes || 0),
      requiresReason: Boolean(formEl.elements.reason?.required),
    };

    if (exception.requiresReason && !reason) {
      showToast("Reason is required.");
      return null;
    }

    if (mode === "out") {
      const openRecord = readRecords("timesheet").find((record) => record.id === formEl.dataset.recordId);
      if (!openRecord) {
        showToast("Open clock-in record was not found.");
        return null;
      }
      const saved = await completeClockOutWithContext(openRecord, { shift, exception, reason });
      if (saved) $("#detailDialog").close();
      return saved;
    }

    const saved = await startClockInWithContext({ shift, exception, reason });
    if (saved) $("#detailDialog").close();
    return saved;
  }

  $("#clockInButton").addEventListener("click", async (event) => {
    if (!helperIsLoggedIn()) {
      showToast("Sign in first.");
      return;
    }
    const clockButton = event.currentTarget;
    clockButton.disabled = true;
    clockButton.setAttribute("aria-busy", "true");
    try {
      if (!activeClockIn?.clockInTime) syncActiveClockInFromOpenRecord();

      if (activeClockIn?.clockInTime) {
        let openRecord = readRecords("timesheet").find((record) => record.id === activeClockIn.id);
        if (!openRecord) openRecord = syncActiveClockInFromOpenRecord();

        if (!openRecord) {
          showToast("Clock-in record was not found. Clock in again.");
          activeClockIn = "";
          localStorage.removeItem("cth-active-clock-in");
          updateTimeDisplays();
          return;
        }

        const shift = readRecords("staffSchedule").find((item) => item.id === openRecord.scheduleShiftId)
          || nearestShiftForStaff(openRecord.helperEmail || helperEmail.value || currentUser.email, new Date());
        const exception = clockOutExceptionForShift(shift, new Date());

        if (exception.type) {
          openClockExceptionPopup({ mode: "out", recordId: openRecord.id, shift, exception });
          return;
        }

        await completeClockOutWithContext(openRecord, { shift, exception });
        return;
      }

      const now = new Date();
      const matchingShift = currentShiftForStaff(helperEmail.value || currentUser.email, now);
      const nearestShift = matchingShift || nearestShiftForStaff(helperEmail.value || currentUser.email, now);
      const exception = clockInExceptionForShift(matchingShift || nearestShift, now);

      if (exception.type) {
        openClockExceptionPopup({ mode: "in", shift: matchingShift || nearestShift, exception });
        return;
      }

      await startClockInWithContext({ shift: matchingShift || nearestShift, exception });
    } catch (error) {
      console.warn("Clock action failed.", error);
      showToast("Clock action failed: " + error.message);
    } finally {
      clockButton.disabled = false;
      clockButton.removeAttribute("aria-busy");
    }
		  });
	  $("#openTimesheetEditButton")?.addEventListener("click", () => openTimesheetEditPopup());
	  $("#timesheetTabs")?.addEventListener("click", (event) => {
	    const button = event.target.closest("[data-timesheet-tab]");
	    if (!button) return;
	    setTimesheetTab(button.dataset.timesheetTab);
	  });
	  $("#timesheetPage").addEventListener("click", async (event) => {
	    const action = event.target.closest("[data-action]");
	    if (action) {
	      if (action.dataset.action === "schedule-prev-week") {
	        scheduleWeekDate = addDays(scheduleWeekStartString(), -7);
	        renderTimesheet();
	        return;
	      }
	      if (action.dataset.action === "schedule-this-week") {
	        scheduleWeekDate = todayDate();
	        renderTimesheet();
	        return;
	      }
	      if (action.dataset.action === "schedule-next-week") {
	        scheduleWeekDate = addDays(scheduleWeekStartString(), 7);
	        renderTimesheet();
	        return;
	      }
	      if (action.dataset.action === "duplicate-shift") {
	        duplicateScheduleShift(action.dataset.id);
	        return;
	      }
	      if (action.dataset.action === "copy-shift-days") {
	        openCopyShiftToDaysPopup(action.dataset.id);
	        return;
	      }
	      if (action.dataset.action === "edit-shift") {
	        const record = readRecords("staffSchedule").find((item) => item.id === action.dataset.id && !item.removed);
	        if (record) openScheduleShiftPopup(record);
	        return;
	      }
	      if (action.dataset.action === "review-time-off") {
	        const record = readRecords("timeOffRequest").find((item) => item.id === action.dataset.id && !item.removed);
	        if (record) openTimeOffReviewPopup(record);
	        return;
	      }
	      if (action.dataset.action === "revise-time-off") {
	        const record = readRecords("timeOffRequest").find((item) => item.id === action.dataset.id && !item.removed);
	        if (record) openTimeOffRequestPopup(record);
	        return;
	      }
	      if (action.dataset.action === "cancel-time-off-request") {
	        const record = readRecords("timeOffRequest").find((item) => item.id === action.dataset.id && !item.removed);
	        if (record) openTimeOffCancellationPopup(record);
	        return;
	      }
	      if (action.dataset.action === "edit-holiday") {
	        const record = readRecords("kennelHoliday").find((item) => item.id === action.dataset.id && !item.removed);
	        if (record) openHolidayPopup(record);
	        return;
	      }
	    }
	  });
	  $("#openScheduleShiftButton")?.addEventListener("click", () => openScheduleShiftPopup());
	  $("#openBulkScheduleButton")?.addEventListener("click", (...args) => openBulkSchedulePopup(...args));
	  $("#copyScheduleDayButton")?.addEventListener("click", (...args) => openCopyDaySchedulePopup(...args));
	  $("#openScheduleTemplatesButton")?.addEventListener("click", (...args) => openScheduleTemplatesPopup(...args));
	  $("#copyLastWeekScheduleButton")?.addEventListener("click", (...args) => copyLastWeekSchedule(...args));
	  $("#publishScheduleButton")?.addEventListener("click", async () => {
	    const published = await publishScheduleWeek();
	    if (published) showToast("Schedule published.");
	  });
	  $("#openTimeOffRequestButton")?.addEventListener("click", () => openTimeOffRequestPopup());
	  $("#openHolidayButton")?.addEventListener("click", () => openHolidayPopup());
	  $("#notificationBellButton")?.addEventListener("click", async () => {
	    const panel = $("#notificationPanel");
	    const opening = panel.hidden;
	    panel.hidden = !opening;
	    renderNotifications();
	    if (!opening || localTestMode || !supabaseClient) return;
	    const summary = $("#notificationPanelSummary");
	    if (summary) summary.textContent = "Loading alerts...";
	    try {
	      // Refresh dog status alongside alerts so archives from other sessions apply.
	      if (remoteLoadPromise) await remoteLoadPromise.catch(() => {});
	      await loadRemoteRecords({
	        types: ["notificationLog", "notificationPreference", "ownedDog"],
	        pageId: activePageId(),
	        fullRefresh: true,
	        showLoader: false,
	        quiet: true,
	      });
	    } catch (error) {
	      console.warn("Alerts could not be refreshed on demand.", error);
	      showToast("Alerts could not refresh. Try again.");
	    }
	    renderNotifications();
	  });
	  $("#markAllNotificationsReadButton")?.addEventListener("click", markAllNotificationsRead);
	  $("#showReadNotificationsButton")?.addEventListener("click", () => {
	    showReadNotifications = !showReadNotifications;
	    visibleReadNotificationCount = 4;
	    renderNotifications();
	  });
	  $("#notificationList")?.addEventListener("click", (event) => {
	    const showMore = event.target.closest('[data-action="show-more-read-notifications"]');
	    if (showMore) {
	      visibleReadNotificationCount = Math.min(visibleReadNotificationCount + 4, MAX_READ_NOTIFICATIONS);
	      renderNotifications();
	      return;
	    }
	    const retry = event.target.closest('[data-action="retry-notification-delivery"]');
	    if (retry) {
	      event.preventDefault();
	      event.stopPropagation();
	      const originalLabel = retry.textContent;
	      retry.disabled = true;
	      retry.textContent = "Sending...";
	      retryNotificationDelivery(retry.dataset.id).then((notification) => {
	        const sent = String(notification?.deliveryStatus || "").toLowerCase() === "sent";
	        showDetailDialog(
	          sent ? "Email Sent" : "Email Not Sent",
	          \`<p>\${escapeHtml(sent ? "The saved customer update email was sent successfully." : "The email retry did not complete.")}</p>\${notification?.deliveryError ? \`<p>\${escapeHtml(notification.deliveryError)}</p>\` : ""}\`,
	        );
	      }).catch((error) => {
	        showDetailDialog("Email Not Sent", \`<p>\${escapeHtml(error.message || String(error))}</p>\`);
	      }).finally(() => {
	        retry.disabled = false;
	        retry.textContent = originalLabel;
	      });
	      return;
	    }
	    const item = event.target.closest('[data-action="open-notification"]');
	    if (item) openNotification(item.dataset.id).catch((error) => {
	      console.warn("Alert could not be opened.", error);
	      showToast("The alert could not be opened. Refresh and try again.");
	    });
	  });
	  $("#notificationList")?.addEventListener("keydown", (event) => {
	    if (!['Enter', ' '].includes(event.key)) return;
	    const item = event.target.closest('[data-action="open-notification"]');
	    if (!item) return;
	    event.preventDefault();
	    item.click();
	  });
	  $("#timesheetRows").addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="edit-time"]');
    if (!button) return;
    const record = readRecords("timesheet").find((item) => item.id === button.dataset.id);
    if (!record || !canEditOwnToday(record)) {
      showToast("Only today's time entry can be edited by the staff member. Admin can edit older entries.");
      return;
    }
    openTimesheetEditPopup(record);
  });

  $("#ownedLastBath").addEventListener("change", () => ($("#ownedNextBath").value = nextBathFromFrequency($("#ownedLastBath").value, numberFrom($("#ourDogForm").elements.bathIntervalDays?.value, careDefaults.bathIntervalDays))));
  $("#ourDogForm").elements.bathIntervalDays.addEventListener("change", () => ($("#ownedNextBath").value = nextBathFromFrequency($("#ownedLastBath").value, numberFrom($("#ourDogForm").elements.bathIntervalDays?.value, careDefaults.bathIntervalDays))));
  $("#ownedLastHeat").addEventListener("change", updateOwnedDogHeatEstimateFields);
  $("#ownedDogSex").addEventListener("change", (...args) => syncOwnedDogTabAvailability(...args));
  ["ownedNextRabiesDate", "ownedNextDhppDate", "ownedNextBordetellaDate", "ownedHeartwormDate", "ownedNextHeartwormDate"].forEach((id) => document.getElementById(id)?.addEventListener("change", updateOwnedHealthDueWarnings));
  $("#ownedDogSearch").addEventListener("input", () => {
    ownedDogVisibleLimit = OWNED_DOG_RENDER_PAGE_SIZE;
    renderOwnedDogs();
  });
  $("#ownedDogCareFilters").addEventListener("click", (event) => {
    const infoButton = event.target.closest('[data-action="owned-special-care-info"]');
    if (infoButton) {
      event.preventDefault();
      event.stopPropagation();
      openOwnedDogSpecialCareInfo();
      return;
    }
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    ownedDogCareFilter = button.dataset.filter || "All";
    ownedDogVisibleLimit = OWNED_DOG_RENDER_PAGE_SIZE;
    $$("#ownedDogCareFilters [data-filter]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderOwnedDogs();
  });
  $("#ownedDogListStatus")?.addEventListener("click", (event) => {
    if (!event.target.closest('[data-action="load-more-owned-dogs"]')) return;
    ownedDogVisibleLimit += OWNED_DOG_RENDER_PAGE_SIZE;
    renderOwnedDogs();
  });
  $("#ownedDogProfileTabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-owned-profile-tab]");
    if (!button || button.disabled) return;
    setOwnedDogActiveTab(button.dataset.ownedProfileTab);
  });
  $("#boardingDogProfileTabs")?.addEventListener("click", (event) => {
    const action = event.target.closest('[data-action="open-boarding-medical-behavior-note"]');
    if (action) {
      event.preventDefault();
      openBoardingMedicalBehaviorNotePopup(activeBoardingDog(), boardingStayReferenceFromAction(action));
      return;
    }
    const button = event.target.closest("[data-boarding-profile-tab]");
    if (!button || button.disabled) return;
    setBoardingDogActiveTab(button.dataset.boardingProfileTab);
  });
  $("#ownedDogColumnManager").addEventListener("click", (event) => {
    const control = event.target.closest("[data-action]");
    if (!control) return;
    updateTableColumnConfig(control.dataset.table, control.dataset.column, control.dataset.action);
  });
  $("#ownedDogColumnManager").addEventListener("dragstart", (event) => {
    const chip = event.target.closest(".column-chip");
    if (chip) event.dataTransfer.setData("text/plain", \`\${chip.dataset.table}:\${chip.dataset.column}\`);
  });
  $("#ownedDogColumnManager").addEventListener("dragover", (event) => {
    if (event.target.closest(".column-chip")) event.preventDefault();
  });
  $("#ownedDogColumnManager").addEventListener("drop", (event) => {
    const target = event.target.closest(".column-chip");
    if (!target) return;
    event.preventDefault();
    const [table, sourceColumn] = event.dataTransfer.getData("text/plain").split(":");
    reorderTableColumn(table, sourceColumn, target.dataset.column);
  });
  $("#ownedDogTableHead").addEventListener("dblclick", (event) => {
    const header = event.target.closest("[data-sort-column]");
    if (header) setTableSort("ownedDog", header.dataset.sortColumn);
  });
  $("#ownedDogTableHead").addEventListener("dragstart", (...args) => handleTableHeaderDragStart(...args));
  $("#ownedDogTableHead").addEventListener("dragover", (...args) => handleTableHeaderDragOver(...args));
  $("#ownedDogTableHead").addEventListener("drop", (...args) => handleTableHeaderDrop(...args));
  $("#ownedDogTableHead").addEventListener("dragend", (...args) => handleTableHeaderDragEnd(...args));
  $("#addOwnedDogButton").addEventListener("click", () => openOwnedDog());
  $("#closeOwnedDogDialogButton")?.addEventListener("click", closeOwnedDogModal);
  $("#cancelOwnedDogEdit").addEventListener("click", closeOwnedDogModal);
  $("#archiveOwnedDogButton").addEventListener("click", () => openOwnedDogArchiveConfirm(activeOwnedDog()));
  $("#deleteOwnedDogButton").addEventListener("click", async () => {
    if (currentRole() !== "admin") {
      showToast("Admin access required to delete a dog profile.");
      return;
    }
    const dog = activeOwnedDog();
    if (!dog) return;
    if (!window.confirm(\`Remove \${dog.callName || dog.showName || "this dog"} from Our Dogs?\`)) return;
    const updated = await markRecordRemoved("ownedDog", dog.id);
    closeOwnedDogModal({ skipHistory: true });
    renderOwnedDogs();
    if (activePageId() === "boardingDogsPage") renderBoardingDogs();
    showDetailDialog("Dog Removed", \`<p>\${escapeHtml(updated?.callName || updated?.showName || "Dog")} has been removed from the active dog list.</p>\`);
  });
  $("#editOwnedDogButton").addEventListener("click", () => {
    setOwnedFormLocked(false);
    $("#deleteOwnedDogButton").hidden = currentRole() !== "admin";
    showToast("Dog record unlocked for editing.");
  });
  $("#ownedDogPhotoPicker").addEventListener("click", () => handleDogPhotoClick("owned"));
  $("#ownedDogPhotoInput").addEventListener("change", async () => previewSelectedDogPhoto("owned"));
  $("#uploadOwnedDogFilesButton")?.addEventListener("click", async () => {
    const dog = activeOwnedDog();
    if (!dog?.id) {
      showToast("Save the dog before uploading files.");
      return;
    }
    const input = $("#ownedDogDocumentFiles");
    startPageActivityProgress("ourDogsPage", "Uploading dog files");
    try {
      const uploads = await uploadOwnedDogDocumentFiles(input, dog.id);
      if (!uploads.length) {
        finishPageActivityProgress("ourDogsPage", "No files uploaded");
        return;
      }
      const documents = [...ownedDogDocumentItems(dog), ...uploads];
      const updated = await updateOwnedDogDocuments(documents);
      if (input) input.value = "";
      finishPageActivityProgress("ourDogsPage", "Upload complete");
      if (updated) showToast(\`\${uploads.length} file\${uploads.length > 1 ? "s" : ""} added.\`);
    } catch (error) {
      failPageActivityProgress("ourDogsPage", "Upload failed");
      throw error;
    }
  });
  $("#ownedDogFileList")?.addEventListener("click", async (event) => {
    const action = event.target.closest("[data-action]");
    if (!action || action.dataset.action === "view-media") return;
    const dog = activeOwnedDog();
    if (!dog) return;
    const documents = ownedDogDocumentItems(dog);
    if (action.dataset.action === "save-owned-file-name") {
      const card = action.closest("[data-file-id]");
      const input = card?.querySelector('[data-action="rename-owned-file-input"]');
      const nextName = input?.value.trim();
      if (!nextName) {
        showToast("File name cannot be blank.");
        return;
      }
      await updateOwnedDogDocuments(documents.map((file) => (file.id === action.dataset.id ? { ...file, name: nextName } : file)));
      showToast("File renamed.");
    }
    if (action.dataset.action === "remove-owned-file") {
      await updateOwnedDogDocuments(documents.filter((file) => file.id !== action.dataset.id));
      showToast("File removed from this dog.");
    }
  });
  $("#ownedDogTableBody").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (button) {
      handleOwnedDogRosterAction(button);
      return;
    }
    const row = event.target.closest("tr[data-id]");
    if (!row) return;
    const record = readRecords("ownedDog").find((dog) => dog.id === row.dataset.id);
    if (record) openOwnedWorkspace(record);
  });
  $("#ownedDogMobileCards")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (button) {
      handleOwnedDogRosterAction(button);
      return;
    }
    const card = event.target.closest(".mobile-roster-card[data-id]");
    if (!card) return;
    const record = readRecords("ownedDog").find((dog) => dog.id === card.dataset.id && !dog.removed);
    if (record) openOwnedDogOverviewPopup(record);
  });
  $("#ownedDogTableBody").addEventListener("dblclick", (event) => {
    const row = event.target.closest("tr[data-id]");
    if (!row) return;
    const record = readRecords("ownedDog").find((dog) => dog.id === row.dataset.id);
    if (record) openOwnedDogOverviewPopup(record);
  });
  $("#ourDogForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    if (formEl.dataset.ownedDogSubmitting === "true") {
      showToast("Dog save is already processing.");
      return;
    }
    let record = null;
    let syncError = null;
    try {
      setOwnedDogSubmitting(formEl, true, "Saving dog...");
      const existing = activeOwnedDog() || {};
      const formData = formPayload(formEl);
      delete formData.weightLbs;
      if (!validateForm(formEl)) {
        setOwnedDogSaveStatus("Fix the highlighted fields before saving.", "error");
        return;
      }
      startPageActivityProgress("ourDogsPage", "Saving dog profile");
      const dogId = existing.id || formData.id || uid("ownedDog");
      const photo = await durableDogPhoto("owned", existing, formData, $("#ownedDogPhotoInput"), dogId);
      const isFemale = formData.sex === "Female";
      const normalizedExisting = normalizeOwnedDogCare(existing);
      const bathIntervalDays = nonNegativeNumberFrom(formData.bathIntervalDays, nonNegativeNumberFrom(normalizedExisting.bathIntervalDays, careDefaults.bathIntervalDays));
      const heat = ownedDogHeatCycleEstimate({ ...normalizedExisting, sex: formData.sex, lastHeat: formData.lastHeat });
      const profileHealthLogs = ownedDogMedicalHistoryEntriesFromProfileSave(normalizedExisting, formData);
      const payload = {
        ...existing,
        type: "ownedDog",
        id: dogId,
        removed: false,
        removedAt: "",
        removedBy: "",
        submittedAt: existing.submittedAt || new Date().toISOString(),
        ...formData,
        medicalCareNotes: String(formData.medicalCareNotes || "").trim(),
        specialCare: "",
        generalCareNotes: "",
        rabiesGoodThreeYears: formEl.elements.rabiesGoodThreeYears?.checked ? "Yes" : "",
        exerciseFrequencyDays: nonNegativeNumberFrom(formData.exerciseFrequencyDays, nonNegativeNumberFrom(normalizedExisting.exerciseFrequencyDays, careDefaults.exerciseFrequencyDays)),
        trainingFrequencyDays: nonNegativeNumberFrom(formData.trainingFrequencyDays, nonNegativeNumberFrom(normalizedExisting.trainingFrequencyDays, careDefaults.trainingFrequencyDays)),
        bathIntervalDays,
        heatCycleLengthDays: heat.cycleLengthDays,
        nextBath: formData.nextBath || nextBathFromFrequency(formData.lastBath, bathIntervalDays),
        lastHeat: isFemale ? formData.lastHeat : "",
        nextHeat: heat.nextHeat,
        heatCycle: isFemale ? formData.heatCycle || "" : "",
        heatCycleStatus: isFemale ? formData.heatCycleStatus || "" : "",
        heatCycleNotes: isFemale ? formData.heatCycleNotes || "" : "",
        profilePhotoUrl: photo.profilePhotoUrl,
        profilePhotoPath: photo.profilePhotoPath,
        profilePhotoData: photo.profilePhotoData,
        profilePhotoMeta: photo.profilePhotoMeta || existing.profilePhotoMeta || {},
        exerciseLogs: normalizedExisting.exerciseLogs || [],
        trainingLogs: normalizedExisting.trainingLogs || [],
        bathHistory: normalizedExisting.bathHistory || [],
        heatHistory: isFemale ? normalizedExisting.heatHistory || [] : [],
        careNotesHistory: [...profileHealthLogs, ...(normalizedExisting.careNotesHistory || [])],
        documents: normalizedExisting.documents || [],
      };
      record = upsertRecord("ownedDog", payload);
      try {
        await sendPayload(record);
      } catch (error) {
        syncError = friendlyNetworkError(error);
      }
      if (typeof syncOwnedDogBathTask === "function") {
        try {
          await syncOwnedDogBathTask(record);
        } catch (error) {
          console.warn("Owned dog bath task sync failed after dog save.", error);
        }
      }
      formFieldByName(formEl, "id").value = record.id;
      setOwnedCareEntryVisibility(!ownedDogIsArchived(record));
      setDogPhoto("owned", record);
      renderOwnedActivity(record);
      renderOwnedDogFiles(record);
      renderOwnedDogs();
      if (activePageId() === "boardingDogsPage") renderBoardingDogs();
      if (activePageId() === "dashboardPage") renderDashboard();
      if (typeof refreshOwnedWorkspace === "function") refreshOwnedWorkspace();
      selectedDogPhotos.owned = null;
      syncOwnedDogTabAvailability(record);
      setOwnedFormLocked(false);
      const dogName = record.callName || record.showName || "Dog";
      if (syncError) {
        setOwnedDogSaveStatus("Saved on this device, but database sync failed.", "error");
        finishPageActivityProgress("ourDogsPage", "Saved locally");
        showDetailDialog("Dog Saved Locally Only", \`<p>\${escapeHtml(dogName)} was saved on this device, but it did not sync to the database.</p><p><strong>Reason:</strong> \${escapeHtml(syncError)}</p><p>Keep this record open and tap Save Dog again after checking the connection or refreshing the app.</p>\`);
      } else if (photo.photoError) {
        setOwnedDogSaveStatus("Dog saved. Photo upload failed.", "error");
        finishPageActivityProgress("ourDogsPage", "Saved without photo");
        showDetailDialog("Dog Saved Without Photo", \`<p>\${escapeHtml(dogName)} has been saved, but the profile photo could not be uploaded: \${escapeHtml(photo.photoError)}</p>\`);
      } else {
        setOwnedDogSaveStatus("Dog saved successfully.", "success");
        finishPageActivityProgress("ourDogsPage", "Dog saved");
        finishOwnedWorkspaceEdit();
        showToast(dogName + " saved.");
      }
    } catch (error) {
      const reason = friendlyNetworkError(error);
      setOwnedDogSaveStatus("Dog was not saved.", "error");
      failPageActivityProgress("ourDogsPage", "Save failed");
      showDetailDialog("Dog Not Saved", \`<p>The dog record could not be saved.</p><p><strong>Reason:</strong> \${escapeHtml(reason)}</p>\`);
    } finally {
      setOwnedDogSubmitting(formEl, false);
      if (record) $("#ownedDogSaveButton").textContent = "Update";
    }
  });
  $("#addTreadmillLog").addEventListener("click", () => {
    addOwnedLog("Treadmill", Number($("#ownedTreadmillMinutes").value || 0));
    $("#ownedTreadmillMinutes").value = "";
  });
  $("#addScooterLog").addEventListener("click", () => {
    addOwnedLog("Scooter", Number($("#ownedScooterMinutes").value || 0));
    $("#ownedScooterMinutes").value = "";
  });
  $("#addYardRunLog").addEventListener("click", () => {
    addOwnedLog("Yard Run", Number($("#ownedYardRunMinutes").value || 0));
    $("#ownedYardRunMinutes").value = "";
  });
  $("#addBathLog").addEventListener("click", () => {
    addOwnedLog("Bath", "", $("#ownedBathNote").value);
    $("#ownedBathNote").value = "";
  });
  $("#addTrainingLog").addEventListener("click", () => {
    addOwnedLog("Training", "", $("#ownedTrainingEntry").value);
    $("#ownedTrainingEntry").value = "";
  });
  $("#ownedActivityFilter").addEventListener("change", () => renderOwnedActivity());
  $("#ownedActivityHistory").addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="remove-owned-log"]');
    if (!button) return;
    event.preventDefault();
    await removeOwnedLog(button.dataset.id);
  });

  $("#boardingDogSearch").addEventListener("input", () => {
    boardingRosterVisibleLimit = BOARDING_ROSTER_RENDER_PAGE_SIZE;
    renderBoardingDogs();
  });
  $("#boardingDogRosterTabs")?.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-boarding-filter]");
    if (!button) return;
    boardingDogRosterFilter = button.dataset.boardingFilter;
    boardingDogPriorityFilter = "";
    boardingRosterVisibleLimit = BOARDING_ROSTER_RENDER_PAGE_SIZE;
    await loadBoardingDogRosterRecords(boardingDogRosterFilter);
  });
  $("#boardingViewToggle")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-view]");
    if (button) {
      handleBoardingViewToggle(button.dataset.view);
      renderBoardingDogs();
    }
  });
  $("#boardingRosterStatus")?.addEventListener("click", async (event) => {
    if (!event.target.closest('[data-action="load-more-boarding-dogs"]')) return;
    const loadedRecords = consolidatedBoardingDogRecords().filter((record) => boardingDogMatchesRosterFilter(record));
    if (boardingRosterVisibleLimit < loadedRecords.length) {
      boardingRosterVisibleLimit += BOARDING_ROSTER_RENDER_PAGE_SIZE;
      renderBoardingDogs();
      return;
    }
    if (boardingRosterRemoteRowCount < boardingRosterRemoteTotalRows) {
      boardingRosterVisibleLimit += BOARDING_ROSTER_RENDER_PAGE_SIZE;
      await loadBoardingDogRosterRecords(boardingDogRosterFilter, { append: true });
    }
  });
  $("#boardingQueueGroups")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "boarding-queue-show-more") {
      const filterMap = {
        "Pending Approval": "Pending",
        "Today Drop-offs": "Active dogs",
        "Tomorrow Arrivals": "Active dogs",
        "In Kennel": "In Kennel",
        "Today Pickups": "Ready For Pickup",
      };
      boardingDogRosterFilter = filterMap[button.dataset.filter || ""] || "All Boarding Dogs";
      boardingDogPriorityFilter = "";
      boardingRosterVisibleLimit = BOARDING_ROSTER_RENDER_PAGE_SIZE;
      handleBoardingViewToggle("list");
      renderBoardingDogs();
      return;
    }
    if (button.dataset.action !== "open-queue-stay-status") return;
    const record = boardingDogRecordForDisplay(button.dataset.id);
    if (!record) return;
    const reference = boardingStayReferenceFromAction(button);
    const stayId = reference.stayId || (currentOrNextStay(record) || activeBoardingStay(record) || {}).id || "";
    if (stayId) openBoardingStayStatusMenu(record, { ...reference, stayId });
    else openBoardingDogToTab(record, "Boarding & Request");
  });
  $("#boardingCalendarView")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "boarding-calendar-month") {
      const delta = Number(button.dataset.monthDelta || 0);
      const currentMonth = boardingCalendarMonthKey(boardingCalendarMonth);
      boardingCalendarMonth = addMonths(currentMonth + "-01", delta).slice(0, 7);
      renderBoardingDogs();
      return;
    }
    if (button.dataset.action === "boarding-calendar-today") {
      boardingCalendarMonth = todayDate().slice(0, 7);
      renderBoardingDogs();
      return;
    }
    if (button.dataset.action === "toggle-calendar-status") {
      toggleBoardingCalendarStatus(button.dataset.status || "");
      return;
    }
    if (["open-calendar-dog", "open-calendar-stay"].includes(button.dataset.action)) {
      const record = boardingDogRecordForDisplay(button.dataset.id);
      if (record) openBoardingDogToTab(record, "Boarding & Request");
    }
  });
  $("#boardingOwnerAccountPanel")?.addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="link-boarding-owner"]');
    if (!button) return;
    const record = boardingDogRecordForDisplay(button.dataset.id);
    if (record) await linkBoardingDogOwnerAccount(record);
  });
  $("#boardingDogTableSettingsButton")?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const panel = $("#boardingDogColumnManager");
    setTableSettingsPopoverOpen("#boardingDogTableSettingsButton", "#boardingDogColumnManager", Boolean(panel?.hidden));
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest(".table-settings-shell")) return;
    setTableSettingsPopoverOpen("#boardingDogTableSettingsButton", "#boardingDogColumnManager", false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setTableSettingsPopoverOpen("#boardingDogTableSettingsButton", "#boardingDogColumnManager", false);
  });
  $("#boardingDogColumnManager").addEventListener("click", (event) => {
    const control = event.target.closest("[data-action]");
    if (!control) return;
    updateTableColumnConfig(control.dataset.table, control.dataset.column, control.dataset.action);
  });
  $("#boardingDogColumnManager").addEventListener("dragstart", (event) => {
    const chip = event.target.closest(".column-chip");
    if (chip) event.dataTransfer.setData("text/plain", \`\${chip.dataset.table}:\${chip.dataset.column}\`);
  });
  $("#boardingDogColumnManager").addEventListener("dragover", (event) => {
    if (event.target.closest(".column-chip")) event.preventDefault();
  });
  $("#boardingDogColumnManager").addEventListener("drop", (event) => {
    const target = event.target.closest(".column-chip");
    if (!target) return;
    event.preventDefault();
    const [table, sourceColumn] = event.dataTransfer.getData("text/plain").split(":");
    reorderTableColumn(table, sourceColumn, target.dataset.column);
  });
  $("#boardingDogTableHead").addEventListener("dblclick", (event) => {
    const header = event.target.closest("[data-sort-column]");
    if (header) setTableSort("boardingDog", header.dataset.sortColumn);
  });
  $("#boardingDogTableHead").addEventListener("dragstart", (...args) => handleTableHeaderDragStart(...args));
  $("#boardingDogTableHead").addEventListener("dragover", (...args) => handleTableHeaderDragOver(...args));
  $("#boardingDogTableHead").addEventListener("drop", (...args) => handleTableHeaderDrop(...args));
  $("#boardingDogTableHead").addEventListener("dragend", (...args) => handleTableHeaderDragEnd(...args));
  $("#addBoardingDogButton").addEventListener("click", () => openBoardingDog());
  $("#closeBoardingDogDialogButton")?.addEventListener("click", closeBoardingDogModal);
  $("#cancelBoardingDogEdit").addEventListener("click", closeBoardingDogModal);
  $("#deleteBoardingDogButton")?.addEventListener("click", () => {
    if (currentRole() !== "admin") {
      showToast("Admin access required to delete a boarding dog profile.");
      return;
    }
    const dog = activeBoardingDog();
    if (dog) openBoardingDogDeleteConfirm(dog);
  });
  $("#boardingDogPhotoPicker").addEventListener("click", () => handleDogPhotoClick("boarding"));
  $("#boardingDogForm").elements.spayNeuterStatus?.addEventListener("change", (event) => {
    syncDogPhotoSexClass($("#boardingDogPhotoPicker"), { spayNeuterStatus: event.target.value || "" });
  });
  $("#boardingDogPhotoInput").addEventListener("change", async () => autoSaveBoardingDogPhoto());
  $("#addBoardingCustomerUpdateButton")?.addEventListener("click", (...args) => addBoardingCustomerUpdate(...args));
  $("#uploadBoardingDogFilesButton")?.addEventListener("click", async () => {
    const dog = activeBoardingDog({ raw: true }) || activeBoardingDog();
    if (!dog?.id) {
      showToast("Save the boarding dog before uploading files.");
      return;
    }
    const input = $("#boardingDogUploadedFiles");
    startPageActivityProgress("boardingDogsPage", "Uploading boarding dog files");
    try {
      const uploads = await uploadBoardingDogDocumentFiles(input, dog.id);
      if (!uploads.length) {
        finishPageActivityProgress("boardingDogsPage", "No files uploaded");
        return;
      }
      const documents = [...boardingDogDocumentItems(dog), ...uploads];
      const updated = await updateBoardingDogDocuments(documents);
      if (input) input.value = "";
      finishPageActivityProgress("boardingDogsPage", "Upload complete");
      if (updated) showToast(\`\${uploads.length} file\${uploads.length > 1 ? "s" : ""} added.\`);
    } catch (error) {
      failPageActivityProgress("boardingDogsPage", "Upload failed");
      throw error;
    }
  });
  $("#boardingDogUploadedFileList")?.addEventListener("click", async (event) => {
    const action = event.target.closest("[data-action]");
    if (!action || action.dataset.action === "view-media") return;
    if (action.dataset.action === "save-boarding-file-name") {
      const card = action.closest("[data-file-id]");
      const input = card?.querySelector('[data-action="rename-boarding-file-input"]');
      await updateBoardingDogFileName({
        source: action.dataset.source || "",
        id: action.dataset.id || "",
        parentId: action.dataset.parentId || "",
        sourceRecordId: action.dataset.sourceRecordId || "",
        name: input?.value || "",
      });
    }
    if (action.dataset.action === "remove-boarding-file") {
      openBoardingDogFileRemoveConfirm(boardingDogFileReferenceFromAction(action));
    }
  });
  $("#boardingHistoryList")?.addEventListener("click", (event) => {
    const card = event.target.closest('[data-action="view-boarding-stay-history"]');
    if (!card) return;
    openBoardingStayHistory(activeBoardingDog(), boardingStayReferenceFromAction(card));
  });
  $("#boardingKennelLocationSelect")?.addEventListener("change", async (event) => {
    await updateBoardingKennelLocation(event.target.value);
  });
  $("#boardingDogTableBody").addEventListener("dblclick", (event) => {
    const row = event.target.closest("tr[data-id]");
    if (!row || row.dataset.source !== "boardingDog") return;
    openBoardingDog(boardingDogRecordForDisplay(row.dataset.id));
  });
  $("#boardingRequestFilterButton")?.addEventListener("click", () => {
    showDetailDialog("Filter Boarding Requests", boardingRequestFilterPopupHtml());
  });
  $("#boardingRequestRecords")?.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    const action = button?.dataset.action;
    if (action === "view-media") return;
    if (["approve-boarding-group", "cancel-boarding-group"].includes(action)) {
      event.stopPropagation();
      const nextStatus = action === "cancel-boarding-group" ? "Cancelled" : "Approved";
      await saveBoardingFamilyGroupStatus(button.dataset.groupKey || "", nextStatus);
      return;
    }
    if (["approve-boarding", "change-boarding", "cancel-boarding", "transition-boarding", "open-boarding-request-tab", "open-owner-update-for-stay"].includes(action)) {
      event.stopPropagation();
      const record = boardingDogRecordForDisplay(button.dataset.id);
      const reference = boardingStayReferenceFromAction(button);
      const stayId = reference.stayId || "";
      if (!record) return;
      if (action === "approve-boarding") {
        if (stayId) {
          await approveBoardingStay(record, stayId, reference);
        } else {
          if (!requireBoardingApprovalPreflight(record, boardingPrimaryStay(record) || {})) return;
          const customerNotificationEvent = boardingCustomerRequestStatusEventName(record, "Approved", {});
          const updated = upsertRecord("boardingDog", approveBoardingRecord(record));
          await sendPayload(updated);
          if (typeof syncBoardingServiceTasksForRecord === "function") await syncBoardingServiceTasksForRecord(updated, { render: false });
          if (customerNotificationEvent) await notifyIfNeeded(updated, customerNotificationEvent);
          renderBoardingDogs();
          renderBoardingRequests();
          renderCustomerRequests();
          showToast("Boarding request approved.");
        }
      }
      if (action === "change-boarding") {
        if (stayId) {
          openBoardingStayPopup(record, reference);
        } else {
          openBoardingDogToTab(record, "Boarding & Request");
        }
      }
      if (action === "open-boarding-request-tab") {
        openBoardingDogToTab(record, "Boarding & Request");
      }
      if (action === "open-owner-update-for-stay") {
        openOwnerUpdateAlert(record.id, reference);
      }
      if (action === "cancel-boarding") {
        const customerNotificationEvent = !stayId ? boardingCustomerRequestStatusEventName(record, "Cancelled", {}) : "";
        const updated = stayId
          ? await saveBoardingStayStatusTransition(record, stayId, "Cancelled", reference)
          : upsertRecord("boardingDog", withBoardingStatusTransition(record, "Cancelled") || record);
        if (!stayId) await sendPayload(updated);
        if (!stayId && customerNotificationEvent) await notifyIfNeeded(updated, customerNotificationEvent);
        renderBoardingDogs();
        renderBoardingRequests();
        renderCustomerRequests();
        if (!stayId) showToast("Boarding request cancelled.");
      }
      if (action === "transition-boarding") {
        const next = button.dataset.nextStatus;
        const options = stayId ? reference : {};
        if (next === "Checked In") {
          options.allowEarly = true;
          options.early = boardingTransitionIsEarly(record, next, options);
        }
        await handleBoardingTransition(record, next, options);
      }
      return;
    }
    const card = event.target.closest('[data-action="view-boarding-request"]');
    if (!card) return;
    const record = boardingDogRecordForDisplay(card.dataset.id);
    if (record) openCustomerRequestDetail(record, boardingStayReferenceFromAction(card));
  });
  $("#boardingDogTableBody").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    event.stopPropagation();
    const record = boardingDogRecordForDisplay(button.dataset.id);
    const reference = boardingStayReferenceFromAction(button);
    const stayId = reference.stayId || "";
    if (!record) return;
    if (button.dataset.action === "inline-boarding-status") {
      await handleInlineBoardingStatusClick(button);
      return;
    }
    if (button.dataset.action === "link-boarding-owner") {
      await linkBoardingDogOwnerAccount(record);
      return;
    }
    if (button.dataset.action === "approve-boarding") {
      if (stayId) {
        await approveBoardingStay(record, stayId, reference);
      } else {
        if (!requireBoardingApprovalPreflight(record, boardingPrimaryStay(record) || {})) return;
        const customerNotificationEvent = boardingCustomerRequestStatusEventName(record, "Approved", {});
        const updated = upsertRecord("boardingDog", approveBoardingRecord(record));
        await sendPayload(updated);
        if (typeof syncBoardingServiceTasksForRecord === "function") await syncBoardingServiceTasksForRecord(updated, { render: false });
        if (customerNotificationEvent) await notifyIfNeeded(updated, customerNotificationEvent);
        renderBoardingDogs();
        renderBoardingRequests();
        showToast("Boarding request approved.");
      }
    }
    if (button.dataset.action === "change-boarding") {
      openBoardingDog(record);
      setBoardingFormLocked(false);
    }
    if (button.dataset.action === "open-boarding-request-tab") {
      openBoardingDogToTab(record, "Boarding & Request");
    }
    if (button.dataset.action === "open-owner-update-for-stay") {
      openOwnerUpdateAlert(record.id, reference);
      return;
    }
    if (button.dataset.action === "open-boarding-medical-behavior-note") {
      openBoardingMedicalBehaviorNotePopup(record, reference);
      return;
    }
    if (button.dataset.action === "cancel-boarding") {
      const customerNotificationEvent = !stayId ? boardingCustomerRequestStatusEventName(record, "Cancelled", {}) : "";
      const updated = stayId
        ? await saveBoardingStayStatusTransition(record, stayId, "Cancelled", reference)
        : upsertRecord("boardingDog", withBoardingStatusTransition(record, "Cancelled") || record);
      if (!stayId) await sendPayload(updated);
      if (!stayId && customerNotificationEvent) await notifyIfNeeded(updated, customerNotificationEvent);
      renderBoardingDogs();
      renderBoardingRequests();
      renderCustomerRequests();
      if (!stayId) showToast("Boarding request cancelled.");
    }
    if (button.dataset.action === "transition-boarding") {
      const options = stayId ? reference : {};
      if (button.dataset.nextStatus === "Checked In") {
        options.allowEarly = true;
        options.early = boardingTransitionIsEarly(record, button.dataset.nextStatus, options);
      }
      await handleBoardingTransition(record, button.dataset.nextStatus, options);
    }
  });
  $("#boardingDogQuickCards")?.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const record = boardingDogRecordForDisplay(button.dataset.id);
    if (!record) return;
    if (button.dataset.action === "change-boarding") {
      openBoardingDogToTab(record, "Boarding & Request");
      return;
    }
    if (button.dataset.action === "inline-boarding-status") {
      await handleInlineBoardingStatusClick(button);
      return;
    }
    if (button.dataset.action === "open-owner-update-for-stay") {
      openOwnerUpdateAlert(record.id, boardingStayReferenceFromAction(button));
      return;
    }
    if (button.dataset.action === "open-boarding-medical-behavior-note") {
      openBoardingMedicalBehaviorNotePopup(record, boardingStayReferenceFromAction(button));
      return;
    }
    if (button.dataset.action === "open-boarding-belongings") {
      openBoardingBelongingsPopup(record, boardingStayReferenceFromAction(button));
      return;
    }
    if (button.dataset.action === "open-boarding-special-care") {
      openBoardingSpecialCarePopup(record, boardingStayReferenceFromAction(button));
      return;
    }
    if (button.dataset.action === "open-boarding-services") {
      openBoardingServicesPopup(record, boardingStayReferenceFromAction(button));
      return;
    }
    if (button.dataset.action === "open-mobile-stay-status-menu") {
      const reference = boardingStayReferenceFromAction(button);
      openBoardingStayStatusMenu(record, { ...reference, stayId: reference.stayId || (currentOrNextStay(record) || activeBoardingStay(record) || {}).id });
      return;
    }
    if (button.dataset.action === "quick-approve-boarding") {
      const reference = boardingStayReferenceFromAction(button);
      const updated = reference.stayId
        ? await approveBoardingStay(record, reference.stayId, reference)
        : await saveBoardingStatusTransition(record, "Approved");
      if (updated && !reference.stayId) showToast("Boarding request approved.");
      return;
    }
    if (button.dataset.action === "quick-boarding-transition") {
      const allowEarly = button.dataset.allowEarly === "true";
      const reference = boardingStayReferenceFromAction(button);
      const options = reference.stayId ? reference : {};
      options.allowEarly = allowEarly;
      options.early = allowEarly && boardingTransitionIsEarly(record, button.dataset.nextStatus, options);
      await handleBoardingTransition(record, button.dataset.nextStatus, options);
    }
  });
  $("#customerDogUploadCards")?.addEventListener("click", (event) => {
    if (event.target.closest('[data-action="view-media"]')) return;
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "open-linked-boarding-dog") {
      const record = boardingDogRecordForDisplay(button.dataset.id);
      if (record) {
        openBoardingDog(record);
        setBoardingFormLocked(false);
      }
      return;
    }
    if (button.dataset.action === "create-boarding-from-customer-dog") {
      const dog = readRecords("customerDog").find((item) => item.id === button.dataset.id && !item.removed);
      if (dog) {
        openBoardingDog(boardingDraftFromCustomerDog(dog));
        setBoardingFormLocked(false);
        showToast(\`\${dog.dogName || "Customer dog"} was loaded into a new boarding profile. Review and save it.\`);
      }
    }
  });
  $("#boardingDogForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    if (boardingPhotoSavePending()) {
      showToast("Please wait for the photo to finish saving.");
      return;
    }
    if (formEl.dataset.boardingDogSubmitting === "true") {
      showToast("Boarding dog save is already processing.");
      return;
    }
    try {
      setBoardingDogSubmitting(formEl, true, "Saving boarding dog...");
      const formData = formPayload(formEl);
      const combinedStatus = combinedDogSpayNeuterStatus(formData);
      const derivedSex = sexFromCombinedDogSpayNeuterStatus(combinedStatus) || formData.sex || "";
      if (formEl.elements.sex) formEl.elements.sex.value = derivedSex;
      if (!validateForm(formEl)) {
        setBoardingDogSaveStatus("Fix the highlighted fields before saving.", "error");
        return;
      }
      startPageActivityProgress("boardingDogsPage", "Saving boarding dog");
      let existing = activeBoardingDog() || {};
      if (!existing.id) {
        existing = findMatchingBoardingDogProfile(formData) || {};
      }
      existing = await resolveCanonicalBoardingDogForSave(
        existing.id ? existing : { ...existing, ...formData },
        matchingCustomerDogForBoardingProfile(existing.id ? existing : formData) || {},
      );
      const isNewBoardingDog = !existing.id;
      const dogId = existing.id || formData.id || uid("boardingDog");
      const timestamp = new Date().toISOString();
      const currentStatus = existing.id ? normalizeBoardingStatus(existing) : "Approved";
      const selectedStatus = currentStatus;
      const photo = await durableDogPhoto("boarding", existing, formData, $("#boardingDogPhotoInput"), dogId);
      const vaccinationUploads = await uploadVaccinationFiles($("#boardingDogVaccinationFiles"), dogId);
      const documentUploads = await uploadBoardingDogDocumentFiles($("#boardingDogUploadedFiles"), dogId);
      const statusHistory = existing.statusHistory || [];
      const statusScopedStays = existing.stays || [];
      let payload = {
	        ...existing,
	        type: "boardingDog",
	        submittedAt: existing.submittedAt || timestamp,
	        ...formData,
	        id: dogId,
	        sex: derivedSex || formData.sex || existing.sex || "",
	        spayNeuterStatus: combinedStatus || formData.spayNeuterStatus || existing.spayNeuterStatus || "",
	        ownerEmail: normalizeEmail(formData.ownerEmail),
        customerEmail: normalizeEmail(formData.customerEmail || formData.ownerEmail || existing.customerEmail),
        linkedOwnerEmail: normalizeEmail(formData.ownerEmail || existing.linkedOwnerEmail),
        secondaryOwnerEmail: normalizeEmail(formData.secondaryOwnerEmail),
        boardingStatus: selectedStatus,
        statusHistory,
        entrySource: existing.entrySource || (existing.customerRequest ? "customer" : "staff-admin"),
        rabiesGoodThreeYears: formEl.elements.rabiesGoodThreeYears.checked ? "Yes" : "",
        dhppGoodThreeYears: formEl.elements.dhppGoodThreeYears?.checked ? "Yes" : "",
        rabiesDuration: formEl.elements.rabiesGoodThreeYears.checked ? "3 years" : "",
        dhppDuration: formEl.elements.dhppGoodThreeYears?.checked ? "3 years" : "",
        flags: formEl.querySelector('[name="boardingFlags"]') ? checkedFrom(formEl, "boardingFlags") : existing.flags || [],
        profilePhotoUrl: photo.profilePhotoUrl,
        profilePhotoPath: photo.profilePhotoPath,
        profilePhotoData: photo.profilePhotoData,
        profilePhotoMeta: photo.profilePhotoMeta || existing.profilePhotoMeta || {},
        documents: [...boardingDogDocumentItems(existing), ...documentUploads],
        vaccinationRecords: [...(existing.vaccinationRecords || []), ...vaccinationUploads],
        vaccinationFiles: [...(existing.vaccinationRecords || []), ...vaccinationUploads].map((file) => file.name).join(", "),
        stays: statusScopedStays,
        checkedInAt: selectedStatus === "Checked In" ? existing.checkedInAt || timestamp : existing.checkedInAt || "",
        inKennelAt: selectedStatus === "In Kennel" ? existing.inKennelAt || timestamp : existing.inKennelAt || "",
        readyForPickupAt: selectedStatus === "Ready For Pickup" ? existing.readyForPickupAt || timestamp : existing.readyForPickupAt || "",
        checkedOutAt: selectedStatus === "Checked Out" ? existing.checkedOutAt || timestamp : existing.checkedOutAt || "",
        cancelledAt: selectedStatus === "Cancelled" ? existing.cancelledAt || timestamp : existing.cancelledAt || "",
      };
      const pricingEligibilityChanged = dogPricingScopeOverride(payload) !== dogPricingScopeOverride(existing);
      if (pricingEligibilityChanged) {
        payload.stays = arrayValue(payload.stays).map((stay) => {
          const stayStatus = boardingStayDisplayStatus(payload, stay);
          if (["Cancelled", "Checked Out", "Declined"].includes(stayStatus)) return stay;
          const ratePlan = boardingRatePlanForRecord(payload);
          const pricingSnapshot = boardingPricingSnapshotForStay(payload, stay, {
            forceCurrentPricing: true,
            preferCatalogPricing: true,
            ratePlan,
            currentDogRole: ratePlan.isMemberPricing ? "primary" : "non-member",
            sharedCrateRequested: false,
          });
          return {
            ...stay,
            billingDays: pricingSnapshot.billingDays,
            pricingSnapshot,
            estimatedTotal: pricingSnapshot.total,
            updatedAt: timestamp,
          };
        });
        const pricedStay = activeBoardingStay(payload) || currentOrNextStay(payload) || payload.stays[0] || {};
        payload.estimatedTotal = pricedStay.pricingSnapshot?.total ?? pricedStay.estimatedTotal ?? payload.estimatedTotal;
      }
      const canonicalDog = await saveCanonicalCustomerDogForBoarding(payload, existing);
      if (canonicalDog) payload = boardingDogWithCustomerProfilePatch(payload, canonicalDog);
      const record = upsertRecord("boardingDog", payload);
      await sendPayload(record);
      if (!isNewBoardingDog) {
        const oldOwnerEmail = normalizeEmail(existing.ownerEmail);
        const newOwnerEmail = normalizeEmail(record.ownerEmail);
        const oldSecondaryOwnerEmail = normalizeEmail(existing.secondaryOwnerEmail);
        const newSecondaryOwnerEmail = normalizeEmail(record.secondaryOwnerEmail);
        if (oldOwnerEmail !== newOwnerEmail) {
          await addAuditLog("Changed boarding owner email", "boardingDog", record, \`\${oldOwnerEmail || "none"} -> \${newOwnerEmail || "none"}\`);
        }
        if (oldSecondaryOwnerEmail !== newSecondaryOwnerEmail) {
          await addAuditLog("Changed secondary owner email", "boardingDog", record, \`\${oldSecondaryOwnerEmail || "none"} -> \${newSecondaryOwnerEmail || "none"}\`);
        }
        if (dogPricingScopeOverride(record) !== dogPricingScopeOverride(existing)) {
          const pricingLabel = dogUsesRegularPricingOverride(record) ? "Regular pricing" : "Household membership pricing";
          await addAuditLog("Changed dog pricing eligibility", "boardingDog", record, \`\${record.dogName || "Dog"} -> \${pricingLabel}\`);
        }
        if ((record.profilePhotoUrl || "") !== (existing.profilePhotoUrl || "")) {
          await addAuditLog("Uploaded boarding dog profile photo", "boardingDog", record, record.dogName || "");
        }
      }
      setBoardingDogFormRecordId(formEl, record.id);
      boardingDogEditorRecord = record;
      $("#boardingSchedulePanel").hidden = false;
      setDogPhoto("boarding", record);
      if ($("#boardingDogVaccinationFiles")) $("#boardingDogVaccinationFiles").value = "";
      if ($("#boardingDogUploadedFiles")) $("#boardingDogUploadedFiles").value = "";
      renderBoardingVaccinationFiles(record);
      renderBoardingCustomerUpdates(record);
      renderBoardingDogFiles(record);
      renderBoardingStays(record);
      renderBoardingHistory(record);
      if (isNewBoardingDog) boardingDogRosterFilter = "All Boarding Dogs";
      renderBoardingOwnerAccountPanel(record);
      renderBoardingDogs();
      renderBoardingRequests();
      renderCustomerDogs();
      renderCustomerUpdates();
      selectedDogPhotos.boarding = null;
      setBoardingFormLocked(false);
      if (photo.photoError) {
        setBoardingDogSaveStatus("Boarding dog saved. Photo upload failed.", "error");
        finishPageActivityProgress("boardingDogsPage", "Saved without photo");
        showDetailDialog("Boarding Dog Saved Without Photo", \`<p>\${escapeHtml(record.dogName || "Boarding dog")} has been saved, but the profile photo could not be uploaded: \${escapeHtml(photo.photoError)}</p>\`);
      } else {
        setBoardingDogSaveStatus("Boarding dog saved successfully.", "success");
        finishPageActivityProgress("boardingDogsPage", "Boarding dog saved");
        showDetailDialog("Boarding Dog Saved", \`<p>\${escapeHtml(record.dogName || "Boarding dog")} has been saved.</p>\`);
      }
    } catch (error) {
      setBoardingDogSaveStatus("Boarding dog was not saved.", "error");
      failPageActivityProgress("boardingDogsPage", "Save failed");
      showDetailDialog("Boarding Dog Not Saved", \`<p>The boarding dog record could not be saved: \${escapeHtml(error.message)}</p>\`);
    } finally {
      setBoardingDogSubmitting(formEl, false);
    }
  });
  $("#openBoardingStayPopupButton")?.addEventListener("click", () => {
    const dog = activeBoardingDog();
    if (!dog?.id) {
      showToast("Save the boarding dog first.");
      return;
    }
    openBoardingStayPopup(dog);
  });
  $("#boardingStayHistory").addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="show-past-boarding"], [data-action="edit-stay"], [data-action="remove-stay"], [data-action="change-stay-status"], [data-action="complete-stay-service"], [data-action="confirm-undo-stay-service"], [data-action="open-owner-update-for-stay"]');
    if (!button) return;
    const dog = activeBoardingDog();
    if (button.dataset.action === "show-past-boarding") {
      await renderPastBoardingStays(dog);
      return;
    }
    const reference = boardingStayReferenceFromAction(button);
    if (button.dataset.action === "change-stay-status") openBoardingStayStatusMenu(dog, reference);
    if (button.dataset.action === "edit-stay") openBoardingStayPopup(dog, reference);
    if (button.dataset.action === "remove-stay") openBoardingStayRemoveConfirm(dog, reference);
    if (button.dataset.action === "open-owner-update-for-stay") openOwnerUpdateAlert(dog?.id || button.dataset.dogId, reference);
    if (button.dataset.action === "complete-stay-service") {
      const updated = await updateBoardingStayServiceTaskStatus(dog || {}, reference, button.dataset.taskId || "", "completed", button.dataset.taskKey || "", button.dataset.unitIndex || "");
      if (updated) showStayServiceCompletionConfirmation(updated, reference, button.dataset.taskId || "", button.dataset.taskKey || "");
    }
    if (button.dataset.action === "confirm-undo-stay-service") {
      openBoardingStayServiceUndoConfirmation(dog || {}, reference, button.dataset.taskId || "", button.dataset.taskKey || "", button.dataset.unitIndex || "");
    }
  });
  $("#boardingCustomerUpdateList")?.addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="open-owner-update-for-stay"]');
    if (!button) return;
    const dog = activeBoardingDog() || boardingDogRecordForDisplay(button.dataset.dogId);
    openOwnerUpdateAlert(dog?.id || button.dataset.dogId, boardingStayReferenceFromAction(button));
  });

  $("#requestForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    if (typeof submitOperationsForm === "function") return submitOperationsForm(formEl, "request");
    if (!validateForm(formEl)) return;
    try {
      const mediaItems = await uploadMediaFiles($("#requestMedia"), "requests", {
        allowedTypes: IMAGE_UPLOAD_TYPES,
        allowedExtensions: [".jpg", ".jpeg", ".png", ".webp"],
        label: "request image",
      });
      const files = mediaItems.map((file) => file.name).join(", ");
      const staff = staffIdentity();
      const payload = { type: "request", id: uid("request"), submittedAt: new Date().toISOString(), status: "Active", completed: false, completedAt: "", completedBy: "", removed: false, removedAt: "", removedBy: "", ...formPayload(formEl), requestedBy: staff.name, requestedByEmail: staff.email, mediaFiles: files, mediaItems, urgentNeeds: formEl.querySelector('input[name="urgentNeeds"]').checked };
      const eventName = payload.urgentNeeds ? "urgentKennelRequestCreated" : "kennelRequestCreated";
      const record = await saveAndNotify(payload, eventName);
      formEl.reset();
      renderRequests();
      showDetailDialog("Request Logged", requestDetailHtml(record));
    } catch (error) {
      showDetailDialog("Request Not Logged", \`<p>The request could not be saved: \${escapeHtml(error.message)}</p>\`);
    }
  });

  $("#maintenanceForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    if (typeof submitOperationsForm === "function") return submitOperationsForm(formEl, "maintenance");
    if (!validateForm(formEl)) return;
    try {
      const mediaItems = await uploadMediaFiles($("#maintenanceMedia"), "maintenance", {
        allowedTypes: IMAGE_UPLOAD_TYPES,
        allowedExtensions: [".jpg", ".jpeg", ".png", ".webp"],
        label: "maintenance image",
      });
      const files = mediaItems.map((file) => file.name).join(", ");
      const staff = staffIdentity();
      const payload = { type: "maintenance", id: uid("maintenance"), submittedAt: new Date().toISOString(), status: "Active", completed: false, completedAt: "", completedBy: "", removed: false, removedAt: "", removedBy: "", ...formPayload(formEl), reportedBy: staff.name, reportedByEmail: staff.email, mediaFiles: files, mediaItems, urgentAttention: formEl.querySelector('input[name="urgentAttention"]').checked };
      const eventName = payload.urgentAttention ? "urgentMaintenanceCreated" : "maintenanceCreated";
      const record = await saveAndNotify(payload, eventName);
      formEl.reset();
      renderMaintenance();
      showDetailDialog("Maintenance Item Logged", maintenanceDetailHtml(record));
    } catch (error) {
      showDetailDialog("Maintenance Item Not Logged", \`<p>The maintenance item could not be saved: \${escapeHtml(error.message)}</p>\`);
    }
  });

  $("#showCompletedRequests").addEventListener("change", renderRequests);
  $("#showCompletedMaintenance").addEventListener("change", renderMaintenance);
  $("#requestRecords").addEventListener("click", async (event) => {
    if (event.target.closest('[data-action="view-media"]')) return;
    const button = event.target.closest('[data-action="toggle-request"], [data-action="remove-request"]');
    if (button) {
      event.stopPropagation();
      if (button.dataset.action === "toggle-request") {
        toggleRecordCompletion("request", button.dataset.id);
      }
      if (button.dataset.action === "remove-request" && currentRole() === "admin") {
        if (!window.confirm("Remove this request from the active records?")) return;
        await markRecordRemoved("request", button.dataset.id);
        renderRequests();
        renderDashboard();
        showToast("Request removed.");
      }
      return;
    }
    const card = event.target.closest('[data-action="view-request"]');
    if (!card) return;
    const record = readRecords("request").find((item) => item.id === card.dataset.id);
    if (record) showDetailDialog(titleForRecord("request", record), requestDetailHtml(record), { type: "request", id: record.id });
  });
  $("#maintenanceRecords").addEventListener("click", async (event) => {
    if (event.target.closest('[data-action="view-media"]')) return;
    const button = event.target.closest('[data-action="toggle-maintenance"], [data-action="remove-maintenance"]');
    if (button) {
      event.stopPropagation();
      if (button.dataset.action === "toggle-maintenance") {
        toggleRecordCompletion("maintenance", button.dataset.id);
      }
      if (button.dataset.action === "remove-maintenance" && currentRole() === "admin") {
        if (!window.confirm("Remove this maintenance item from the active records?")) return;
        await markRecordRemoved("maintenance", button.dataset.id);
        renderMaintenance();
        renderDashboard();
        showToast("Maintenance item removed.");
      }
      return;
    }
    const card = event.target.closest('[data-action="view-maintenance"]');
    if (!card) return;
    const record = readRecords("maintenance").find((item) => item.id === card.dataset.id);
    if (record) showDetailDialog(titleForRecord("maintenance", record), maintenanceDetailHtml(record), { type: "maintenance", id: record.id });
  });

  $("#serviceForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    if (!validateForm(formEl)) return;
    const data = formPayload(formEl);
    const editingId = formEl.dataset.mode === "edit" ? data.id : "";
    const existing = editingId ? readRecords("service").find((record) => record.id === editingId) : {};
    const serviceId = editingId || uid("service");
    const boardingRateType = normalizedBoardingRateType(data.boardingRateType);
    if (boardingRateType) data.category = "Boarding";
    const validDependency = data.requiresServiceId && data.requiresServiceId !== serviceId && readRecords("service").some((record) => record.id === data.requiresServiceId && !record.removed);
    const requiresServiceId = validDependency ? data.requiresServiceId : "";
    const dependentServiceType = requiresServiceId ? data.dependentServiceType || "optional-addon" : "";
    const flags = normalizedServiceFlags(checkedFrom(formEl, "serviceFlags"));
    const pricingScope = normalizedPricingScope(data.pricingScope) || (flags.includes("Member Pricing") ? "member" : "non-member");
    const boardingRateRole = boardingRateType === "standard-boarding" ? normalizedBoardingRateRole(data.boardingRateRole) || "primary" : "";
    const deposit = Number(data.depositAmount || 0);
    const basePrice = Number(data.basePrice || 0);
    if (deposit > 500 || (basePrice && deposit / basePrice > 0.2)) {
      showToast("Deposit guardrail: review contract language for deposits above $500 or 20%.");
    }
    const payload = {
      ...existing,
      ...data,
      id: serviceId,
      type: "service",
      submittedAt: existing?.submittedAt || new Date().toISOString(),
      boardingRateType,
      pricingScope,
      boardingRateRole,
      includesBoardingAccommodation: boardingRateType === "boarding-program",
      replacesStandardBoarding: boardingRateType === "boarding-program",
      requiresServiceId,
      dependentServiceType,
      flags,
    };
    const record = upsertRecord("service", payload);
    await sendPayload(record);
    await addAuditLog(existing?.id ? "Updated service" : "Created service", "service", record, \`\${record.category || "Service"} \${money(record.basePrice)}\`);
    renderServices();
    // Hidden pages refresh when opened, after their lazy dependencies are loaded.
    if (activePageId() === "dashboardPage") renderDashboard();
    if (activePageId() === "financialsPage") renderFinancials();
    closeServiceModal();
    showToast("Service pricing saved.");
  });
  $("#addServiceButton")?.addEventListener("click", () => openService());
  $("#closeServiceModalButton")?.addEventListener("click", (...args) => closeServiceModal(...args));
  $("#resetServiceForm").addEventListener("click", (...args) => closeServiceModal(...args));
  $("#serviceRequiresServiceId")?.addEventListener("change", (...args) => syncServiceDependencyFields(...args));
  $("#removeServiceButton")?.addEventListener("click", () => {
    const id = $("#serviceForm")?.elements.id.value;
    const record = readRecords("service").find((item) => item.id === id && !item.removed);
    if (record) openServiceRemoveConfirm(record);
  });
  $("#servicePricingTabs")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-service-pricing-filter]");
    if (!button) return;
    setServicePricingFilter(button.dataset.servicePricingFilter || "all");
  });
  $("#serviceSearch").addEventListener("input", (...args) => renderServices(...args));
  $("#serviceTableHead").addEventListener("click", (event) => {
    const header = event.target.closest("[data-sort-column]");
    if (header) setTableSort("service", header.dataset.sortColumn);
  });
  $("#serviceTableBody").addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="edit-service"]');
    if (!button) return;
    const record = readRecords("service").find((item) => item.id === button.dataset.id && !item.removed);
    if (record) openService(record);
  });
  $("#serviceTableBody").addEventListener("dblclick", (event) => {
    const row = event.target.closest("tr[data-id]");
    if (!row) return;
    openService(readRecords("service").find((record) => record.id === row.dataset.id));
  });

  $("#customerDogPhotoButton").addEventListener("click", () => handleDogPhotoClick("customer"));
  $("#customerDogPhotoInput").addEventListener("change", async () => previewSelectedDogPhoto("customer"));
  $("#customerDogForm")?.addEventListener("input", (event) => {
    if (requiredCustomerVaccines.some((vaccine) => [vaccine.dateField, vaccine.nextField].includes(event.target.name))) {
      syncCustomerVaccinationDateConstraints(event.currentTarget);
    }
  });
  $("#customerDogBackButton")?.addEventListener("click", (...args) => goToPreviousCustomerDogStep(...args));
  $("#customerDogNextButton")?.addEventListener("click", (...args) => goToNextCustomerDogStep(...args));
  $("#customerBookingBackButton")?.addEventListener("click", (...args) => goToPreviousCustomerBookingStep(...args));
  $("#customerBookingNextButton")?.addEventListener("click", (...args) => goToNextCustomerBookingStep(...args));
  $("#customerStickyBookNowButton")?.addEventListener("click", (...args) => handleCustomerBookNowClick(...args));
  $("#customerDogForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    if (!validateForm(formEl)) return;
    const vaccineDateError = customerVaccinationDateRangeError(formEl);
    if (vaccineDateError?.field) {
      setCustomerDogWizardStep("records");
      setFieldError(vaccineDateError.field, vaccineDateError.message);
      vaccineDateError.field.focus({ preventScroll: true });
      vaccineDateError.field.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("Please correct the vaccination dates before saving.");
      return;
    }
    const uploadStatus = $("#customerUploadStatus");
    let savedDog = null;
    let savedVaccinationCount = 0;
    try {
      const data = formPayload(formEl);
      const existing = data.id ? readRecords("customerDog").find((record) => record.id === data.id) || {} : {};
      const isNewCustomerDog = !existing?.id;
      const hadCustomerDogsBeforeSave = customerDogsForCurrentUser().length > 0;
      const dogId = existing.id || data.id || uid("customerDog");
      let sourceBoardingDogId = boardingDogIdFromCustomerDogValue(data.sourceBoardingDogId || existing.sourceBoardingDogId || "");
      let linkedBoardingDogId = boardingDogIdFromCustomerDogValue(data.linkedBoardingDogId || existing.linkedBoardingDogId || sourceBoardingDogId);
      const loadedBoardingDog = readRecords("boardingDog").find((item) => (
        !item.removed && [sourceBoardingDogId, linkedBoardingDogId].filter(Boolean).includes(item.id)
      ));
      const canonicalBoardingDog = currentRole() === "admin" && (existing.id || sourceBoardingDogId || linkedBoardingDogId)
        ? await resolveCanonicalBoardingDogForSave(
          loadedBoardingDog || { linkedCustomerDogId: dogId },
          { ...existing, ...data, id: dogId, type: "customerDog" },
        )
        : null;
      if (canonicalBoardingDog?.id) {
        sourceBoardingDogId = canonicalBoardingDog.id;
        linkedBoardingDogId = canonicalBoardingDog.id;
      }
      if (uploadStatus) uploadStatus.textContent = "Saving dog profile and uploading files...";
      setSubmitState($("#saveCustomerDogButton"), true, "Saving...");
      const photo = await durableDogPhoto("customer", existing, data, $("#customerDogPhotoInput"), dogId);
      const vaccinationUploads = await uploadVaccinationFiles($("#customerVaccinationFiles"), dogId);
      const payload = {
        ...existing,
        type: "customerDog",
        id: dogId,
        submittedAt: existing?.submittedAt || new Date().toISOString(),
        customerEmail: currentUser?.email || data.ownerEmail || "",
        ...data,
        ownerName: currentUser?.name || data.ownerName || "",
        ownerEmail: currentUser?.email || data.ownerEmail || "",
        secondaryOwnerEmail: normalizeEmail(data.secondaryOwnerEmail),
        sourceBoardingDogId,
        linkedBoardingDogId,
        profilePhotoUrl: photo.profilePhotoUrl,
        profilePhotoPath: photo.profilePhotoPath,
        profilePhotoData: photo.profilePhotoData,
        profilePhotoMeta: photo.profilePhotoMeta || existing.profilePhotoMeta || {},
        vaccinationRecords: [...(existing.vaccinationRecords || []), ...vaccinationUploads],
        vaccinationFiles: [...(existing.vaccinationRecords || []), ...vaccinationUploads].map((file) => file.name).join(", "),
        removed: false,
      };
      const record = upsertRecord("customerDog", payload);
      await sendPayload(record);
      savedDog = record;
      savedVaccinationCount = vaccinationUploads.length;
      if (vaccinationUploads.length
        || (photo.profilePhotoUrl && photo.profilePhotoUrl !== (existing.profilePhotoUrl || ""))
        || (photo.profilePhotoPath && photo.profilePhotoPath !== (existing.profilePhotoPath || ""))) {
        const notificationFileItems = [
          ...vaccinationUploads,
          ...((photo.profilePhotoUrl && photo.profilePhotoUrl !== (existing.profilePhotoUrl || "")) || (photo.profilePhotoPath && photo.profilePhotoPath !== (existing.profilePhotoPath || ""))
            ? [{
              name: photo.profilePhotoMeta?.name || (record.dogName || "Customer dog") + " profile photo",
              type: photo.profilePhotoMeta?.type || "image/jpeg",
              url: photo.profilePhotoUrl || "",
              storagePath: photo.profilePhotoPath || "",
              savedAt: new Date().toISOString(),
            }]
            : []),
        ];
        // Alert staff immediately after the durable customer record is saved.
        // Optional linked-profile synchronization must not be able to suppress
        // the upload alert or its email if that later synchronization fails.
        await notifyIfNeeded({ ...record, notificationFileItems }, "customerDogFileUploaded");
      }
      const boardingRecordId = boardingDogIdFromCustomerDogValue(record.sourceBoardingDogId || record.linkedBoardingDogId);
      // The customer profile is the source of uploaded files. Staff file views
      // already read that linked profile. Visibility does not grant customers
      // permission to overwrite approved/in-care/checked-out boarding records.
      if (boardingRecordId && currentRole() === "admin") {
        const boarding = canonicalBoardingDog?.id === boardingRecordId
          ? canonicalBoardingDog
          : readRecords("boardingDog").find((item) => item.id === boardingRecordId && !item.removed);
        if (boarding) {
          const linkedBoarding = upsertRecord("boardingDog", boardingDogWithCustomerProfilePatch(boarding, record));
          await sendPayload(linkedBoarding);
        }
      }
      await ensureCustomerAccessProfile({
        email: record.customerEmail || record.ownerEmail,
        name: record.ownerName,
        customerDogId: record.id,
      });
      resetCustomerDogForm();
      closeCustomerDogModal();
      customerLastSavedDogId = isNewCustomerDog ? record.id : "";
      renderCustomerDogs();
      renderCustomerFiles();
      if (currentRole() === "admin" && typeof renderBoardingDogs === "function") renderBoardingDogs();
      const uploadText = vaccinationUploads.length ? \`\${vaccinationUploads.length} vaccination file(s) uploaded.\` : "No new vaccination files uploaded.";
      if (uploadStatus) uploadStatus.textContent = uploadText;
      const message = photo.photoError
        ? \`<p>\${escapeHtml(record.dogName || "Dog")} has been saved, but the profile photo could not be uploaded: \${escapeHtml(photo.photoError)}</p>\`
        : \`<p>\${escapeHtml(record.dogName || "Dog")} has been saved to your list.</p><p>\${escapeHtml(uploadText)}</p>\`;
      if (isNewCustomerDog && !photo.photoError) {
        showToast(hadCustomerDogsBeforeSave ? "Dog added. Choose what to do next." : "First dog added. You can book now.");
      } else {
        showDetailDialog(existing?.id ? "Dog Updated" : "Dog Saved", message);
      }
    } catch (error) {
      if (savedDog) {
        // A notification/access-profile follow-up must not invite duplicate
        // uploads after the customer dog and file references are durable.
        resetCustomerDogForm();
        closeCustomerDogModal();
        if (uploadStatus) uploadStatus.textContent = "Dog profile saved. A follow-up could not finish.";
        showDetailDialog("Dog Saved — Follow-up Needed", \`<p>\${escapeHtml(savedDog.dogName || "Dog")} was saved.\${savedVaccinationCount ? \` \${savedVaccinationCount} vaccination file(s) uploaded.\` : ""} Please do not upload the same files again.</p><p>A follow-up update could not finish. Please contact staff if you need help.</p><p>\${escapeHtml(error.message)}</p>\`);
        return;
      }
      if (uploadStatus) uploadStatus.textContent = "The dog profile or files could not be saved.";
      showDetailDialog("Dog Not Saved", \`<p>The dog record could not be saved: \${escapeHtml(error.message)}</p>\`);
    } finally {
      setSubmitState($("#saveCustomerDogButton"), false);
    }
  });
  $("#openCustomerDogModalButton")?.addEventListener("click", () => openCustomerDogModal());
  $("#closeCustomerDogModalButton")?.addEventListener("click", closeCustomerDogModal);
  $("#newCustomerDogButton").addEventListener("click", () => {
    resetCustomerDogForm();
    closeCustomerDogModal();
  });
  $("#openCustomerBoardingRequestButton")?.addEventListener("click", () => openCustomerBookingModal("boarding"));
  $("#openCustomerServiceRequestButton")?.addEventListener("click", () => openCustomerBookingModal("service"));
  $("#closeCustomerBookingModalButton")?.addEventListener("click", resetCustomerBookingForm);
  $("#customerRequestAddDogButton")?.addEventListener("click", () => {
    switchPage("customerPage");
    openCustomerDogModal();
  });
  $("#customerBookingForm").addEventListener("change", (event) => {
    const dogServiceCheckbox = event.target.matches('input[type="checkbox"][data-service-scope="dog"]');
    if (dogServiceCheckbox) {
      const quantityInput = formFieldByName($("#customerBookingForm"), \`serviceQuantity-\${event.target.value}\`);
      const scopedQuantityInput = event.target.closest(".service-option")?.querySelector(".service-quantity");
      if (quantityInput) {
        quantityInput.disabled = !event.target.checked;
        if (event.target.checked && !quantityInput.value) quantityInput.value = "1";
      }
      if (scopedQuantityInput) {
        scopedQuantityInput.disabled = !event.target.checked;
        if (event.target.checked && !scopedQuantityInput.value) scopedQuantityInput.value = "1";
      }
      const service = readRecords("service").find((item) => item.id === event.target.value);
      if (serviceHasDependentServices(service)) renderCustomerServiceOptions();
    }
    if (event.target.id === "customerSharedCrateRequested") renderCustomerCrateShareOptions();
    if (event.target.name === "customerStayProgram") {
      renderCustomerCrateShareOptions();
      renderCustomerServiceOptions();
    }
    updateCustomerEstimate();
  });
  $("#customerBookingForm").addEventListener("input", (event) => {
    if (event.target.classList.contains("service-quantity")) updateCustomerEstimate();
  });
  $("#customerBookingDogList").addEventListener("change", () => {
    validateCustomerDogSelection({ focus: false });
    renderCustomerStayProgramOptions();
    renderCustomerCrateShareOptions();
    renderCustomerServiceOptions();
    updateCustomerEstimate();
  });
  $("#customerBookingDogList").addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="customer-add-dog-cta"]');
    if (button) {
      switchPage("customerPage");
      openCustomerDogModal();
    }
  });
  $("#customerDogList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "add-customer-dog-inline") {
      openCustomerDogInline();
      return;
    }
    if (button.dataset.action === "add-another-customer-dog") {
      openCustomerDogModal();
      return;
    }
    if (button.dataset.action === "book-customer-stay" || button.dataset.action === "open-customer-boarding-request") {
      switchPage("customerRequestsPage");
      openCustomerBookingModal("boarding");
      return;
    }
    if (button.dataset.action === "request-customer-service") {
      switchPage("customerRequestsPage");
      openCustomerBookingModal("service");
      return;
    }
    if (button.dataset.action === "edit-customer-dog-inline") {
      const record = editableCustomerDogForCurrentUser(button.dataset.id, button.dataset.boardingId || "");
      if (!record) {
        showToast("This dog profile could not be opened for editing.");
        return;
      }
      openCustomerDogInline(record);
      return;
    }
    if (button.dataset.action === "view-customer-request") {
      const boarding = readRecords("boardingDog").find((item) => item.id === boardingDogIdFromCustomerDogValue(button.dataset.id) && !item.removed);
      if (boarding) openCustomerRequestDetail(boarding);
      return;
    }
    if (button.dataset.action === "edit-customer-dog") {
      openEditableCustomerDogById(button.dataset.id, button.dataset.boardingId || "");
      return;
    }
    if (button.dataset.action === "remove-customer-dog") {
      const record = readRecords("customerDog").find((item) => item.id === button.dataset.id && !item.removed && customerDogVisibleToCustomer(item));
      if (!record) return;
      openCustomerDogRemoveConfirm(record);
    }
  });
  $("#customerRequestStatusFilter").addEventListener("change", (...args) => renderCustomerRequests(...args));
  $("#customerFilesPage")?.addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="view-customer-agreement"]');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    if (typeof openCustomerAgreementDetail === "function") openCustomerAgreementDetail(button.dataset.id || "");
  });
  $("#customerRequestList").addEventListener("click", async (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (actionButton?.dataset.action === "edit-customer-request") {
      event.stopPropagation();
      editCustomerRequest(boardingDogRecordForDisplay(actionButton.dataset.id), boardingStayReferenceFromAction(actionButton));
      return;
    }
    if (actionButton?.dataset.action === "cancel-customer-request") {
      event.stopPropagation();
      const record = boardingDogRecordForDisplay(actionButton.dataset.id);
      if (!record) return;
      const reference = boardingStayReferenceFromAction(actionButton);
      openCustomerCancellationReason(record, reference);
      return;
    }
    const card = event.target.closest('[data-action="view-customer-request"]');
    if (!card) return;
    const record = boardingDogRecordForDisplay(card.dataset.id);
    if (record) openCustomerRequestDetail(record, boardingStayReferenceFromAction(card));
  });
  $("#customerBookingForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = event.submitter || event.currentTarget.querySelector('[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.dataset.originalText = submitButton.textContent;
      submitButton.textContent = "Reviewing…";
    }
    try {
      if (!validateCustomerDogSelection()) return;
      if (!validateForm(event.currentTarget)) return;
      if (!validateCustomerBookingAvailability(event.currentTarget)) return;
      const estimate = customerEstimateDetails();
      if (!estimate.dogs.length) {
        showToast("Select at least one dog for the boarding request.");
        return;
      }
      if (!validateCustomerBookingVaccinations(estimate)) return;
      showBookingConfirmDialog(estimate);
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = submitButton.dataset.originalText || "Review Request";
        delete submitButton.dataset.originalText;
      }
    }
  });
  $("#cancelBookingRequestButton").addEventListener("click", () => {
    pendingCustomerBooking = null;
    closeAppSurfaceFromUi("booking-confirm-dialog", () => $("#bookingConfirmDialog").close());
  });
  $("#confirmBookingRequestButton").addEventListener("click", (...args) => submitPendingCustomerBooking(...args));
  $("#resetCustomerBookingButton").addEventListener("click", resetCustomerBookingForm);

  $("#financialPeriodControl")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-financial-period]");
    if (!button) return;
    financialPeriodView = button.dataset.financialPeriod || "monthly";
    renderFinancials();
  });
  $("#financialViewTabs")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-financial-view]");
    if (!button) return;
    financialViewMode = button.dataset.financialView || "overview";
    renderFinancials();
  });
  $("#financialStartDate")?.addEventListener("change", (...args) => renderFinancials(...args));
  $("#financialEndDate")?.addEventListener("change", (...args) => renderFinancials(...args));
  $("#financialResetRangeButton")?.addEventListener("click", () => {
    const range = financialCurrentYearRange();
    if ($("#financialStartDate")) $("#financialStartDate").value = range.start;
    if ($("#financialEndDate")) $("#financialEndDate").value = range.end;
    renderFinancials();
  });
  $("#financialLineItemSearch")?.addEventListener("input", (event) => {
    financialLineItemSearch = event.currentTarget.value || "";
    renderFinancials();
  });
  $("#financialStatusFilter")?.addEventListener("change", (event) => {
    financialStatusFilter = event.currentTarget.value || "all";
    renderFinancials();
  });
  $("#financialIncomeFilter")?.addEventListener("change", (event) => {
    financialIncomeFilter = event.currentTarget.value || "all";
    renderFinancials();
  });
  $("#financialLineItemSort")?.addEventListener("change", (event) => {
    financialLineItemSort = event.currentTarget.value || "date-desc";
    renderFinancials();
  });
  $("#financialLineItemResetButton")?.addEventListener("click", () => {
    financialLineItemSearch = "";
    financialStatusFilter = "all";
    financialIncomeFilter = "all";
    financialLineItemSort = "date-desc";
    renderFinancials();
  });
  $("#newFinancialTransactionButton")?.addEventListener("click", () => openFinancialTransactionDialog());
  $("#closeFinancialTransactionDialogButton")?.addEventListener("click", (...args) => closeFinancialTransactionDialog(...args));
  $("#cancelFinancialTransactionButton")?.addEventListener("click", (...args) => closeFinancialTransactionDialog(...args));
  $("#financialTransactionForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    await saveFinancialTransaction(event.currentTarget);
  });
  $("#financialTransactionSearch")?.addEventListener("input", (event) => {
    financialTransactionSearch = event.currentTarget.value || "";
    financialTransactionPage = 1;
    renderFinancials();
  });
  $("#financialTransactionTypeFilter")?.addEventListener("change", (event) => {
    financialTransactionTypeFilter = event.currentTarget.value || "all";
    financialTransactionPage = 1;
    renderFinancials();
  });
  $("#financialTransactionAreaFilter")?.addEventListener("change", (event) => {
    financialTransactionAreaFilter = event.currentTarget.value || "all";
    financialTransactionPage = 1;
    renderFinancials();
  });
  $("#financialTransactionSort")?.addEventListener("change", (event) => {
    financialTransactionSort = event.currentTarget.value || "date-desc";
    financialTransactionPage = 1;
    renderFinancials();
  });
  $("#financialTransactionResetButton")?.addEventListener("click", () => {
    financialTransactionSearch = "";
    financialTransactionTypeFilter = "all";
    financialTransactionAreaFilter = "all";
    financialTransactionSort = "date-desc";
    financialTransactionPage = 1;
    renderFinancials();
  });
  $("#financialTransactionPrevButton")?.addEventListener("click", () => {
    financialTransactionPage = Math.max(1, financialTransactionPage - 1);
    renderFinancials();
  });
  $("#financialTransactionNextButton")?.addEventListener("click", () => {
    financialTransactionPage += 1;
    renderFinancials();
  });
  $("#financialTransactionsBody")?.addEventListener("click", async (event) => {
    const row = event.target.closest("tr[data-financial-transaction-key]");
    if (!row || currentRole() !== "admin") return;
    const action = event.target.closest("button[data-action]");
    if (!action && window.getSelection()?.isCollapsed === false) return;
    const key = row.dataset.financialTransactionKey;
    let entry = financialEditableEntry(key);
    if (!entry && remoteLoadPromise) {
      await remoteLoadPromise.catch(() => {});
      if (activePageId() !== "financialsPage") return;
      entry = financialEditableEntry(key);
    }
    if (!entry?.editable) {
      showToast("This transaction could not be loaded. Refresh Financials and try again.");
      return;
    }
    if (action?.dataset.action === "delete-financial-transaction") {
      await deleteFinancialTransaction(entry);
      return;
    }
    openFinancialTransactionDialog(entry);
  });

  $("#settingsUserForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const record = await saveSettingsUserProfile();
    if (!record) return;
    await addAuditLog(record.submittedAt === record.updatedAt ? "Created user" : "Updated user", "settingsUser", record, roleLabel(record.role));
    openSettingsUser();
    showToast("User access saved.");
  });
  $("#adminSetPasswordButton")?.addEventListener("click", () => adminSetTemporaryPassword());
  $("#adminSendPasswordResetButton")?.addEventListener("click", () => adminSendPasswordResetEmail());
  $("#newSettingsUserButton")?.addEventListener("click", () => openSettingsUser());
  $("#openSettingsUserButton")?.addEventListener("click", () => openSettingsUserPopup(defaultSettingsUserForActiveTab()));
  $("#settingsSetupForm")?.addEventListener("submit", (...args) => saveSettingsSetup(...args));
  $("#settingsOrganizationName")?.addEventListener("input", (...args) => updateSettingsSetupPreview(...args));
  $("#resetSettingsSetupButton")?.addEventListener("click", (...args) => resetSettingsSetup(...args));
  $("#settingsAgreementForm")?.addEventListener("submit", (...args) => saveSettingsAgreement(...args));
  $("#settingsAgreementDocument")?.addEventListener("change", (event) => {
    if (!event.currentTarget.files?.length) return;
    const source = document.querySelector('input[name="agreementSource"][value="document"]');
    if (source) source.checked = true;
    const enabled = $("#settingsCustomAgreementEnabled");
    if (enabled) enabled.checked = true;
    syncSettingsAgreementOptionFields();
  });
  $$('input[name="agreementSource"]').forEach((input) => input.addEventListener("change", (...args) => syncSettingsAgreementOptionFields(...args)));
  $("#settingsAgreementText")?.addEventListener("input", (event) => {
    if (!String(event.currentTarget.value || "").trim()) return;
    const source = document.querySelector('input[name="agreementSource"][value="text"]');
    if (source) source.checked = true;
    const enabled = $("#settingsCustomAgreementEnabled");
    if (enabled) enabled.checked = true;
    syncSettingsAgreementOptionFields();
  });
  $("#settingsAgreementAcknowledgementEnabled")?.addEventListener("change", (...args) => syncSettingsAgreementOptionFields(...args));
  $("#settingsAgreementCustomerFieldEnabled")?.addEventListener("change", (...args) => syncSettingsAgreementOptionFields(...args));
  $("#addSettingsAgreementAcknowledgementButton")?.addEventListener("click", () => addSettingsAgreementItem("acknowledgement"));
  $("#addSettingsAgreementCustomerFieldButton")?.addEventListener("click", () => addSettingsAgreementItem("customer-field"));
  $("#settingsAgreementForm")?.addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="remove-agreement-item"]');
    if (button) removeSettingsAgreementItem(button);
  });
  $("#resetSettingsAgreementButton")?.addEventListener("click", (...args) => resetSettingsAgreement(...args));
  $("#settingsUserTabs")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-settings-user-tab]");
    if (!button) return;
    settingsUserTab = button.dataset.settingsUserTab;
    renderSettingsUsers();
  });
  $("#settingsUserTableHead")?.addEventListener("dblclick", (event) => {
    const header = event.target.closest("[data-settings-sort]");
    if (!header) return;
    setSettingsUserSort(header.dataset.settingsSort);
  });
  $("#settingsUserTableHead")?.addEventListener("keydown", (event) => {
    if (!["Enter", " "].includes(event.key)) return;
    const header = event.target.closest("[data-settings-sort]");
    if (!header) return;
    event.preventDefault();
    setSettingsUserSort(header.dataset.settingsSort);
  });
  $("#settingsUserTableBody").addEventListener("dblclick", (event) => {
    const row = event.target.closest("tr[data-id]");
    if (!row) return;
    const user = readRecords("settingsUser").find((item) => item.id === row.dataset.id);
    if (user) openSettingsUserPopup(user);
  });
  $("#settingsUserTableBody").addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="remove-settings-user"]');
    if (!button) return;
    const user = readRecords("settingsUser").find((item) => item.id === button.dataset.id);
    if (user) openSettingsUserRemoveConfirm(user);
  });
  $("#settingsUserCards")?.addEventListener("click", (event) => {
    const card = event.target.closest('[data-action="view-settings-user"]');
    if (!card) return;
    const user = readRecords("settingsUser").find((item) => item.id === card.dataset.id);
    if (user) openSettingsUserPopup(user);
  });
  $("#openUrgentStaffAlertButton")?.addEventListener("click", () => openUrgentAlertPopup("staff"));
  $("#openUrgentCustomerAlertButton")?.addEventListener("click", () => openUrgentAlertPopup("customer"));
  $("#openCustomizeAlertsButton")?.addEventListener("click", () => openAlertPreferencePopup());
  $("#auditLogList")?.addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="restore-boarding-dog"]');
    if (!button) return;
    const restored = await restoreBoardingDogById(button.dataset.id);
    if (restored) showToast("Boarding dog restored.");
  });
  $("#kennelBuildingTabs")?.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (action?.dataset.action === "add-kennel-building-tab") {
      openKennelBuildingPopup();
      return;
    }
    const tab = event.target.closest("[data-kennel-building-tab]");
    if (!tab) return;
    kennelBuildingTab = tab.dataset.kennelBuildingTab || "Shed";
    renderKennelLocations();
  });
  $("#kennelBuildingActionRow")?.addEventListener("click", (event) => {
    const action = event.target.closest('[data-action="remove-kennel-building-tab"]');
    if (action) openKennelBuildingRemoveConfirm(action.dataset.building);
  });
  $("#addKennelLocationButton")?.addEventListener("click", (...args) => addKennelLocationToActiveBuilding(...args));
  $("#newKennelLocationText")?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    addKennelLocationToActiveBuilding();
  });
  $("#kennelLocationList")?.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "remove-kennel-location") {
      const removed = await removeKennelLocationById(button.dataset.id);
      if (removed) showToast("Kennel location removed.");
    }
  });
  $("#operationHoursList")?.addEventListener("change", (event) => {
    const toggle = event.target.closest("[data-operation-open]");
    if (!toggle) return;
    const card = toggle.closest(".operation-day-card");
    card?.querySelectorAll("[data-operation-open-time], [data-operation-close-time], [data-operation-window-control]").forEach((control) => {
      control.disabled = !toggle.checked;
    });
  });
  $("#operationHoursList")?.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (!action) return;
    const card = action.closest(".operation-day-card");
    if (!card) return;
    if (action.dataset.action === "add-operation-window") {
      const list = card.querySelector("[data-operation-window-list]");
      const index = list?.querySelectorAll("[data-operation-window-row]").length || 0;
      list?.insertAdjacentHTML("beforeend", operationTimeWindowRowHtml({ openTime: "", closeTime: "" }, index, true));
      list?.querySelectorAll("[data-operation-window-row]")[index]?.querySelector("[data-operation-open-time]")?.focus();
      return;
    }
    if (action.dataset.action === "remove-operation-window") {
      action.closest("[data-operation-window-row]")?.remove();
      syncOperationTimeWindowLabels(card);
    }
  });
  $("#saveOperationHoursButton")?.addEventListener("click", (...args) => saveOperationHoursSettings(...args));
  $("#resetOperationHoursButton")?.addEventListener("click", (...args) => resetOperationHoursSettings(...args));
  $("#prevOperationMonthButton")?.addEventListener("click", () => {
    const current = new Date(\`\${operationCalendarMonth}-01T12:00:00\`);
    current.setMonth(current.getMonth() - 1);
    operationCalendarMonth = localDateKey(current).slice(0, 7);
    typeof adminRenderOperationCalendar === "function" ? adminRenderOperationCalendar() : renderOperationHoursSettings();
  });
  $("#nextOperationMonthButton")?.addEventListener("click", () => {
    const current = new Date(\`\${operationCalendarMonth}-01T12:00:00\`);
    current.setMonth(current.getMonth() + 1);
    operationCalendarMonth = localDateKey(current).slice(0, 7);
    typeof adminRenderOperationCalendar === "function" ? adminRenderOperationCalendar() : renderOperationHoursSettings();
  });
  $("#operationOverrideCalendar")?.addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="open-operation-date-override"]');
    if (button) openOperationDateOverridePopup(button.dataset.date);
  });
  $("#operationOverrideList")?.addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="open-operation-date-override"]');
    if (button) openOperationDateOverridePopup(button.dataset.date);
  });
}

function pageRemoteLoadCacheKey(pageId = activePageId(), types = []) {
  return \`\${syncMetaScopeKey()}||\${pageRemoteScopeKey(pageId)}||\${remoteLoadRequestKey(types)}\`;
}

function pageRemoteLoadIsFresh(pageId = activePageId(), types = []) {
  const finishedAt = Number(activePageRemoteLoadFinishedAtByKey.get(pageRemoteLoadCacheKey(pageId, types)) || 0);
  return finishedAt > 0 && Date.now() - finishedAt < ACTIVE_PAGE_REMOTE_CACHE_TTL_MS;
}

function markPageRemoteLoadFinished(pageId = activePageId(), types = []) {
  if (!types.length || uniqueRemoteRecordTypes(types).some((type) => lastRemoteRecordFetchFailedTypes.has(type))) return;
  activePageRemoteLoadFinishedAtByKey.set(pageRemoteLoadCacheKey(pageId, types), Date.now());
}

function scheduleDeferredPageRemoteLoad(pageId = activePageId(), types = []) {
  const readScope = syncMetaScopeKey();
  const deferredTypes = uniqueRemoteRecordTypes(types);
  deferredPageRemoteLoadRequestId += 1;
  const requestId = deferredPageRemoteLoadRequestId;
  if (deferredPageRemoteLoadTimer) window.clearTimeout(deferredPageRemoteLoadTimer);
  deferredPageRemoteLoadTimer = null;
  if (!deferredTypes.length || pageRemoteLoadIsFresh(pageId, deferredTypes)) return;
  const run = () => {
    if (readScope !== syncMetaScopeKey() || requestId !== deferredPageRemoteLoadRequestId || activePageId() !== normalizePageId(pageId)) return;
    loadRemoteRecords({
      types: deferredTypes,
      render: true,
      pageId,
      showLoader: false,
      quiet: true,
      silent: true,
    }).then(() => { if (readScope === syncMetaScopeKey()) markPageRemoteLoadFinished(pageId, deferredTypes); }).catch((error) => {
      console.warn(\`Deferred page sync failed for \${pageId}.\`, error);
    });
  };
  deferredPageRemoteLoadTimer = window.setTimeout(() => {
    deferredPageRemoteLoadTimer = null;
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 1200 });
    else run();
  }, DEFERRED_PAGE_REMOTE_LOAD_DELAY_MS);
}

function scheduleActivePageRemoteLoad(pageId = activePageId()) {
  if (!helperIsLoggedIn() || pageId === "loginPage" || localTestMode || !supabaseClient) return;
  const plan = remoteRecordLoadPlanForPage(pageId);
  const readScope = syncMetaScopeKey();
  const criticalTypes = plan.critical;
  const requestKey = pageRemoteLoadCacheKey(pageId, criticalTypes);
  const now = Date.now();
  if (pageRemoteLoadIsFresh(pageId, criticalTypes)) {
    scheduleDeferredPageRemoteLoad(pageId, plan.deferred);
    scheduleNotificationBackgroundLoad(pageId);
    return;
  }
  if (requestKey === activePageRemoteLoadLastKey && now - activePageRemoteLoadLastAt < ACTIVE_PAGE_REMOTE_LOAD_THROTTLE_MS) return;
  activePageRemoteLoadLastKey = requestKey;
  activePageRemoteLoadLastAt = now;
  if (activePageRemoteLoadTimer) window.clearTimeout(activePageRemoteLoadTimer);
  // Paint cached data first. Only the active page's essential records block its
  // ready state; secondary history and relationship data arrive while idle.
  activePageRemoteLoadTimer = window.setTimeout(() => {
    activePageRemoteLoadTimer = null;
    if (readScope !== syncMetaScopeKey()) return;
    const loadingFinancialLedger = normalizePageId(pageId) === "financialsPage";
    const loadingBoardingCounts = normalizePageId(pageId) === "boardingDogsPage";
    if (loadingFinancialLedger && typeof loadPersistedFinancialLedger === "function") {
      loadPersistedFinancialLedger().catch((error) => console.warn("Saved financial ledger load failed.", error));
    }
    const criticalLoad = criticalTypes.length
      ? loadRemoteRecords({ types: criticalTypes, render: true, pageId, showLoader: false, quiet: true, silent: loadingFinancialLedger })
      : Promise.resolve();
    const load = loadingBoardingCounts
      ? Promise.all([criticalLoad, loadBoardingRosterCounts().catch((error) => {
        console.warn("Boarding roster totals could not load.", error);
      })])
      : criticalLoad;
    load.then(() => { if (readScope === syncMetaScopeKey()) markPageRemoteLoadFinished(pageId, criticalTypes); }).catch((error) => {
      console.warn(\`Active page sync failed for \${pageId}.\`, error);
    }).finally(() => {
      if (readScope !== syncMetaScopeKey()) return;
      scheduleDeferredPageRemoteLoad(pageId, plan.deferred);
      scheduleNotificationBackgroundLoad(pageId);
    });
  }, 80);
}

function refreshDateScopedWorkspace(pageId = activePageId()) {
  const normalizedPageId = normalizePageId(pageId);
  if (!helperIsLoggedIn() || localTestMode || !supabaseClient || !["dailyPage", "dashboardPage"].includes(normalizedPageId)) return;
  loadRemoteRecords({
    types: normalizedPageId === "dashboardPage" ? ["dailyTask", "calendarNote"] : ["dailyTask"],
    render: true,
    pageId: normalizedPageId,
    fullRefresh: true,
    showLoader: false,
    quiet: true,
  }).then(() => markPageRemoteLoadFinished(normalizedPageId, normalizedPageId === "dashboardPage" ? ["dailyTask", "calendarNote"] : ["dailyTask"])).catch((error) => {
    console.warn(\`Date-scoped sync failed for \${normalizedPageId}.\`, error);
  });
}

function scheduleNotificationBackgroundLoad(pageId = activePageId()) {
  if (!helperIsLoggedIn() || pageId === "loginPage" || localTestMode || !supabaseClient) return;
  if (["dashboardPage", "settingsAlertsPage"].includes(normalizePageId(pageId))) return;
  const now = Date.now();
  if (notificationBackgroundLoadTimer || now - lastNotificationBackgroundLoadAt < NOTIFICATION_BACKGROUND_LOAD_THROTTLE_MS) return;
  notificationBackgroundLoadTimer = window.setTimeout(() => {
    notificationBackgroundLoadTimer = null;
    lastNotificationBackgroundLoadAt = Date.now();
    loadRemoteRecords({
      types: ["notificationLog", "notificationPreference", "ownedDog"],
      render: false,
      showLoader: false,
      quiet: true,
      silent: true,
    })
      .then(() => renderNotifications())
      .catch((error) => console.warn("Background notification sync failed.", error));
  }, NOTIFICATION_BACKGROUND_LOAD_DELAY_MS);
}

var INACTIVE_PAGE_DYNAMIC_TARGETS = {
  dailyPage: ["morningTaskList", "pmTaskList", "weeklyTaskList", "tuesdayTaskList", "monthlyTaskList", "customTaskPanels", "structuredCareLogList", "recentSubmissions"],
  taskSchedulerPage: ["taskSchedulerMiniCalendar", "taskSchedulerLegend", "taskSchedulerBoard"],
  dogShowPage: ["dogShowContent"],
  timesheetPage: ["timesheetRows", "weeklyHelperTotals", "scheduleWeekGrid", "timeOffRequestList", "holidayList", "scheduleReviewSummary", "scheduleReviewIssues", "payrollSummary", "payrollRows"],
  ourDogsPage: ["ownedDogMobileCards", "ownedDogColumnManager", "ownedDogTableHead", "ownedDogTableBody", "ownedDogListStatus"],
  boardingDogsPage: ["boardingQueueGroups", "boardingCalendarView", "boardingDogQuickCards", "boardingDogColumnManager", "boardingDogTableHead", "boardingDogTableBody", "boardingRosterStatus"],
  financialsPage: ["financialCards", "financialIncomeChart", "financialBreakdown", "financialTransactionsBody", "financialLineItemsBody"],
};

function releaseInactivePageDom(pageId = "") {
  const normalizedPageId = normalizePageId(pageId);
  if (!normalizedPageId || activePageId() === normalizedPageId) return;
  if (normalizedPageId === "boardingDogsPage") {
    boardingRosterRenderSequence += 1;
    if (typeof cancelBoardingRequestRender === "function") cancelBoardingRequestRender();
  }
  arrayValue(INACTIVE_PAGE_DYNAMIC_TARGETS[normalizedPageId]).forEach((id) => {
    const target = document.getElementById(id);
    if (target) target.replaceChildren();
  });
}

function scheduleInactivePageDomRelease(pageId = "") {
  const normalizedPageId = normalizePageId(pageId);
  if (!normalizedPageId || normalizedPageId === activePageId()) return;
  const release = () => releaseInactivePageDom(normalizedPageId);
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(release, { timeout: 1800 });
  else window.setTimeout(release, 250);
}

function switchPage(pageId, options = {}) {
  const previousPageId = activePageId();
  pageId = normalizePageId(pageId);
  const historyMode = options.history || "replace";
  if (!pageAllowed(pageId)) {
    showToast(helperIsLoggedIn() ? "Your login does not have access to that page." : "Sign in first.");
    const fallback = helperIsLoggedIn() ? defaultPageForRole(currentRole()) : "loginPage";
    pageId = pageAllowed(fallback) ? fallback : "loginPage";
  }
  if (pageId !== "loginPage"
      && options.moduleReady !== true
      && typeof window.isAppPageModuleLoaded === "function"
      && !window.isAppPageModuleLoaded(pageId)
      && typeof window.loadAppPageModule === "function") {
    setSyncBadgeState("refreshing");
    window.loadAppPageModule(pageId).then(() => {
      switchPage(pageId, { ...options, moduleReady: true });
    }).catch((error) => {
      console.error(\`Could not load the \${pageId} page module.\`, error);
      setSyncBadgeState("failed");
      showToast("That page could not load. Refresh and try again.");
    });
    return;
  }
  if (helperIsLoggedIn() && pageId !== "loginPage") {
    // Navigation must keep working when large record caches fill browser storage.
    // Remembering the last page is optional, so fall back silently for this session.
    safeLocalStorageSetItem(stateKeys.lastPage, pageId, { quiet: true });
    updateAppPageHistory(pageId, historyMode);
  } else if (pageId === "loginPage") {
    updateAppPageHistory(pageId, historyMode);
  }
  $$(".nav-button").forEach((item) => {
    const exact = normalizePageId(item.dataset.page || "") === pageId;
    const settingsRoot = item.dataset.settingsRoot === "true" && settingsPageIds.has(pageId);
    item.classList.toggle("is-active", exact || settingsRoot);
  });
  $$(".page-view").forEach((page) => page.classList.toggle("is-active", page.id === pageId));
  if (pageId === "boardingDogsPage") {
    if (previousPageId !== pageId) resetBoardingRosterDemandState();
    boardingViewMode = "list";
    handleBoardingViewToggle(boardingViewMode);
  }
  syncMobileNavigationActive(pageId);
  if (typeof syncDogShowShell === "function") syncDogShowShell(pageId);
  setMobileMoreOpen(false);
  document.body.classList.toggle("is-login-view", pageId === "loginPage" && !helperIsLoggedIn());
  if (helperIsLoggedIn() && pageId !== "loginPage") {
    renderActivePageRecords(pageId);
    // Shared alerts, search, and clocks update through their own remote,
    // realtime, and timer paths. Rebuilding them on every route change made a
    // lightweight page switch repeat unrelated Boarding/notification work.
    scheduleActivePageRemoteLoad(pageId);
  }
  if (typeof updateCustomerStickyBookNow === "function") updateCustomerStickyBookNow();
  if (pageId === "ourDogsPage") window.setTimeout(() => $("#ownedDogSearch")?.focus(), 100);
  if (previousPageId !== pageId) scheduleInactivePageDomRelease(previousPageId);
  if (options.scroll !== false) window.scrollTo({ top: 0, behavior: "smooth" });
}

function ensureAppShellVisible(reason = "") {
  const wasBooting = document.body.classList.contains("is-auth-booting");
  if (wasBooting) document.body.classList.remove("is-auth-booting");
  recoverStaleAuthSync(reason);
  if (remoteLoadInProgress && remoteLoadStartedAt && Date.now() - remoteLoadStartedAt > REMOTE_LOAD_STALE_MS) {
    console.warn(\`Recovering stale remote load\${reason ? \` after \${reason}\` : ""}.\`);
    remoteLoadInProgress = false;
    remoteLoadStartedAt = 0;
    if (syncNowButton) syncNowButton.disabled = false;
  }
  updateNavigationAccess();
  const activeId = activePageId();
  const activePage = document.getElementById(activeId);
  const needsPageRepair = !activePage?.classList.contains("is-active") || !pageAllowed(activeId) || (helperIsLoggedIn() && activeId === "loginPage");
  if (needsPageRepair) {
    const fallback = helperIsLoggedIn() ? rememberedPageForRole(currentRole()) : "loginPage";
    switchPage(pageAllowed(fallback) ? fallback : "loginPage");
  } else {
    document.body.classList.toggle("is-login-view", activeId === "loginPage" && !helperIsLoggedIn());
    syncMobileNavigationActive(activeId);
  }
  if (wasBooting && helperIsLoggedIn()) renderAllRecords({ activeOnly: true });
}

// Extracted to js/timesheet.js: scheduleAppResumeRecovery


async function resumeAppFromLifecycle(reason = "resume") {
  if (!appInitialized && reason !== "pageshow-bfcache") return;
  const now = Date.now();
  if (now - lastAppResumeAt < APP_RESUME_DEBOUNCE_MS) return;
  lastAppResumeAt = now;
  ensureAppShellVisible(reason);
  if (!helperIsLoggedIn()) {
    const restored = await restoreSupabaseSession();
    if (restored) {
      scheduleRender({ activeOnly: true });
      ensureAppShellVisible(\`\${reason}:session-restored\`);
    }
    return;
  }
  if (supabaseClient && !localTestMode && !remoteLoadInProgress && now - lastRemoteLoadFinishedAt > APP_RESUME_REMOTE_REFRESH_MS) {
    loadRemoteRecords({ render: true, pageId: activePageId(), showLoader: false, quiet: true }).catch((error) => {
      console.warn("Resume sync failed.", error);
    });
  }
}

async function initializeApp() {
  document.body.classList.add("is-auth-booting");
  applyCuddleStayTheme(getSavedCuddleStayTheme());
  let renderedDuringSessionRestore = false;
  try {
    initSupabaseClient();
    ensureTaskConfig();
    setDefaultDateAndDay();
    $("#dashboardDate").value = todayDate();
    updateConditionalSections();
    updateRotationBanner();
    updateCompletionCount();
    updateTimeDisplays();
    setupRequiredFields();
    initEvents();
    showAuthRedirectError();
    hydrateLoginFromUrl();
    if (!helperIsLoggedIn()) {
      const restoredFromSupabase = await restoreSupabaseSession();
      renderedDuringSessionRestore = restoredFromSupabase;
      if (!restoredFromSupabase && !restoreSession()) {
        clearLocalAppSession({ switchToLogin: false });
      }
    }
    if (helperIsLoggedIn()) await loadRemoteAppBranding();
    else applyAppBranding();
    updateNavigationAccess();
    if (helperIsLoggedIn()) {
      seedDefaultAdminConfigRecords();
      if (!renderedDuringSessionRestore) renderAllRecords({ activeOnly: true });
      switchPage(rememberedPageForRole(currentRole()));
      requirePasswordChangeIfNeeded();
      startAutoSync();
    } else {
      switchPage("loginPage");
    }
  } catch (error) {
    console.error("App startup recovered after an error.", error);
    const cachedUser = cachedSupabaseSessionUser();
    if (!helperIsLoggedIn() && cachedUser) {
      setHelper(cachedUser, { switchAfterLogin: false, render: false });
      renderAllRecords({ activeOnly: true });
      switchPage(rememberedPageForRole(currentRole()));
      startAutoSync();
      showToast("The app restored from saved login. Sync will retry when the connection is ready.");
    } else if (!helperIsLoggedIn()) {
      clearLocalAppSession({ switchToLogin: false });
      switchPage("loginPage");
    } else {
      renderAllRecords({ activeOnly: true });
      switchPage(rememberedPageForRole(currentRole()));
      startAutoSync();
    }
  } finally {
    appInitialized = true;
    ensureAppShellVisible("startup");
    document.body.classList.remove("is-auth-booting");
  }
}
//# sourceURL=snuggle-stay/shared.js
`;
(0, eval)(__snuggleStayModuleSource);
