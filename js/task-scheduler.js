// === MODULE: TASK SCHEDULER ===
const __snuggleStayModuleSource = `
var taskSchedulerView = localStorage.getItem("cth-task-scheduler-view") || "week";
if (!["day", "week", "month"].includes(taskSchedulerView)) taskSchedulerView = "week";
var taskSchedulerAnchorDate = todayDate();
var taskSchedulerSelectedTaskId = "";
var taskSchedulerDragTaskId = "";
var taskSchedulerPanelMode = "new";
var taskSchedulerEditingTaskId = "";
var taskSchedulerPanelOpen = false;
var taskSchedulerDraftTask = null;
var TASK_SCHEDULER_COLOR_KEY = "cth-task-scheduler-type-colors";
var TASK_SCHEDULER_SLOT_MINUTES = 15;
var TASK_SCHEDULER_DEFAULT_START_HOUR = 6;
var TASK_SCHEDULER_DEFAULT_END_HOUR = 19;
var OWNED_DOG_NEXT_BATH_TASK_SOURCE = "ownedDogNextBath";
var OWNED_DOG_BATH_TASK_START_TIME = "09:00";
var OWNED_DOG_BATH_TASK_DURATION_MINUTES = 120;
var ownedDogBathTaskSyncQueued = false;
var BOARDING_SERVICE_AUTO_TASK_SOURCE = "boardingServiceRequest";
var BOARDING_SERVICE_BATH_TASK_DURATION_MINUTES = 120;
var BOARDING_SERVICE_BOOTCAMP_TRAINING_TASK_DURATION_MINUTES = 30;
var BOARDING_SERVICE_BOOTCAMP_TRAINING_TASK_START_TIME = "09:00";
var BOARDING_SERVICE_DEFAULT_TASK_DURATION_MINUTES = 45;
var BOARDING_SERVICE_TASK_START_TIMES = ["09:00", "11:00", "13:00", "15:00", "17:00"];
var BOARDING_STAY_MILESTONE_TASK_SOURCE = "boardingStayMilestone";
var BOARDING_STAY_MILESTONE_DURATION_MINUTES = 30;
var boardingServiceTaskSyncQueued = false;
var ownedDogBathTaskLastSyncSignature = "";
var boardingServiceTaskLastSyncSignature = "";
var dailyCareLogTaskCompletionSyncQueued = false;
var dailyCareLogTaskCompletionLastSignature = "";

function scheduledCareAutoTaskId(sourceKey = "") {
  const value = String(sourceKey || "").trim();
  if (!value) return uid("scheduledCareTask");
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return "scheduledCareTask-auto-" + btoa(binary)
    .split("+").join("-")
    .split("/").join("_")
    .replace(/=+$/g, "");
}

function scheduledCareTaskBackgroundSyncAllowed() {
  if (localTestMode) return true;
  return Boolean(
    supabaseClient
    && typeof helperIsLoggedIn === "function"
    && helperIsLoggedIn()
    && typeof isStaffRole === "function"
    && isStaffRole()
  );
}

var TASK_SCHEDULER_TYPES = [
  { key: "Bath", label: "Bath", className: "is-bath" },
  { key: "Treadmill", label: "Treadmill", className: "is-treadmill" },
  { key: "Scooter Run", label: "Scooter Run", className: "is-scooter-run" },
  { key: "Yard Run", label: "Yard Run", className: "is-yard-run" },
  { key: "Training", label: "Training", className: "is-training" },
  { key: "Medication", label: "Medication", className: "is-medication" },
  { key: "Feeding Note", label: "Feeding Note", className: "is-feeding" },
  { key: "Drop Off", label: "Drop Off", className: "is-drop-off" },
  { key: "Pick Up", label: "Pick Up", className: "is-pick-up" },
  { key: "General Care", label: "General Care", className: "is-general" },
  { key: "Other", label: "Other", className: "is-other" },
];

var TASK_SCHEDULER_DEFAULT_COLORS = {
  Bath: "#0b63ff",
  Treadmill: "#22a7b8",
  "Scooter Run": "#14a7b8",
  "Yard Run": "#0f9f95",
  Training: "#eab308",
  Medication: "#22c55e",
  "Feeding Note": "#f97316",
  "Drop Off": "#06b6d4",
  "Pick Up": "#a855f7",
  "General Care": "#64748b",
  Other: "#64748b",
};

function scheduledCareTasks() {
  const archivedDogIds = new Set(readRecords("ownedDog").filter(ownedDogIsArchived).map((dog) => dog.id));
  return readRecords("scheduledCareTask")
    .filter((record) => !record.removed && (record.status === "Completed" || record.dogType !== "ownedDog" ||
      !archivedDogIds.has(record.dogId || record.sourceDogId)))
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")) || String(a.startTime || "").localeCompare(String(b.startTime || "")));
}

function scheduledCareCompletionTypeKey(value = "") {
  const key = String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (key === "scooter") return "scooter run";
  if (key === "medical behavior note" || key === "medical care") return "general care";
  return key;
}

function scheduledCareTaskCanCompleteFromDailyLog(task = {}) {
  return Boolean(task?.id && !task.removed && task.status !== "Completed" && task.status !== "Cancelled" && task.dogType === "ownedDog");
}

function scheduledCareTaskMatchesDailyLog(task = {}, log = {}) {
  if (!scheduledCareTaskCanCompleteFromDailyLog(task)) return false;
  if (String(log.source || "") === "taskScheduler") return false;
  const logDate = dateOnly(log.date || log.loggedAt || "");
  if (!logDate || dateOnly(task.date || "") !== logDate) return false;
  if (scheduledCareCompletionTypeKey(task.activityType || task.title) !== scheduledCareCompletionTypeKey(log.careType || log.category || log.type)) return false;
  return String(task.dogId || task.sourceDogId || "") === String(log.dogId || "");
}

function scheduledCareTaskSortForDailyLog(left = {}, right = {}) {
  const leftAuto = left.source === OWNED_DOG_NEXT_BATH_TASK_SOURCE ? 0 : left.autoGenerated ? 1 : 2;
  const rightAuto = right.source === OWNED_DOG_NEXT_BATH_TASK_SOURCE ? 0 : right.autoGenerated ? 1 : 2;
  return leftAuto - rightAuto ||
    String(left.startTime || "").localeCompare(String(right.startTime || "")) ||
    String(left.updatedAt || left.submittedAt || "").localeCompare(String(right.updatedAt || right.submittedAt || ""));
}

function scheduledCareTaskForDailyLog(log = {}) {
  if (String(log.source || "") === "taskScheduler") return null;
  const directTaskId = log.scheduledCareTaskId || "";
  if (directTaskId) {
    const directTask = scheduledCareTasks().find((task) => task.id === directTaskId && scheduledCareTaskCanCompleteFromDailyLog(task));
    if (directTask) return directTask;
  }
  return scheduledCareTasks()
    .filter((task) => scheduledCareTaskMatchesDailyLog(task, log))
    .sort(scheduledCareTaskSortForDailyLog)[0] || null;
}

function schedulerDailyRecordDate(record = {}) {
  return dateOnly(record.date || (typeof dailySubmissionDate === "function" ? dailySubmissionDate(record) : "") || record.submittedAt || record.createdAt || "");
}

function legacyBathLogsForDailyRecord(record = {}, existingLogs = []) {
  const recordDate = schedulerDailyRecordDate(record);
  if (!record?.id || !recordDate) return [];
  const structuredBathDogIds = new Set(existingLogs
    .filter((log) => scheduledCareCompletionTypeKey(log.careType || log.category || log.type) === "bath")
    .map((log) => String(log.dogId || ""))
    .filter(Boolean));
  return arrayValue(record.dogsBathedIds)
    .map((dogId) => String(dogId || ""))
    .filter((dogId) => dogId && !structuredBathDogIds.has(dogId))
    .map((dogId) => {
      const dog = readRecords("ownedDog").find((item) => item.id === dogId && !item.removed) || {};
      return {
        id: record.id + "-legacy-bath-" + dogId + "-Bath",
        source: "dailyLegacyBath",
        sourceCareLogId: "legacy-bath-" + dogId,
        dogId,
        dogName: ownedDogDisplayName(dog) || dog.dogName || "Dog",
        careType: "Bath",
        date: recordDate,
        loggedAt: record.updatedAt || record.submittedAt || record.createdAt || recordDate,
        completedBy: record.helperName || "",
        completedEmail: record.helperEmail || "",
      };
    });
}

function schedulerCareLogsForDailyRecord(record = {}) {
  const structuredLogs = arrayValue(record.structuredCareLogs || record.careLogs)
    .filter((log) => log?.id && String(log.source || "") !== "taskScheduler");
  return [...structuredLogs, ...legacyBathLogsForDailyRecord(record, structuredLogs)];
}

function latestOwnedDogBathLogForDate(dog = {}, date = "") {
  const targetDate = dateOnly(date);
  if (!targetDate) return null;
  return arrayValue(normalizeOwnedDogCare(dog).bathHistory)
    .filter((log) => dateOnly(log.date || log.loggedAt || "") === targetDate)
    .sort((a, b) => String(b.loggedAt || b.createdAt || "").localeCompare(String(a.loggedAt || a.createdAt || "")))[0] || null;
}

async function completeScheduledCareTaskFromCareLog(task = {}, log = {}, dailyRecord = {}) {
  if (!scheduledCareTaskCanCompleteFromDailyLog(task)) return null;
  const timestamp = log.loggedAt || log.completedAt || log.updatedAt || dailyRecord.updatedAt || new Date().toISOString();
  const staff = staffIdentity();
  const updated = upsertRecord("scheduledCareTask", {
    ...task,
    status: "Completed",
    completedAt: timestamp,
    completedBy: log.completedBy || dailyRecord.helperName || staff.name,
    completedByEmail: log.completedEmail || log.completedByEmail || dailyRecord.helperEmail || staff.email,
    careLogId: log.id || log.sourceCareLogId || task.careLogId || "",
    updatedAt: new Date().toISOString(),
  });
  await sendPayload(updated);
  return updated;
}

async function syncScheduledCareTasksFromDailyRecord(record = {}, options = {}) {
  if (!scheduledCareTaskBackgroundSyncAllowed()) return false;
  if (!record?.id || record.removed) return false;
  let changed = false;
  const logs = schedulerCareLogsForDailyRecord(record);
  for (const log of logs) {
    const task = scheduledCareTaskForDailyLog(log);
    if (!task) continue;
    await completeScheduledCareTaskFromCareLog(task, log, record);
    changed = true;
  }
  if (changed && options.render !== false && activePageId() === "taskSchedulerPage") renderTaskScheduler();
  if (changed && options.renderDashboard !== false) renderDashboard();
  return changed;
}

async function syncScheduledCareTasksFromDailyLogs(options = {}) {
  if (!scheduledCareTaskBackgroundSyncAllowed()) return false;
  let changed = false;
  const records = readRecords("dailyTask")
    .filter((record) => !record.removed)
    .sort((a, b) => String(dailySubmissionDate(a)).localeCompare(String(dailySubmissionDate(b))));
  for (const record of records) {
    changed = await syncScheduledCareTasksFromDailyRecord(record, { render: false, renderDashboard: false }) || changed;
  }
  if (changed && options.render !== false && activePageId() === "taskSchedulerPage") renderTaskScheduler();
  if (changed && options.renderDashboard !== false) renderDashboard();
  return changed;
}

function dailyCareLogTaskCompletionSyncSourceSignature() {
  const logs = readRecords("dailyTask")
    .filter((record) => !record.removed)
    .flatMap((record) => schedulerCareLogsForDailyRecord(record).map((log) => [
      record.id || "",
      log.id || "",
      log.dogId || "",
      dateOnly(log.date || log.loggedAt || ""),
      scheduledCareCompletionTypeKey(log.careType || log.category || log.type),
      log.loggedAt || log.updatedAt || "",
      log.source || "",
    ].join("::")))
    .sort();
  const tasks = scheduledCareTasks()
    .filter(scheduledCareTaskCanCompleteFromDailyLog)
    .map((task) => [
      task.id || "",
      task.dogId || task.sourceDogId || "",
      dateOnly(task.date || ""),
      scheduledCareCompletionTypeKey(task.activityType || task.title),
      task.status || "",
      task.updatedAt || task.submittedAt || "",
    ].join("::"))
    .sort();
  return logs.join("||") + "##" + tasks.join("||");
}

function scheduleDailyCareLogTaskCompletionSync(renderAfterChange = true) {
  if (!scheduledCareTaskBackgroundSyncAllowed()) return;
  const nextSignature = dailyCareLogTaskCompletionSyncSourceSignature();
  if (!dailyCareLogTaskCompletionSyncQueued && nextSignature && nextSignature === dailyCareLogTaskCompletionLastSignature) return;
  if (dailyCareLogTaskCompletionSyncQueued) return;
  dailyCareLogTaskCompletionSyncQueued = true;
  window.setTimeout(async () => {
    dailyCareLogTaskCompletionSyncQueued = false;
    try {
      const changed = await syncScheduledCareTasksFromDailyLogs({ render: false, renderDashboard: false });
      dailyCareLogTaskCompletionLastSignature = dailyCareLogTaskCompletionSyncSourceSignature();
      if (changed) scheduleOwnedDogBathTaskSync(renderAfterChange);
      if (changed && renderAfterChange && activePageId() === "taskSchedulerPage") renderTaskScheduler();
      if (changed) renderDashboard();
    } catch (error) {
      console.warn("Daily care log scheduler completion sync failed.", error);
    }
  }, 0);
}

function ownedDogNextBathTaskKey(dog = {}) {
  return dog?.id ? OWNED_DOG_NEXT_BATH_TASK_SOURCE + ":" + dog.id : "";
}

function ownedDogNextBathTaskSchedule(dog = {}) {
  const clean = normalizeOwnedDogCare(dog);
  const lastBath = dateOnly(clean.lastBath) || latestLogDate(clean.bathHistory);
  const intervalDays = nonNegativeNumberFrom(clean.bathIntervalDays, careDefaults.bathIntervalDays);
  const nextBathDate = lastBath && intervalDays > 0 ? nextBathFromFrequency(lastBath, intervalDays) : "";
  return { clean, lastBath, intervalDays, nextBathDate };
}

function isOwnedDogNextBathTask(task = {}, dogId = "") {
  if (!task || task.removed) return false;
  if (task.source === OWNED_DOG_NEXT_BATH_TASK_SOURCE && (!dogId || task.sourceDogId === dogId || task.dogId === dogId)) return true;
  return Boolean(task.autoGenerated && task.sourceKey === OWNED_DOG_NEXT_BATH_TASK_SOURCE + ":" + (dogId || task.dogId));
}

function activeOwnedDogNextBathTask(dog = {}) {
  return activeOwnedDogNextBathTasks(dog)[0] || null;
}

function activeOwnedDogNextBathTasks(dog = {}) {
  return readRecords("scheduledCareTask")
    .filter((task) => isOwnedDogNextBathTask(task, dog.id) && task.status !== "Completed" && task.status !== "Cancelled")
    .sort((a, b) => String(b.updatedAt || b.submittedAt || "").localeCompare(String(a.updatedAt || a.submittedAt || "")));
}

function existingOwnedDogBathTaskOnDate(dog = {}, date = "", excludeId = "") {
  if (!dog?.id || !date) return null;
  return scheduledCareTasks().find((task) =>
    task.id !== excludeId &&
    task.dogType === "ownedDog" &&
    task.dogId === dog.id &&
    (task.activityType === "Bath" || task.title === "Bath") &&
    task.date === date &&
    task.status !== "Cancelled"
  ) || null;
}

function ownedDogNextBathTaskPayload(dog = {}, existing = {}) {
  const { clean, lastBath, intervalDays, nextBathDate } = ownedDogNextBathTaskSchedule(dog);
  const now = new Date().toISOString();
  const sourceKey = ownedDogNextBathTaskKey(clean);
  return {
    ...existing,
    type: "scheduledCareTask",
    id: existing.id || scheduledCareAutoTaskId(sourceKey),
    submittedAt: existing.submittedAt || now,
    createdAt: existing.createdAt || now,
    updatedAt: now,
    title: "Bath",
    dogType: "ownedDog",
    dogId: clean.id,
    dogName: ownedDogDisplayName(clean),
    activityType: "Bath",
    date: nextBathDate,
    startTime: OWNED_DOG_BATH_TASK_START_TIME,
    durationMinutes: OWNED_DOG_BATH_TASK_DURATION_MINUTES,
    assignedToName: "",
    assignedToEmail: "",
    notes: "",
    status: existing.status || "Scheduled",
    boardingStayId: "",
    boardingRequestCode: "",
    boardingServiceTaskId: "",
    boardingServiceTaskKey: "",
    boardingServiceRef: "",
    completedAt: existing.completedAt || "",
    completedBy: existing.completedBy || "",
    completedByEmail: existing.completedByEmail || "",
    careLogId: existing.careLogId || "",
    removed: false,
    autoGenerated: true,
    source: OWNED_DOG_NEXT_BATH_TASK_SOURCE,
    sourceType: "ownedDog",
    sourceDogId: clean.id,
    sourceKey,
    sourceLastBath: lastBath,
    sourceBathIntervalDays: intervalDays,
    sourceBathDate: nextBathDate,
    sourceManualOverride: false,
  };
}

async function retireOwnedDogNextBathTask(task = {}, options = {}) {
  if (!task?.id || task.status === "Completed" || (task.sourceManualOverride && !options.force)) return false;
  const updated = upsertRecord("scheduledCareTask", {
    ...task,
    removed: true,
    removedAt: new Date().toISOString(),
    removedBy: currentUser?.name || helperName?.value || "System",
    updatedAt: new Date().toISOString(),
  });
  await sendPayload(updated);
  return true;
}

async function retireDuplicateOwnedDogNextBathTasks(dog = {}, keepId = "") {
  let changed = false;
  const duplicateTasks = activeOwnedDogNextBathTasks(dog).filter((task) => task.id !== keepId && !task.sourceManualOverride);
  for (const task of duplicateTasks) {
    changed = await retireOwnedDogNextBathTask(task) || changed;
  }
  return changed;
}

async function syncOwnedDogBathTask(dog = {}) {
  if (!dog?.id || ownedDogIsArchived(dog)) return false;
  const { clean, lastBath, intervalDays, nextBathDate } = ownedDogNextBathTaskSchedule(dog);
  let existingAutoTask = activeOwnedDogNextBathTask(clean);
  let sourceChangedForManualOverride = false;
  if (!nextBathDate || clean.removed) {
    return retireDuplicateOwnedDogNextBathTasks(clean, "");
  }
  if (typeof scheduledCareTaskDateIsLoaded === "function" && !scheduledCareTaskDateIsLoaded(nextBathDate)) return false;
  if (existingAutoTask && lastBath && dateOnly(existingAutoTask.date || "") === dateOnly(lastBath)) {
    const bathLog = latestOwnedDogBathLogForDate(clean, lastBath) || {};
    await completeScheduledCareTaskFromCareLog(existingAutoTask, {
      ...bathLog,
      id: bathLog.sourceCareLogId || bathLog.id || existingAutoTask.careLogId || "",
      dogId: clean.id,
      dogName: ownedDogDisplayName(clean),
      careType: "Bath",
      date: lastBath,
      completedBy: bathLog.completedBy || "Staff",
      completedEmail: bathLog.completedEmail || bathLog.completedByEmail || "",
    });
    existingAutoTask = activeOwnedDogNextBathTask(clean);
  }
  if (existingAutoTask?.sourceManualOverride) {
    const sourceChanged = existingAutoTask.sourceLastBath !== lastBath ||
      Number(existingAutoTask.sourceBathIntervalDays || 0) !== Number(intervalDays || 0) ||
      existingAutoTask.sourceBathDate !== nextBathDate;
    if (!sourceChanged) return retireDuplicateOwnedDogNextBathTasks(clean, existingAutoTask.id);
    sourceChangedForManualOverride = true;
  }

  const sameDateTask = existingOwnedDogBathTaskOnDate(clean, nextBathDate, existingAutoTask?.id || "");
  if (sameDateTask && !isOwnedDogNextBathTask(sameDateTask, clean.id)) {
    const changed = sourceChangedForManualOverride ? await retireOwnedDogNextBathTask(existingAutoTask, { force: true }) : false;
    return await retireDuplicateOwnedDogNextBathTasks(clean, "") || changed;
  }

  const nextPayload = ownedDogNextBathTaskPayload(clean, existingAutoTask || {});
  const changed = !existingAutoTask ||
    existingAutoTask.date !== nextPayload.date ||
    existingAutoTask.startTime !== nextPayload.startTime ||
    Number(existingAutoTask.durationMinutes || 0) !== nextPayload.durationMinutes ||
    existingAutoTask.dogName !== nextPayload.dogName ||
    existingAutoTask.title !== nextPayload.title ||
    existingAutoTask.activityType !== nextPayload.activityType ||
    existingAutoTask.assignedToName !== nextPayload.assignedToName ||
    existingAutoTask.notes !== nextPayload.notes ||
    existingAutoTask.sourceLastBath !== nextPayload.sourceLastBath ||
    Number(existingAutoTask.sourceBathIntervalDays || 0) !== nextPayload.sourceBathIntervalDays;
  if (!changed) return retireDuplicateOwnedDogNextBathTasks(clean, existingAutoTask.id);
  const saved = upsertRecord("scheduledCareTask", nextPayload);
  await sendPayload(saved);
  await retireDuplicateOwnedDogNextBathTasks(clean, saved.id);
  return true;
}

async function syncOwnedDogBathTasks() {
  if (!scheduledCareTaskBackgroundSyncAllowed()) return false;
  let changed = false;
  for (const dog of activeOwnedDogRecords()) {
    changed = await syncOwnedDogBathTask(dog) || changed;
  }
  return changed;
}

function scheduleOwnedDogBathTaskSync(renderAfterChange = true) {
  if (!scheduledCareTaskBackgroundSyncAllowed()) return;
  const nextSignature = ownedDogBathTaskSyncSourceSignature();
  if (!ownedDogBathTaskSyncQueued && nextSignature && nextSignature === ownedDogBathTaskLastSyncSignature) return;
  if (ownedDogBathTaskSyncQueued) return;
  ownedDogBathTaskSyncQueued = true;
  window.setTimeout(async () => {
    ownedDogBathTaskSyncQueued = false;
    try {
      const changed = await syncOwnedDogBathTasks();
      ownedDogBathTaskLastSyncSignature = ownedDogBathTaskSyncSourceSignature();
      if (changed && renderAfterChange && activePageId() === "taskSchedulerPage") renderTaskScheduler();
    } catch (error) {
      console.warn("Owned dog bath task sync failed.", error);
    }
  }, 0);
}

function ownedDogBathTaskSyncSourceSignature() {
  const dogs = activeOwnedDogRecords()
    .map((dog) => {
      const schedule = ownedDogNextBathTaskSchedule(dog);
      return [
        dog.id,
        dog.dogName || "",
        schedule.lastBath || "",
        schedule.intervalDays || "",
        schedule.nextBathDate || "",
        dog.updatedAt || "",
      ].join("::");
    })
    .sort();
  const tasks = readRecords("scheduledCareTask")
    .filter((task) => isOwnedDogNextBathTask(task))
    .map((task) => [
      task.id,
      task.dogId || task.sourceDogId || "",
      task.date || "",
      task.startTime || "",
      task.durationMinutes || "",
      task.status || "",
      task.removed ? "removed" : "active",
      task.sourceManualOverride ? "manual" : "auto",
      task.sourceLastBath || "",
      task.sourceBathIntervalDays || "",
    ].join("::"))
    .sort();
  return JSON.stringify({ dogs, tasks });
}

function isBoardingServiceAutoTask(task = {}, sourceKey = "") {
  if (!task || task.removed) return false;
  if (sourceKey) return task.sourceKey === sourceKey;
  return task.source === BOARDING_SERVICE_AUTO_TASK_SOURCE
    || task.sourceType === "boardingService"
    || Boolean(task.autoGenerated && String(task.sourceKey || "").startsWith(BOARDING_SERVICE_AUTO_TASK_SOURCE + ":"));
}

function activeBoardingServiceAutoTasks(sourceKey = "") {
  return readRecords("scheduledCareTask").filter((task) =>
    isBoardingServiceAutoTask(task, sourceKey) &&
    task.status !== "Completed" &&
    task.status !== "Cancelled"
  );
}

function boardingServiceAutoTasksForRecord(record = {}) {
  const sourceIds = new Set([record.id, ...arrayValue(record.sourceRecordIds)].filter(Boolean));
  return activeBoardingServiceAutoTasks().filter((task) =>
    sourceIds.has(task.sourceDogId || task.dogId) ||
    sourceIds.has(task.dogId) ||
    String(task.sourceKey || "").includes(":" + (record.id || "") + ":")
  );
}

function isBoardingStayMilestoneAutoTask(task = {}, sourceKey = "") {
  if (!task || task.removed) return false;
  if (sourceKey) return task.sourceKey === sourceKey;
  return task.source === BOARDING_STAY_MILESTONE_TASK_SOURCE
    || task.sourceType === "boardingStayMilestone"
    || Boolean(task.autoGenerated && String(task.sourceKey || "").startsWith(BOARDING_STAY_MILESTONE_TASK_SOURCE + ":"));
}

function boardingStayMilestoneAutoTasks(sourceKey = "") {
  return readRecords("scheduledCareTask").filter((task) =>
    isBoardingStayMilestoneAutoTask(task, sourceKey) &&
    task.status !== "Cancelled"
  );
}

function boardingStayMilestoneAutoTasksForRecord(record = {}) {
  const sourceIds = new Set([record.id, ...arrayValue(record.sourceRecordIds)].filter(Boolean));
  return boardingStayMilestoneAutoTasks().filter((task) =>
    sourceIds.has(task.sourceDogId || task.dogId) ||
    sourceIds.has(task.dogId) ||
    String(task.sourceKey || "").includes(":" + (record.id || "") + ":")
  );
}

function boardingServiceTaskIsConfirmed(record = {}, stay = {}) {
  const status = typeof boardingStayDisplayStatus === "function" ? boardingStayDisplayStatus(record, stay) : stay.status || record.boardingStatus || "";
  return ["Checked In", "In Kennel", "Ready For Pickup", "Checked Out"].includes(status);
}

function boardingServiceTaskStayIsSchedulable(record = {}, stay = {}) {
  const status = typeof boardingStayDisplayStatus === "function" ? boardingStayDisplayStatus(record, stay) : stay.status || record.boardingStatus || "";
  return ["Approved", "Checked In", "In Kennel", "Ready For Pickup"].includes(status);
}

function boardingServiceTaskActivityType(task = {}) {
  const name = String(typeof boardingServiceTaskDisplayName === "function" ? boardingServiceTaskDisplayName(task) : task.serviceName || task.label || "").trim();
  const lookup = typeof normalizedServiceLookupText === "function" ? normalizedServiceLookupText(name) : name.toLowerCase();
  if (typeof boardingServiceTaskIsBath === "function" && boardingServiceTaskIsBath(task)) return "Bath";
  if (typeof boardingServiceTaskIsTreadmill === "function" && boardingServiceTaskIsTreadmill(task)) return "Treadmill";
  if (lookup.includes("scooter")) return "Scooter Run";
  if (lookup.includes("yard")) return "Yard Run";
  if (lookup.includes("training")) return "Training";
  if (lookup.includes("medication") || lookup.includes("medicine")) return "Medication";
  if (lookup.includes("feeding") || lookup.includes("feed")) return "Feeding Note";
  const exact = TASK_SCHEDULER_TYPES.find((type) => type.key.toLowerCase() === name.toLowerCase() || type.label.toLowerCase() === name.toLowerCase());
  return exact?.key || "Other";
}

function boardingServiceTaskDurationMinutes(task = {}) {
  if (typeof boardingServiceTaskIsBath === "function" && boardingServiceTaskIsBath(task)) return BOARDING_SERVICE_BATH_TASK_DURATION_MINUTES;
  if (typeof boardingServiceTaskIsBootcampTraining === "function" && boardingServiceTaskIsBootcampTraining(task)) return BOARDING_SERVICE_BOOTCAMP_TRAINING_TASK_DURATION_MINUTES;
  return Number(task.durationMinutes || task.minutes || 0) || BOARDING_SERVICE_DEFAULT_TASK_DURATION_MINUTES;
}

function boardingServicePickupMinutes(stay = {}) {
  const pickup = new Date(stay.pickupTime || stay.scheduledPickupTime || stay.requestedPickupTime || 0);
  if (Number.isNaN(pickup.getTime())) return null;
  return pickup.getHours() * 60 + pickup.getMinutes();
}

function boardingServiceTaskDateForUnit(record = {}, stay = {}, task = {}, unitIndex = 1) {
  if (typeof boardingServiceTaskIsBath === "function" && boardingServiceTaskIsBath(task) && typeof boardingServiceBathScheduleDate === "function") {
    return boardingServiceBathScheduleDate(record, stay);
  }
  const eligibleDates = typeof boardingServiceEligibleDates === "function" ? boardingServiceEligibleDates(record, stay) : [todayDate()];
  const dates = eligibleDates.length ? eligibleDates : [todayDate()];
  return dates[(Math.max(1, Number(unitIndex || 1)) - 1) % dates.length];
}

function boardingServiceTaskStartTimeForUnit(record = {}, stay = {}, task = {}, unitIndex = 1) {
  const duration = boardingServiceTaskDurationMinutes(task);
  if (typeof boardingServiceTaskIsBath === "function" && boardingServiceTaskIsBath(task)) {
    const pickupMinutes = boardingServicePickupMinutes(stay);
    const pickupIsAfternoon = typeof boardingServicePickupIsAfternoon === "function" && boardingServicePickupIsAfternoon(stay);
    if (pickupMinutes !== null && pickupIsAfternoon) {
      const targetEnd = pickupMinutes - 30;
      const start = Math.max(9 * 60, Math.min(17 * 60 - duration, targetEnd - duration));
      return taskSchedulerTimeFromMinutes(Math.floor(start / TASK_SCHEDULER_SLOT_MINUTES) * TASK_SCHEDULER_SLOT_MINUTES);
    }
    return "09:00";
  }
  if (typeof boardingServiceTaskIsBootcampTraining === "function" && boardingServiceTaskIsBootcampTraining(task)) return BOARDING_SERVICE_BOOTCAMP_TRAINING_TASK_START_TIME;
  if (task.defaultStartTime) return String(task.defaultStartTime || "09:00").slice(0, 5);
  const eligibleDates = typeof boardingServiceEligibleDates === "function" ? boardingServiceEligibleDates(record, stay) : [todayDate()];
  const wave = Math.floor((Math.max(1, Number(unitIndex || 1)) - 1) / Math.max(1, eligibleDates.length || 1));
  return BOARDING_SERVICE_TASK_START_TIMES[wave % BOARDING_SERVICE_TASK_START_TIMES.length] || "09:00";
}

function boardingServiceSchedulerStayIdentity(record = {}, stay = {}) {
  return stay.requestCode || (typeof boardingStayRequestCode === "function" ? boardingStayRequestCode(record, stay) : "") || stay.id || "";
}

function boardingServiceTaskBathSchedulePriority(task = {}) {
  if (typeof boardingServiceTaskIsBath !== "function" || !boardingServiceTaskIsBath(task)) return 0;
  const text = typeof normalizedServiceLookupText === "function"
    ? normalizedServiceLookupText(typeof boardingServiceTaskDisplayName === "function" ? boardingServiceTaskDisplayName(task) : task.serviceName || task.label || "")
    : String(task.serviceName || task.label || "").toLowerCase();
  if (text.includes("full premium bath")) return 0;
  if (text === "bath" || text === "full bath" || text.startsWith("full bath")) return 1;
  if (text.includes("de shed") || text.includes("deshed") || text.includes("de shedding") || text.includes("add on") || text.includes("addon")) return 8;
  return 3;
}

function boardingServiceTaskSchedulerSort(left = {}, right = {}) {
  return boardingServiceTaskBathSchedulePriority(left) - boardingServiceTaskBathSchedulePriority(right) ||
    String(typeof boardingServiceTaskDisplayName === "function" ? boardingServiceTaskDisplayName(left) : left.serviceName || left.label || "").localeCompare(String(typeof boardingServiceTaskDisplayName === "function" ? boardingServiceTaskDisplayName(right) : right.serviceName || right.label || ""));
}

function boardingServiceTaskSchedulerCanonicalKey(record = {}, stay = {}, task = {}, unitIndex = 1) {
  const stayIdentity = boardingServiceSchedulerStayIdentity(record, stay);
  const unit = typeof boardingServiceTaskUnitIndexValue === "function" ? boardingServiceTaskUnitIndexValue(unitIndex) || 1 : Number(unitIndex || 1) || 1;
  if (typeof boardingServiceTaskIsBath === "function" && boardingServiceTaskIsBath(task)) {
    return [BOARDING_SERVICE_AUTO_TASK_SOURCE, record.id || "", stayIdentity || "", "bath", unit].join(":");
  }
  if (typeof boardingServiceTaskUnitSourceKey === "function") return boardingServiceTaskUnitSourceKey(record, stay, task, unit);
  const taskKey = typeof boardingServiceTaskKey === "function" ? boardingServiceTaskKey(task) : task.id || task.serviceName || task.label || "";
  return [BOARDING_SERVICE_AUTO_TASK_SOURCE, record.id || "", stayIdentity || "", taskKey || "", unit].join(":");
}

function scheduledBoardingServiceTaskIsBath(task = {}) {
  const activity = String(task.activityType || task.title || "").trim();
  if (scheduledCareCompletionTypeKey(activity) === "bath") return true;
  const serviceText = typeof normalizedServiceLookupText === "function"
    ? normalizedServiceLookupText([task.boardingServiceTaskKey, task.boardingServiceUnitLabel].filter(Boolean).join(" "))
    : String([task.boardingServiceTaskKey, task.boardingServiceUnitLabel].filter(Boolean).join(" ")).toLowerCase();
  return serviceText === "bath" || serviceText.includes(" bath") || serviceText.startsWith("bath") || serviceText.includes("premium bath");
}

function boardingServiceStayForScheduledTask(record = {}, task = {}) {
  const taskStayId = String(task.sourceStayId || task.boardingStayId || "").trim();
  const taskRequestCode = String(task.sourceRequestCode || task.boardingRequestCode || "").trim();
  return arrayValue(record.stays).find((stay) =>
    (taskStayId && stay.id === taskStayId) ||
    (taskRequestCode && boardingServiceSchedulerStayIdentity(record, stay) === taskRequestCode)
  ) || null;
}

function scheduledBoardingServiceTaskCanonicalKey(record = {}, stay = {}, task = {}) {
  const unit = typeof boardingServiceTaskUnitIndexValue === "function" ? boardingServiceTaskUnitIndexValue(task.boardingServiceUnitIndex || 1) || 1 : Number(task.boardingServiceUnitIndex || 1) || 1;
  const stayIdentity = boardingServiceSchedulerStayIdentity(record, stay);
  if (scheduledBoardingServiceTaskIsBath(task)) {
    return [BOARDING_SERVICE_AUTO_TASK_SOURCE, record.id || "", stayIdentity || "", "bath", unit].join(":");
  }
  return task.sourceKey || [BOARDING_SERVICE_AUTO_TASK_SOURCE, record.id || "", stayIdentity || "", task.boardingServiceTaskKey || task.boardingServiceTaskId || task.activityType || task.title || "", unit].join(":");
}

function activeBoardingServiceAutoTasksForCanonical(record = {}, stay = {}, canonicalKey = "") {
  if (!canonicalKey) return [];
  return boardingServiceAutoTasksForRecord(record).filter((task) =>
    task.status !== "Completed" &&
    task.status !== "Cancelled" &&
    scheduledBoardingServiceTaskCanonicalKey(record, stay, task) === canonicalKey
  );
}

function uniqueScheduledCareTasks(tasks = []) {
  const seen = new Set();
  return tasks.filter((task) => {
    if (!task?.id || seen.has(task.id)) return false;
    seen.add(task.id);
    return true;
  });
}

function taskSchedulerTimeFromDateTime(value = "", fallback = "09:00") {
  const source = new Date(value || 0);
  if (!Number.isNaN(source.getTime())) {
    return taskSchedulerTimeFromMinutes(source.getHours() * 60 + source.getMinutes());
  }
  const match = String(value || "").match(/T(\\d{2}:\\d{2})/);
  return match ? match[1] : fallback;
}

function boardingStayMilestoneSourceKey(record = {}, stay = {}, milestoneType = "") {
  const stayIdentity = stay.requestCode || (typeof boardingStayRequestCode === "function" ? boardingStayRequestCode(record, stay) : "") || stay.id || "";
  return [BOARDING_STAY_MILESTONE_TASK_SOURCE, record.id || "", stayIdentity || "", milestoneType].join(":");
}

function boardingStayMilestoneTypeForTask(task = {}) {
  const explicit = String(task.sourceMilestoneType || "").trim();
  if (explicit) return explicit;
  const label = String(task.activityType || task.title || "").toLowerCase();
  if (label.includes("drop")) return "dropOff";
  if (label.includes("pick")) return "pickUp";
  return "";
}

function boardingStayMilestoneTaskMatchesDateTime(task = {}, milestone = {}) {
  const plannedDate = dateOnly(milestone.dateTime || "");
  const plannedStart = taskSchedulerTimeFromDateTime(milestone.dateTime || "", "");
  const taskDate = task.date || dateOnly(task.sourceMilestoneDateTime || "");
  const taskStart = String(task.startTime || taskSchedulerTimeFromDateTime(task.sourceMilestoneDateTime || "", "")).slice(0, 5);
  return Boolean(plannedDate && plannedStart && taskDate === plannedDate && taskStart === plannedStart);
}

function boardingStayMilestoneTaskMatchesMilestone(record = {}, stay = {}, milestone = {}, task = {}, sourceKey = "") {
  if (!isBoardingStayMilestoneAutoTask(task)) return false;
  if (sourceKey && task.sourceKey === sourceKey) return true;
  const recordIds = new Set([record.id, ...arrayValue(record.sourceRecordIds)].filter(Boolean).map(String));
  const taskDogId = String(task.sourceDogId || task.dogId || "");
  if (!recordIds.has(taskDogId)) return false;
  if (boardingStayMilestoneTypeForTask(task) !== milestone.type) return false;
  if (!boardingStayMilestoneTaskMatchesDateTime(task, milestone)) return false;

  const requestCode = typeof boardingStayRequestCode === "function" ? boardingStayRequestCode(record, stay) : stay.requestCode || "";
  const taskRequestCode = String(task.sourceRequestCode || task.boardingRequestCode || "").trim();
  if (requestCode && taskRequestCode && requestCode === taskRequestCode) return true;

  const stayIds = new Set([
    stay.id,
    ...arrayValue(stay.sourceStayIds),
    ...arrayValue(stay.duplicateStayIds),
  ].filter(Boolean).map(String));
  const taskStayId = String(task.sourceStayId || task.boardingStayId || "").trim();
  if (taskStayId && stayIds.has(taskStayId)) return true;

  // Legacy generated tasks may carry stale request/stay ids; same dog, milestone type, and exact time is the compatibility match.
  return true;
}

function boardingStayMilestoneTaskCandidates(record = {}, stay = {}, milestone = {}, sourceKey = "") {
  return boardingStayMilestoneAutoTasks().filter((task) =>
    boardingStayMilestoneTaskMatchesMilestone(record, stay, milestone, task, sourceKey)
  );
}

function boardingStayMilestoneDefinitions(record = {}, stay = {}) {
  const serviceOnly = typeof isServiceRequestStay === "function" && isServiceRequestStay(record, stay);
  const dropoffTime = stay.dropoffTime || stay.scheduledDropoffTime || stay.requestedDropoffTime || "";
  const pickupTime = serviceOnly ? "" : stay.pickupTime || stay.scheduledPickupTime || stay.requestedPickupTime || "";
  const items = [];
  if (dropoffTime) {
    items.push({
      type: "dropOff",
      activityType: "Drop Off",
      title: serviceOnly ? "Service Drop Off" : "Drop Off",
      dateTime: dropoffTime,
      note: serviceOnly ? "Auto scheduled from service-only request drop-off time." : "Auto scheduled from boarding stay drop-off time.",
    });
  }
  if (pickupTime) {
    items.push({
      type: "pickUp",
      activityType: "Pick Up",
      title: "Pick Up",
      dateTime: pickupTime,
      note: "Auto scheduled from boarding stay pick-up time.",
    });
  }
  return items.filter((item) => dateOnly(item.dateTime));
}

function boardingStayMilestoneCompletion(record = {}, stay = {}, milestone = {}, existing = {}) {
  if (milestone.type !== "dropOff") return null;
  const status = typeof boardingStayDisplayStatus === "function" ? boardingStayDisplayStatus(record, stay) : stay.status || record.boardingStatus || "";
  if (!["Checked In", "In Kennel", "Ready For Pickup", "Checked Out"].includes(status)) return null;

  const requestCode = typeof boardingStayRequestCode === "function" ? boardingStayRequestCode(record, stay) : stay.requestCode || "";
  const matchedHistory = arrayValue(record.statusHistory).slice().reverse().find((entry) => {
    const toStatus = typeof normalizeBoardingStatus === "function"
      ? normalizeBoardingStatus({ boardingStatus: entry.to || entry.toStatus || entry.status || "" })
      : entry.to || entry.toStatus || entry.status || "";
    if (!["Checked In", "In Kennel", "Ready For Pickup", "Checked Out"].includes(toStatus)) return false;
    if (entry.stayId && stay.id && entry.stayId !== stay.id) return false;
    if (entry.requestCode && requestCode && entry.requestCode !== requestCode) return false;
    return true;
  }) || {};
  const checkIn = stay.checkIn || {};
  return {
    completedAt: existing.completedAt || stay.actualDropoffAt || stay.actualCheckInAt || stay.checkedInAt || checkIn.actualDropoffAt || checkIn.actualCheckInAt || checkIn.verifiedAt || matchedHistory.date || record.checkedInAt || record.inKennelAt || stay.kennelAssignedAt || record.kennelAssignedAt || stay.updatedAt || record.updatedAt || new Date().toISOString(),
    completedBy: existing.completedBy || checkIn.verifiedBy || matchedHistory.by || matchedHistory.changedBy || "Boarding check-in",
    completedByEmail: existing.completedByEmail || checkIn.verifiedByEmail || matchedHistory.byEmail || matchedHistory.changedByEmail || "",
    careLogId: existing.careLogId || "",
  };
}

function boardingStayMilestoneScheduledTaskPayload(record = {}, stay = {}, milestone = {}, existing = {}) {
  const now = new Date().toISOString();
  const requestCode = typeof boardingStayRequestCode === "function" ? boardingStayRequestCode(record, stay) : stay.requestCode || "";
  const sourceKey = boardingStayMilestoneSourceKey(record, stay, milestone.type);
  const plannedDate = dateOnly(milestone.dateTime);
  const plannedStartTime = taskSchedulerTimeFromDateTime(milestone.dateTime, "09:00");
  const manual = Boolean(existing.sourceManualOverride);
  const completion = existing.status === "Completed" ? {
    completedAt: existing.completedAt || "",
    completedBy: existing.completedBy || "",
    completedByEmail: existing.completedByEmail || "",
    careLogId: existing.careLogId || "",
  } : boardingStayMilestoneCompletion(record, stay, milestone, existing);
  const completed = existing.status === "Completed" || Boolean(completion);
  return {
    ...existing,
    type: "scheduledCareTask",
    id: existing.id || scheduledCareAutoTaskId(sourceKey),
    submittedAt: existing.submittedAt || now,
    createdAt: existing.createdAt || now,
    updatedAt: now,
    title: completed ? existing.title || milestone.title : milestone.title,
    dogType: "boardingDog",
    dogId: record.id,
    dogName: record.dogName || "Boarding Dog",
    activityType: milestone.activityType,
    date: manual || completed ? existing.date || plannedDate : plannedDate,
    startTime: manual || completed ? existing.startTime || plannedStartTime : plannedStartTime,
    durationMinutes: manual || completed ? Number(existing.durationMinutes || BOARDING_STAY_MILESTONE_DURATION_MINUTES) : BOARDING_STAY_MILESTONE_DURATION_MINUTES,
    assignedToName: existing.assignedToName || "",
    assignedToEmail: existing.assignedToEmail || "",
    notes: manual || completed ? existing.notes || milestone.note : milestone.note,
    status: completed ? "Completed" : existing.status || "Scheduled",
    boardingStayId: stay.id || "",
    boardingRequestCode: requestCode,
    boardingServiceTaskId: "",
    boardingServiceTaskKey: "",
    boardingServiceRef: [stay.id || "", requestCode || "", "", ""].join("::"),
    completedAt: completion?.completedAt || "",
    completedBy: completion?.completedBy || "",
    completedByEmail: completion?.completedByEmail || "",
    careLogId: completion?.careLogId || "",
    removed: false,
    autoGenerated: true,
    source: BOARDING_STAY_MILESTONE_TASK_SOURCE,
    sourceType: "boardingStayMilestone",
    sourceDogId: record.id,
    sourceStayId: stay.id || "",
    sourceRequestCode: requestCode,
    sourceMilestoneType: milestone.type,
    sourceMilestoneDateTime: milestone.dateTime || "",
    sourceKey,
    sourceManualOverride: manual,
    confirmationStatus: "",
    pendingReason: "",
  };
}

function boardingStayMilestoneTaskNeedsUpdate(existing = {}, draft = {}) {
  if (existing.status === "Completed") return false;
  return [
    "title",
    "dogType",
    "dogId",
    "dogName",
    "activityType",
    "date",
    "startTime",
    "durationMinutes",
    "assignedToName",
    "assignedToEmail",
    "notes",
    "status",
    "completedAt",
    "completedBy",
    "completedByEmail",
    "careLogId",
    "boardingStayId",
    "boardingRequestCode",
    "sourceKey",
    "sourceManualOverride",
    "sourceMilestoneType",
    "sourceMilestoneDateTime",
  ].some((field) => String(existing[field] || "") !== String(draft[field] || ""));
}

function preferredBoardingStayMilestoneTask(candidates = []) {
  return candidates.slice().sort((a, b) => {
    const completedDelta = Number(b.status === "Completed") - Number(a.status === "Completed");
    if (completedDelta) return completedDelta;
    const manualDelta = Number(Boolean(b.sourceManualOverride)) - Number(Boolean(a.sourceManualOverride));
    if (manualDelta) return manualDelta;
    return String(b.updatedAt || b.submittedAt || "").localeCompare(String(a.updatedAt || a.submittedAt || ""));
  })[0] || null;
}

function boardingStayMilestoneSourceKeyStillNeeded(record = {}, sourceKey = "") {
  if (!sourceKey) return false;
  return arrayValue(record.stays).some((stay) => {
    if (!boardingServiceTaskStayIsSchedulable(record, stay)) return false;
    return boardingStayMilestoneDefinitions(record, stay).some((milestone) =>
      boardingStayMilestoneSourceKey(record, stay, milestone.type) === sourceKey
    );
  });
}

function boardingServiceScheduledTaskPayload(record = {}, stay = {}, serviceTask = {}, unit = {}, existing = {}) {
  const now = new Date().toISOString();
  const unitIndex = unit.index || unit.unitIndex || 1;
  const requestCode = typeof boardingStayRequestCode === "function" ? boardingStayRequestCode(record, stay) : stay.requestCode || "";
  const taskKey = typeof boardingServiceTaskKey === "function" ? boardingServiceTaskKey(serviceTask) : "";
  const sourceKey = typeof boardingServiceTaskUnitSourceKey === "function"
    ? boardingServiceTaskUnitSourceKey(record, stay, serviceTask, unitIndex)
    : [BOARDING_SERVICE_AUTO_TASK_SOURCE, record.id || "", stay.id || requestCode || "", serviceTask.id || taskKey || "", unitIndex].join(":");
  const activityType = boardingServiceTaskActivityType(serviceTask);
  const plannedDate = boardingServiceTaskDateForUnit(record, stay, serviceTask, unitIndex);
  const plannedStartTime = boardingServiceTaskStartTimeForUnit(record, stay, serviceTask, unitIndex);
  const plannedDuration = boardingServiceTaskDurationMinutes(serviceTask);
  const confirmed = boardingServiceTaskIsConfirmed(record, stay);
  const manual = Boolean(existing.sourceManualOverride);
  const quantity = typeof boardingServiceTaskUnitCount === "function" ? boardingServiceTaskUnitCount(serviceTask) : Number(serviceTask.quantity || unit.unitCount || 1) || 1;
  const alert = typeof boardingServiceTaskStackingAlert === "function" ? boardingServiceTaskStackingAlert(record, stay, serviceTask) : "";
  const notes = manual
    ? existing.notes || ""
    : ["Auto scheduled from boarding service request.", alert].filter(Boolean).join(" ");
  return {
    ...existing,
    type: "scheduledCareTask",
    id: existing.id || scheduledCareAutoTaskId(sourceKey),
    submittedAt: existing.submittedAt || now,
    createdAt: existing.createdAt || now,
    updatedAt: now,
    title: activityType + (quantity > 1 ? " " + unitIndex + " of " + quantity : ""),
    dogType: "boardingDog",
    dogId: record.id,
    dogName: record.dogName || "Boarding Dog",
    activityType,
    date: manual ? existing.date || plannedDate : plannedDate,
    startTime: manual ? existing.startTime || plannedStartTime : plannedStartTime,
    durationMinutes: manual ? Number(existing.durationMinutes || plannedDuration) : plannedDuration,
    assignedToName: existing.assignedToName || "",
    assignedToEmail: existing.assignedToEmail || "",
    notes,
    status: existing.status || "Scheduled",
    boardingStayId: stay.id || "",
    boardingRequestCode: requestCode,
    boardingServiceTaskId: serviceTask.id || "",
    boardingServiceTaskKey: taskKey,
    boardingServiceRef: [stay.id || "", requestCode || "", serviceTask.id || "", taskKey || ""].join("::"),
    boardingServiceUnitId: unit.id || (typeof boardingServiceTaskUnitId === "function" ? boardingServiceTaskUnitId(serviceTask, unitIndex) : ""),
    boardingServiceUnitIndex: unitIndex,
    boardingServiceUnitCount: quantity,
    boardingServiceUnitLabel: unit.label || "",
    completedAt: existing.completedAt || "",
    completedBy: existing.completedBy || "",
    completedByEmail: existing.completedByEmail || "",
    careLogId: existing.careLogId || "",
    removed: false,
    autoGenerated: true,
    source: BOARDING_SERVICE_AUTO_TASK_SOURCE,
    sourceType: "boardingService",
    sourceDogId: record.id,
    sourceStayId: stay.id || "",
    sourceRequestCode: requestCode,
    sourceServiceTaskId: serviceTask.id || "",
    sourceServiceTaskKey: taskKey,
    sourceKey,
    sourceManualOverride: manual,
    confirmationStatus: confirmed ? "confirmed" : "pendingCheckIn",
    pendingReason: confirmed ? "" : "Pending check-in",
  };
}

function boardingServiceAutoTaskNeedsUpdate(existing = {}, draft = {}) {
  return [
    "title",
    "dogType",
    "dogId",
    "dogName",
    "activityType",
    "date",
    "startTime",
    "durationMinutes",
    "assignedToName",
    "assignedToEmail",
    "notes",
    "status",
    "boardingStayId",
    "boardingRequestCode",
    "boardingServiceTaskId",
    "boardingServiceTaskKey",
    "boardingServiceRef",
    "boardingServiceUnitId",
    "boardingServiceUnitIndex",
    "boardingServiceUnitCount",
    "boardingServiceUnitLabel",
    "sourceKey",
    "sourceManualOverride",
    "confirmationStatus",
    "pendingReason",
  ].some((field) => String(existing[field] || "") !== String(draft[field] || ""));
}

function preferredBoardingServiceAutoTask(candidates = []) {
  return candidates.slice().sort((a, b) => {
    const manualDelta = Number(Boolean(b.sourceManualOverride)) - Number(Boolean(a.sourceManualOverride));
    if (manualDelta) return manualDelta;
    return String(b.updatedAt || b.submittedAt || "").localeCompare(String(a.updatedAt || a.submittedAt || ""));
  })[0] || null;
}

function boardingServiceSourceKeyStillNeeded(record = {}, sourceKey = "") {
  if (!sourceKey) return false;
  return arrayValue(record.stays).some((stay) => {
    if (!boardingServiceTaskStayIsSchedulable(record, stay)) return false;
    const stats = typeof boardingStayServiceStats === "function" ? boardingStayServiceStats(record, stay) : { tasks: [] };
    return arrayValue(stats.tasks).some((task) =>
      arrayValue(typeof boardingServiceTaskUnits === "function" ? boardingServiceTaskUnits(task) : []).some((unit) =>
        unit.status !== "completed" &&
        typeof boardingServiceTaskUnitSourceKey === "function" &&
        boardingServiceTaskUnitSourceKey(record, stay, task, unit.index || unit.unitIndex || 1) === sourceKey
      )
    );
  });
}

function queueBoardingServiceTaskChange(changesById, payload = {}) {
  if (!payload?.id) return;
  changesById.set(payload.id, payload);
}

async function syncBoardingStayMilestoneTasksForRecord(record = {}, options = {}) {
  const displayRecord = boardingDogRecordForDisplay(record.id || "") || record;
  if (!displayRecord?.id) return false;
  const desiredKeys = new Set();
  const changesById = new Map();
  const now = new Date().toISOString();
  const staff = staffIdentity();

  arrayValue(displayRecord.stays).forEach((stay) => {
    if (!boardingServiceTaskStayIsSchedulable(displayRecord, stay)) return;
    boardingStayMilestoneDefinitions(displayRecord, stay).forEach((milestone) => {
      const milestoneDate = dateOnly(milestone.dateTime);
      if (typeof scheduledCareTaskDateIsLoaded === "function" && !scheduledCareTaskDateIsLoaded(milestoneDate)) return;
      const sourceKey = boardingStayMilestoneSourceKey(displayRecord, stay, milestone.type);
      if (!sourceKey) return;
      desiredKeys.add(sourceKey);
      const candidates = boardingStayMilestoneTaskCandidates(displayRecord, stay, milestone, sourceKey);
      const keep = preferredBoardingStayMilestoneTask(candidates);
      candidates.filter((task) => task.id !== keep?.id && task.status !== "Completed").forEach((duplicate) => {
        queueBoardingServiceTaskChange(changesById, upsertRecord("scheduledCareTask", {
          ...duplicate,
          removed: true,
          removedAt: now,
          removedBy: staff.name || "System",
          removedReason: "duplicate boarding stay milestone auto task",
          updatedAt: now,
        }));
      });
      const draft = boardingStayMilestoneScheduledTaskPayload(displayRecord, stay, milestone, keep || {});
      if (!keep || boardingStayMilestoneTaskNeedsUpdate(keep, draft)) {
        queueBoardingServiceTaskChange(changesById, upsertRecord("scheduledCareTask", draft));
      }
    });
  });

  boardingStayMilestoneAutoTasksForRecord(displayRecord).forEach((task) => {
    if (task.status === "Completed") return;
    if (!task.sourceKey || desiredKeys.has(task.sourceKey)) return;
    if (!boardingStayMilestoneSourceKeyStillNeeded(displayRecord, task.sourceKey)) {
      queueBoardingServiceTaskChange(changesById, upsertRecord("scheduledCareTask", {
        ...task,
        removed: true,
        removedAt: now,
        removedBy: staff.name || "System",
        removedReason: "boarding stay milestone no longer scheduled",
        updatedAt: now,
      }));
    }
  });

  const changes = [...changesById.values()];
  if (!changes.length) return false;
  if (typeof sendPayloadBatch === "function") {
    await sendPayloadBatch(changes);
  } else {
    for (const payload of changes) await sendPayload(payload);
  }
  if (options.render && activePageId() === "taskSchedulerPage") renderTaskScheduler();
  return true;
}

async function syncBoardingServiceTasksForRecord(record = {}, options = {}) {
  const displayRecord = boardingDogRecordForDisplay(record.id || "") || record;
  if (!displayRecord?.id) return false;
  const desiredKeys = new Set();
  const desiredCanonicalKeys = new Set();
  const changesById = new Map();
  const now = new Date().toISOString();
  const staff = staffIdentity();

  arrayValue(displayRecord.stays).forEach((stay) => {
    if (!boardingServiceTaskStayIsSchedulable(displayRecord, stay)) return;
    const stats = typeof boardingStayServiceStats === "function" ? boardingStayServiceStats(displayRecord, stay) : { tasks: [] };
    arrayValue(stats.tasks).slice().sort(boardingServiceTaskSchedulerSort).forEach((serviceTask) => {
      arrayValue(typeof boardingServiceTaskUnits === "function" ? boardingServiceTaskUnits(serviceTask) : []).forEach((unit) => {
        if (unit.status === "completed") return;
        const unitIndex = unit.index || unit.unitIndex || 1;
        const canonicalKey = boardingServiceTaskSchedulerCanonicalKey(displayRecord, stay, serviceTask, unitIndex);
        if (canonicalKey && desiredCanonicalKeys.has(canonicalKey)) return;
        if (canonicalKey) desiredCanonicalKeys.add(canonicalKey);
        const sourceKey = typeof boardingServiceTaskUnitSourceKey === "function"
          ? boardingServiceTaskUnitSourceKey(displayRecord, stay, serviceTask, unitIndex)
          : "";
        if (!sourceKey) return;
        const plannedDate = boardingServiceTaskDateForUnit(displayRecord, stay, serviceTask, unitIndex);
        if (typeof scheduledCareTaskDateIsLoaded === "function" && !scheduledCareTaskDateIsLoaded(plannedDate)) return;
        desiredKeys.add(sourceKey);
        const candidates = uniqueScheduledCareTasks([
          ...activeBoardingServiceAutoTasks(sourceKey),
          ...activeBoardingServiceAutoTasksForCanonical(displayRecord, stay, canonicalKey),
        ]);
        const keep = preferredBoardingServiceAutoTask(candidates);
        candidates.filter((task) => task.id !== keep?.id).forEach((duplicate) => {
          queueBoardingServiceTaskChange(changesById, upsertRecord("scheduledCareTask", {
            ...duplicate,
            removed: true,
            removedAt: now,
            removedBy: staff.name || "System",
            removedReason: "duplicate boarding service auto task",
            updatedAt: now,
          }));
        });
        const draft = boardingServiceScheduledTaskPayload(displayRecord, stay, serviceTask, unit, keep || {});
        if (!keep || boardingServiceAutoTaskNeedsUpdate(keep, draft)) {
          queueBoardingServiceTaskChange(changesById, upsertRecord("scheduledCareTask", draft));
        }
      });
    });
  });

  boardingServiceAutoTasksForRecord(displayRecord).forEach((task) => {
    if (!task.sourceKey || desiredKeys.has(task.sourceKey)) return;
    const taskStay = boardingServiceStayForScheduledTask(displayRecord, task);
    const taskCanonicalKey = taskStay ? scheduledBoardingServiceTaskCanonicalKey(displayRecord, taskStay, task) : "";
    if (taskCanonicalKey && desiredCanonicalKeys.has(taskCanonicalKey)) {
      queueBoardingServiceTaskChange(changesById, upsertRecord("scheduledCareTask", {
        ...task,
        removed: true,
        removedAt: now,
        removedBy: staff.name || "System",
        removedReason: "duplicate boarding service auto task",
        updatedAt: now,
      }));
      return;
    }
    if (!boardingServiceSourceKeyStillNeeded(displayRecord, task.sourceKey)) {
      queueBoardingServiceTaskChange(changesById, upsertRecord("scheduledCareTask", {
        ...task,
        removed: true,
        removedAt: now,
        removedBy: staff.name || "System",
        removedReason: "boarding service no longer pending",
        updatedAt: now,
      }));
    }
  });

  const changes = [...changesById.values()];
  if (!changes.length) return false;
  if (typeof sendPayloadBatch === "function") {
    await sendPayloadBatch(changes);
  } else {
    for (const payload of changes) await sendPayload(payload);
  }
  if (options.render && activePageId() === "taskSchedulerPage") renderTaskScheduler();
  return true;
}

async function syncBoardingServiceTasks(options = {}) {
  if (!scheduledCareTaskBackgroundSyncAllowed()) return false;
  let changed = false;
  const records = consolidatedBoardingDogRecords(readRecords("boardingDog").filter((record) => !record.removed));
  for (const record of records) {
    changed = await syncBoardingStayMilestoneTasksForRecord(record, { render: false }) || changed;
    changed = await syncBoardingServiceTasksForRecord(record, { render: false }) || changed;
  }
  return changed;
}

function scheduleBoardingServiceTaskSync(renderAfterChange = true) {
  if (!scheduledCareTaskBackgroundSyncAllowed()) return;
  const nextSignature = boardingServiceTaskSyncSourceSignature();
  if (!boardingServiceTaskSyncQueued && nextSignature && nextSignature === boardingServiceTaskLastSyncSignature) return;
  if (boardingServiceTaskSyncQueued) return;
  boardingServiceTaskSyncQueued = true;
  window.setTimeout(async () => {
    boardingServiceTaskSyncQueued = false;
    try {
      const changed = await syncBoardingServiceTasks();
      boardingServiceTaskLastSyncSignature = boardingServiceTaskSyncSourceSignature();
      if (changed && renderAfterChange && activePageId() === "taskSchedulerPage") renderTaskScheduler();
    } catch (error) {
      console.warn("Boarding service task sync failed.", error);
    }
  }, 0);
}

function boardingServiceTaskSyncSourceSignature() {
  const records = consolidatedBoardingDogRecords(readRecords("boardingDog").filter((record) => !record.removed));
  const stays = records.flatMap((record) => arrayValue(record.stays).map((stay) => {
    const stats = typeof boardingStayServiceStats === "function" ? boardingStayServiceStats(record, stay) : { tasks: [] };
    const serviceState = arrayValue(stats.tasks).map((task) => {
      const units = typeof boardingServiceTaskUnits === "function" ? boardingServiceTaskUnits(task) : [];
      return [
        typeof boardingServiceTaskKey === "function" ? boardingServiceTaskKey(task) : task.id || task.serviceName || task.label || "",
        task.quantity || "",
        task.status || "",
        units.map((unit) => [unit.index || unit.unitIndex || "", unit.status || ""].join(":")).join(","),
      ].join("::");
    }).sort().join("||");
    return [
      record.id || "",
      boardingStayRequestCode(record, stay),
      stay.id || "",
      boardingStayDisplayStatus(record, stay),
      stay.dropoffTime || "",
      stay.pickupTime || "",
      stay.stayType || "",
      stay.kennelLocationId || "",
      stay.kennelLocationName || "",
      boardingStayRequestsKey(stay),
      serviceState,
    ].join("::");
  })).sort();
  const tasks = readRecords("scheduledCareTask")
    .filter((task) => isBoardingServiceAutoTask(task) || isBoardingStayMilestoneAutoTask(task))
    .map((task) => [
      task.id,
      task.sourceKey || "",
      task.dogId || task.sourceDogId || "",
      task.date || "",
      task.startTime || "",
      task.durationMinutes || "",
      task.status || "",
      task.removed ? "removed" : "active",
      task.sourceManualOverride ? "manual" : "auto",
      task.confirmationStatus || "",
    ].join("::"))
    .sort();
  return JSON.stringify({ stays, tasks });
}

function scheduledCareTaskHasManualAutoOverride(existing = {}, draft = {}) {
  if (!isOwnedDogNextBathTask(existing) && !isBoardingServiceAutoTask(existing) && !isBoardingStayMilestoneAutoTask(existing)) return false;
  return ["dogType", "dogId", "activityType", "date", "startTime", "durationMinutes", "assignedToName", "assignedToEmail", "notes", "status"].some((field) =>
    String(existing[field] || "") !== String(draft[field] || "")
  );
}

function scheduledCareTaskTypeMeta(type = "") {
  return TASK_SCHEDULER_TYPES.find((item) => item.key === type) || TASK_SCHEDULER_TYPES[TASK_SCHEDULER_TYPES.length - 1];
}

function taskSchedulerStoredTypeColors() {
  try {
    const parsed = JSON.parse(localStorage.getItem(TASK_SCHEDULER_COLOR_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
}

function taskSchedulerSafeColor(value = "") {
  const color = String(value || "").trim();
  return /^#[0-9a-f]{6}$/i.test(color) ? color : "";
}

function taskSchedulerColorForType(type = "") {
  const stored = taskSchedulerStoredTypeColors();
  return taskSchedulerSafeColor(stored[type]) || TASK_SCHEDULER_DEFAULT_COLORS[type] || TASK_SCHEDULER_DEFAULT_COLORS.Other;
}

function taskSchedulerTypeColorStyle(type = "") {
  return ' style="--task-color: ' + escapeHtml(taskSchedulerColorForType(type)) + ';"';
}

function saveTaskSchedulerTypeColor(type = "", color = "") {
  if (!TASK_SCHEDULER_TYPES.some((item) => item.key === type)) return;
  const safeColor = taskSchedulerSafeColor(color);
  if (!safeColor) return;
  const stored = taskSchedulerStoredTypeColors();
  stored[type] = safeColor;
  localStorage.setItem(TASK_SCHEDULER_COLOR_KEY, JSON.stringify(stored));
}

function applyTaskSchedulerTypeColor(type = "", color = "") {
  const safeColor = taskSchedulerSafeColor(color);
  if (!safeColor) return;
  $$("[data-task-color-key]").forEach((element) => {
    if (element.dataset.taskColorKey !== type) return;
    element.style.setProperty("--task-color", safeColor);
    if (element.matches('input[type="color"]')) element.value = safeColor;
  });
}

function taskSchedulerIsDesktop() {
  return window.innerWidth >= 901;
}

function setTaskSchedulerPanel(mode = "new", id = "", open = true) {
  taskSchedulerPanelMode = mode;
  taskSchedulerEditingTaskId = mode === "edit" ? id : "";
  if (mode === "detail") taskSchedulerSelectedTaskId = id || taskSchedulerSelectedTaskId;
  taskSchedulerPanelOpen = Boolean(open);
  if (open && typeof pushAppSurfaceHistory === "function") pushAppSurfaceHistory("task-scheduler-panel");
}

function closeTaskSchedulerPanel(options = {}) {
  if (!options.skipHistory && typeof closeAppSurfaceFromUi === "function") {
    closeAppSurfaceFromUi("task-scheduler-panel", () => closeTaskSchedulerPanel({ skipHistory: true }));
    return;
  }
  taskSchedulerPanelOpen = false;
  taskSchedulerEditingTaskId = "";
  taskSchedulerDraftTask = null;
  if (!taskSchedulerSelectedTaskId) taskSchedulerPanelMode = "new";
  renderTaskScheduler();
}

function taskSchedulerDateLabel(date = "") {
  if (!date) return "";
  return new Date(date + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function taskSchedulerLongDateLabel(date = "") {
  if (!date) return "";
  return new Date(date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

function taskSchedulerFormatClock(date) {
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

function taskSchedulerTimeRange(task = {}) {
  const start = task.startTime || "";
  const duration = Number(task.durationMinutes || 0);
  if (!start) return "";
  const source = new Date((task.date || todayDate()) + "T" + start);
  if (Number.isNaN(source.getTime())) return start;
  if (!duration) return taskSchedulerFormatClock(source);
  const end = new Date(source.getTime() + duration * 60000);
  return taskSchedulerFormatClock(source) + " - " + taskSchedulerFormatClock(end);
}

function taskSchedulerMinutesFromTime(time = "") {
  const match = String(time || "00:00").trim().match(/^(\\d{1,2}):(\\d{2})(?:\\s*([AP]M))?$/i);
  if (!match) return 0;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = String(match[3] || "").toUpperCase();
  if (period === "PM" && hour < 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  const minutes = hour * 60 + minute;
  return Number.isFinite(minutes) ? minutes : 0;
}

function taskSchedulerTimeFromMinutes(minutes = 0) {
  const safeMinutes = Math.max(0, Math.min(23 * 60 + 45, Number(minutes) || 0));
  return String(Math.floor(safeMinutes / 60)).padStart(2, "0") + ":" + String(safeMinutes % 60).padStart(2, "0");
}

function taskSchedulerTaskEndMinutes(task = {}) {
  return taskSchedulerMinutesFromTime(task.startTime || "09:00") + Math.max(TASK_SCHEDULER_SLOT_MINUTES, Number(task.durationMinutes || TASK_SCHEDULER_SLOT_MINUTES));
}

function taskSchedulerTaskSubject(task = {}) {
  if (task.dogType === "task") return task.assignedToName ? "Assigned to " + task.assignedToName : "General task";
  return task.dogName || "Dog";
}

function taskSchedulerDogAvatarHtml(task = {}, className = "task-scheduler-avatar") {
  if (task.dogType === "task") {
    return '<span class="' + escapeHtml(className) + '">T</span>';
  }
  const dog = taskSchedulerDogForTask(task) || {};
  const name = task.dogName || dog.dogName || dog.callName || dog.showName || "Dog";
  const photo = typeof profilePhotoDirectSource === "function" ? profilePhotoDirectSource(dog) : (dog.profilePhotoData || dog.profilePhotoUrl || "");
  const hasPhotoSource = typeof profilePhotoHasSource === "function" ? profilePhotoHasSource(dog) : Boolean(photo);
  const photoRecord = { ...dog, id: dog.id || task.dogId || "", type: dog.type || task.dogType || "ownedDog" };
  const attrs = hasPhotoSource && typeof profilePhotoAccessAttrs === "function" ? profilePhotoAccessAttrs(photoRecord, task.dogType || "ownedDog") : "";
  const initials = escapeHtml(avatarText(name));
  if (hasPhotoSource) {
    return '<span class="' + escapeHtml(className) + '"' + attrs + '><img' + (photo ? ' src="' + escapeHtml(photo) + '"' : "") + ' alt="' + escapeHtml(name) + '"' + (photo ? "" : " hidden") + ' /><span data-profile-photo-initials' + (photo ? " hidden" : "") + '>' + initials + "</span></span>";
  }
  return '<span class="' + escapeHtml(className) + '">' + initials + "</span>";
}

function taskSchedulerDetailAvatarHtml(task = {}) {
  if (task.dogType === "task") {
    return '<span class="task-scheduler-avatar is-large">T</span>';
  }
  const dog = taskSchedulerDogForTask(task) || {};
  const name = task.dogName || dog.dogName || dog.callName || dog.showName || "Dog";
  const hasPhotoSource = typeof profilePhotoHasSource === "function" && profilePhotoHasSource(dog);
  const label = hasPhotoSource ? "View " + name + " profile photo" : name + " profile photo not available";
  return '<button type="button" class="task-scheduler-avatar-button" data-action="view-task-scheduler-dog-photo" data-id="' + escapeHtml(task.id || "") + '" aria-label="' + escapeHtml(label) + '"' + (hasPhotoSource ? "" : " disabled") + ">" +
    taskSchedulerDogAvatarHtml(task, "task-scheduler-avatar is-large") +
  "</button>";
}

function taskSchedulerDogProfileActionHtml(task = {}) {
  if (task.dogType !== "boardingDog") return "";
  const dog = taskSchedulerDogForTask(task);
  if (!dog?.id && !task.dogId) return "";
  return '<button type="button" class="secondary-button task-scheduler-profile-action" data-action="view-task-scheduler-dog-profile" data-id="' + escapeHtml(task.id || "") + '">View Dog Profile</button>';
}

function taskSchedulerPanelHeaderHtml(title = "New Task", subtitle = "Schedule a task and link it to a dog's care log.") {
  return '<div class="task-scheduler-panel-header">' +
    '<div><h3>' + escapeHtml(title) + '</h3><p>' + escapeHtml(subtitle) + '</p></div>' +
    '<button type="button" class="secondary-button task-scheduler-panel-close" data-action="close-task-scheduler-panel" aria-label="Close task panel">×</button>' +
  '</div>';
}

function taskSchedulerWeekStart(date = taskSchedulerAnchorDate) {
  const d = new Date((date || todayDate()) + "T12:00:00");
  d.setDate(d.getDate() - d.getDay());
  return localDateKey(d);
}

function taskSchedulerWeekDates(date = taskSchedulerAnchorDate) {
  const start = dateOnly(date) || todayDate();
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

function taskSchedulerMonthDates(date = taskSchedulerAnchorDate) {
  const source = new Date((date || todayDate()) + "T12:00:00");
  const first = new Date(source.getFullYear(), source.getMonth(), 1);
  const start = new Date(first);
  start.setDate(first.getDate() - first.getDay());
  return Array.from({ length: 42 }, (_, index) => {
    const d = new Date(start);
    d.setDate(start.getDate() + index);
    return localDateKey(d);
  });
}

function taskSchedulerVisibleDates() {
  if (taskSchedulerView === "month") return taskSchedulerMonthDates(taskSchedulerAnchorDate);
  if (taskSchedulerView === "day") return [taskSchedulerAnchorDate || todayDate()];
  return taskSchedulerWeekDates(taskSchedulerAnchorDate);
}

function taskSchedulerRangeLabel() {
  const dates = taskSchedulerVisibleDates();
  const first = new Date(dates[0] + "T12:00:00");
  const last = new Date(dates[dates.length - 1] + "T12:00:00");
  if (taskSchedulerView === "month") {
    return new Date(taskSchedulerAnchorDate + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }
  if (taskSchedulerView === "day") {
    return first.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  }
  return first.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " - " + last.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function taskSchedulerOwnedDogOptions(selectedId = "") {
  return activeOwnedDogRecords()
    .sort((a, b) => ownedDogDisplayName(a).localeCompare(ownedDogDisplayName(b)))
    .map((dog) => '<option value="' + escapeHtml(dog.id) + '"' + (dog.id === selectedId ? " selected" : "") + ">" + escapeHtml(ownedDogDisplayName(dog)) + "</option>")
    .join("");
}

function taskSchedulerBoardingDogOptions(selectedId = "") {
  return consolidatedBoardingDogRecords()
    .filter((dog) => !dog.removed)
    .sort((a, b) => String(a.dogName || "").localeCompare(String(b.dogName || "")))
    .map((dog) => '<option value="' + escapeHtml(dog.id) + '"' + (dog.id === selectedId ? " selected" : "") + ">" + escapeHtml(dog.dogName || "Boarding Dog") + "</option>")
    .join("");
}

function taskSchedulerDogForTask(task = {}) {
  if (task.dogType === "task") return null;
  if (task.dogType === "boardingDog") {
    return boardingDogRecordForDisplay(task.dogId) || consolidatedBoardingDogRecords().find((dog) => dog.id === task.dogId || arrayValue(dog.sourceRecordIds).includes(task.dogId)) || null;
  }
  const taskName = String(task.dogName || "").trim().toLowerCase();
  return readRecords("ownedDog").find((dog) => dog.id === task.dogId && !dog.removed)
    || readRecords("ownedDog").find((dog) => !dog.removed && taskName && [ownedDogDisplayName(dog), dog.callName, dog.showName, dog.dogName].some((name) => String(name || "").trim().toLowerCase() === taskName))
    || null;
}

function boardingServiceOptionsForScheduler(dogId = "", selectedTaskRef = "") {
  const dog = boardingDogRecordForDisplay(dogId) || consolidatedBoardingDogRecords().find((item) => item.id === dogId || arrayValue(item.sourceRecordIds).includes(dogId));
  if (!dog?.id) return '<option value="">Select boarding dog first</option>';
  const options = [];
  arrayValue(dog.stays).forEach((stay) => {
    const stats = typeof boardingStayServiceStats === "function" ? boardingStayServiceStats(dog, stay) : { tasks: [] };
    arrayValue(stats.tasks).forEach((task) => {
      if (task.status === "completed") return;
      const taskKey = typeof boardingServiceTaskKey === "function" ? boardingServiceTaskKey(task) : "";
      const requestCode = typeof boardingStayRequestCode === "function" ? boardingStayRequestCode(dog, stay) : "";
      const value = [stay.id || "", requestCode || "", task.id || "", taskKey || ""].join("::");
      const label = (task.label || task.serviceName || "Service") + " - " + (requestCode || stay.id || "Stay");
      options.push('<option value="' + escapeHtml(value) + '"' + (value === selectedTaskRef ? " selected" : "") + ">" + escapeHtml(label) + "</option>");
    });
  });
  return '<option value="">No linked boarding service</option>' + options.join("");
}

function taskSchedulerAssignableUsers() {
  const users = typeof settingsUsers === "function" ? settingsUsers() : readRecords("settingsUser").filter((user) => !user.removed);
  const role = typeof currentRole === "function" ? currentRole() : "";
  const current = typeof currentUser !== "undefined" && currentUser && isStaffRole(role)
    ? { name: currentUser.name || currentUser.email || (typeof roleLabel === "function" ? roleLabel(role) : "Staff"), email: currentUser.email || "", role }
    : null;
  const seen = new Set();
  return [...users, current].filter(Boolean)
    .filter((user) => !user.removed && ["admin", "helper", "staff"].includes(user.role))
    .filter((user) => {
      const key = String(user.email || user.name || "").toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => String(a.name || a.email || "").localeCompare(String(b.name || b.email || "")));
}

function taskSchedulerAssigneeValue(user = {}) {
  return user.name || user.email || "";
}

function taskSchedulerAssignedToOptions(selectedValue = "") {
  const selected = String(selectedValue || "");
  const seen = new Set([""]);
  let html = '<option value=""' + (!selected ? " selected" : "") + ">Nobody</option>";
  taskSchedulerAssignableUsers().forEach((user) => {
    const value = taskSchedulerAssigneeValue(user);
    if (!value || seen.has(value)) return;
    seen.add(value);
    const label = [value, typeof roleLabel === "function" ? roleLabel(user.role) : user.role].filter(Boolean).join(" - ");
    html += '<option value="' + escapeHtml(value) + '"' + (value === selected ? " selected" : "") + ">" + escapeHtml(label) + "</option>";
  });
  if (selected && !seen.has(selected)) html += '<option value="' + escapeHtml(selected) + '" selected>' + escapeHtml(selected) + "</option>";
  return html;
}

function taskSchedulerAssigneeForName(name = "") {
  const selected = String(name || "");
  return taskSchedulerAssignableUsers().find((user) => taskSchedulerAssigneeValue(user) === selected) || null;
}

function scheduledCareTaskFormHtml(task = {}) {
  const dogType = task.dogType || "task";
  const typeOptions = TASK_SCHEDULER_TYPES.map((item) =>
    '<option value="' + escapeHtml(item.key) + '"' + (item.key === task.activityType ? " selected" : "") + ">" + escapeHtml(item.label) + "</option>"
  ).join("");

  return '<form id="scheduledCareTaskForm" class="tracker-form task-scheduler-panel-form" data-id="' + escapeHtml(task.id || "") + '">' +
    '<h4>Task For</h4>' +
    '<div class="segmented-control task-dog-type-toggle" role="group" aria-label="Scheduled task dog type">' +
      '<label><input type="radio" name="dogType" value="task" ' + (dogType === "task" ? "checked" : "") + " /> Task</label>" +
      '<label><input type="radio" name="dogType" value="ownedDog" ' + (dogType === "ownedDog" ? "checked" : "") + " /> Our Dog</label>" +
      '<label><input type="radio" name="dogType" value="boardingDog" ' + (dogType === "boardingDog" ? "checked" : "") + " /> Boarding Dog</label>" +
    "</div>" +
    '<p class="task-scheduler-panel-note">Select a boarding dog to load booked services.</p>' +
    '<label class="task-scheduler-form-row" data-task-owned-dog-row><span>Our Dog</span><select name="ownedDogId" data-task-owned-dog-select>' + taskSchedulerOwnedDogOptions(dogType === "ownedDog" ? task.dogId : "") + "</select></label>" +
    '<label class="task-scheduler-form-row" data-task-boarding-dog-row><span>Boarding Dog</span><select name="boardingDogId" data-task-boarding-dog-select>' + taskSchedulerBoardingDogOptions(dogType === "boardingDog" ? task.dogId : "") + "</select></label>" +
    '<label class="task-scheduler-form-row" data-task-boarding-service-row><span>Service from Boarding</span><select name="boardingServiceRef" data-task-boarding-service-select>' + boardingServiceOptionsForScheduler(dogType === "boardingDog" ? task.dogId : "", task.boardingServiceRef || "") + "</select></label>" +
    '<label class="task-scheduler-form-row"><span>Activity</span><select name="activityType" required>' + typeOptions + "</select></label>" +
    '<label class="task-scheduler-form-row"><span>Date</span><input type="date" name="date" value="' + escapeHtml(task.date || taskSchedulerAnchorDate || todayDate()) + '" required /></label>' +
    '<label class="task-scheduler-form-row"><span>Time</span><input type="time" name="startTime" value="' + escapeHtml(task.startTime || "09:00") + '" required /></label>' +
    '<label class="task-scheduler-form-row"><span>Duration</span><input type="number" name="durationMinutes" min="5" step="5" value="' + escapeHtml(task.durationMinutes || 45) + '" /></label>' +
    '<label class="task-scheduler-form-row"><span>Assigned to</span><select name="assignedToName">' + taskSchedulerAssignedToOptions(task.assignedToName || "") + "</select></label>" +
    '<label class="task-scheduler-form-row task-scheduler-notes-row"><span>Notes</span><textarea name="notes" rows="3" placeholder="Use hypoallergenic shampoo">' + escapeHtml(task.notes || "") + "</textarea></label>" +
    '<div class="task-scheduler-form-actions">' +
      '<button type="submit">Save Task</button>' +
      (task.id ? '<button type="button" class="secondary-button danger-button" data-action="remove-scheduled-care-task" data-id="' + escapeHtml(task.id) + '">Delete</button>' : "") +
      '<button type="button" class="secondary-button" data-action="close-task-scheduler-panel">Cancel</button>' +
    "</div>" +
  "</form>";
}

function openScheduledCareTaskPopup(id = "") {
  const task = scheduledCareTasks().find((item) => item.id === id) || {};
  taskSchedulerDraftTask = null;
  setTaskSchedulerPanel(id ? "edit" : "new", id, true);
  if (task.id) taskSchedulerSelectedTaskId = task.id;
  renderTaskScheduler();
}

function syncScheduledCareTaskFormVisibility() {
  const formEl = $("#scheduledCareTaskForm");
  if (!formEl) return;
  const dogType = formEl.elements.dogType?.value || "task";
  const ownedSelect = formEl.querySelector("[data-task-owned-dog-select]");
  const boardingSelect = formEl.querySelector("[data-task-boarding-dog-select]");
  const ownedLabel = ownedSelect?.closest("label");
  const boardingLabel = boardingSelect?.closest("label");
  const serviceRow = formEl.querySelector("[data-task-boarding-service-row]");
  const serviceSelect = formEl.querySelector("[data-task-boarding-service-select]");
  const panelNote = formEl.querySelector(".task-scheduler-panel-note");
  if (ownedLabel) ownedLabel.hidden = dogType !== "ownedDog";
  if (boardingLabel) boardingLabel.hidden = dogType !== "boardingDog";
  if (serviceRow) serviceRow.hidden = dogType !== "boardingDog";
  if (panelNote) panelNote.hidden = dogType !== "boardingDog";
  if (dogType === "boardingDog" && serviceSelect && boardingSelect && serviceSelect.dataset.loadedDogId !== boardingSelect.value) {
    serviceSelect.innerHTML = boardingServiceOptionsForScheduler(boardingSelect.value, serviceSelect.value || "");
    serviceSelect.dataset.loadedDogId = boardingSelect.value;
  }
}

function scheduledCareTaskPayloadFromForm(formEl, existing = {}) {
  const data = formPayload(formEl);
  const dogType = data.dogType || "task";
  const dogId = dogType === "boardingDog" ? data.boardingDogId : dogType === "ownedDog" ? data.ownedDogId : "";
  const dog = dogType === "boardingDog"
    ? boardingDogRecordForDisplay(dogId) || consolidatedBoardingDogRecords().find((item) => item.id === dogId || arrayValue(item.sourceRecordIds).includes(dogId))
    : dogType === "ownedDog"
      ? activeOwnedDogRecords().find((item) => item.id === dogId)
      : null;

  if (dogType !== "task" && !dog?.id) throw new Error("Choose a dog for this task.");

  const now = new Date().toISOString();
  const [boardingStayId = "", boardingRequestCode = "", boardingServiceTaskId = "", boardingServiceTaskKey = ""] = String(data.boardingServiceRef || "").split("::");
  const assignee = taskSchedulerAssigneeForName(data.assignedToName);

  return {
    type: "scheduledCareTask",
    id: formEl.dataset.id || uid("scheduledCareTask"),
    submittedAt: existing.submittedAt || now,
    createdAt: existing.createdAt || now,
    updatedAt: now,
    title: data.activityType || (dogType === "task" ? "Task" : "Care Task"),
    dogType,
    dogId,
    dogName: dogType === "task" ? "" : dogType === "boardingDog" ? dog.dogName : ownedDogDisplayName(dog),
    activityType: data.activityType,
    date: dateOnly(data.date),
    startTime: data.startTime,
    durationMinutes: Number(data.durationMinutes || 45),
    assignedToName: data.assignedToName || "",
    assignedToEmail: assignee?.email || (data.assignedToName ? existing.assignedToEmail || "" : ""),
    notes: data.notes || "",
    status: existing.status || "Scheduled",
    boardingStayId: dogType === "boardingDog" ? boardingStayId : "",
    boardingRequestCode: dogType === "boardingDog" ? boardingRequestCode : "",
    boardingServiceTaskId: dogType === "boardingDog" ? boardingServiceTaskId : "",
    boardingServiceTaskKey: dogType === "boardingDog" ? boardingServiceTaskKey : "",
    boardingServiceRef: dogType === "boardingDog" ? data.boardingServiceRef || "" : "",
    completedAt: existing.completedAt || "",
    completedBy: existing.completedBy || "",
    completedByEmail: existing.completedByEmail || "",
    careLogId: existing.careLogId || "",
    removed: false,
  };
}

async function saveScheduledCareTaskFromForm(formEl) {
  if (!validateForm(formEl)) return null;
  try {
    const existing = formEl.dataset.id ? readRecords("scheduledCareTask").find((item) => item.id === formEl.dataset.id) || {} : {};
    const draft = scheduledCareTaskPayloadFromForm(formEl, existing);
    const record = upsertRecord("scheduledCareTask", {
      ...existing,
      ...draft,
      sourceManualOverride: existing.sourceManualOverride || scheduledCareTaskHasManualAutoOverride(existing, draft),
    });
    await sendPayload(record);
    taskSchedulerSelectedTaskId = record.id;
    taskSchedulerDraftTask = null;
    setTaskSchedulerPanel("detail", record.id, true);
    renderTaskScheduler();
    showToast("Task saved.");
    return record;
  } catch (error) {
    showToast(error.message || "Task could not be saved.");
    return null;
  }
}

function taskSchedulerStyleAttr(styles = {}) {
  const css = Object.entries(styles)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => key + ": " + String(value))
    .join("; ");
  return css ? ' style="' + escapeHtml(css) + '"' : "";
}

function scheduledCareTaskPendingConfirmation(task = {}) {
  return task.confirmationStatus === "pendingCheckIn";
}

function scheduledCareTaskCardHtml(task = {}, layout = null) {
  const meta = scheduledCareTaskTypeMeta(task.activityType);
  const completed = task.status === "Completed";
  const statusClass = task.status === "Completed" ? " is-completed" : "";
  const pendingClass = scheduledCareTaskPendingConfirmation(task) ? " is-pending-confirmation" : "";
  const positionedClass = layout ? " is-positioned" : "";
  const style = {
    "--task-color": taskSchedulerColorForType(meta.key),
    ...(layout ? {
      "grid-column": layout.column,
      "grid-row": layout.row + " / span " + layout.span,
      "--task-lane-count": layout.laneCount,
      "--task-lane-index": layout.laneIndex,
    } : {}),
  };
  return '<button type="button" draggable="true" class="task-scheduler-card ' + escapeHtml(meta.className) + statusClass + pendingClass + positionedClass + '" data-action="open-scheduled-care-task" data-id="' + escapeHtml(task.id) + '" data-task-color-key="' + escapeHtml(meta.key) + '"' + taskSchedulerStyleAttr(style) + '>' +
    (completed ? '<span class="task-scheduler-complete-badge" aria-hidden="true">✓</span>' : "") +
    taskSchedulerDogAvatarHtml(task) +
    '<span class="task-scheduler-card-copy"><strong>' + escapeHtml(task.title || task.activityType || "Task") + "</strong>" +
    '<span>' + escapeHtml([taskSchedulerTaskSubject(task), taskSchedulerTimeRange(task)].filter(Boolean).join(" | ")) + "</span>" +
    (scheduledCareTaskPendingConfirmation(task) ? '<span class="task-scheduler-pending-label">Pending check-in</span>' : "") + "</span>" +
  "</button>";
}

function scheduledCareTaskMonthChipHtml(task = {}) {
  const meta = scheduledCareTaskTypeMeta(task.activityType || task.title);
  const statusClass = task.status === "Completed" ? " is-completed" : "";
  const pendingClass = scheduledCareTaskPendingConfirmation(task) ? " is-pending-confirmation" : "";
  const label = [
    task.title || task.activityType || "Task",
    [taskSchedulerTaskSubject(task), taskSchedulerTimeRange(task)].filter(Boolean).join(" | "),
  ].filter(Boolean).join(" ");
  const displayLabel = task.status === "Completed" ? "✓ " + label : label;
  return '<button type="button" draggable="true" class="task-scheduler-month-task ' + escapeHtml(meta.className) + statusClass + pendingClass + '" data-action="open-scheduled-care-task" data-id="' + escapeHtml(task.id) + '" data-task-color-key="' + escapeHtml(meta.key) + '" title="' + escapeHtml(label) + '" aria-label="' + escapeHtml(label) + '"' + taskSchedulerStyleAttr({ "--task-color": taskSchedulerColorForType(meta.key) }) + ">" +
    escapeHtml(displayLabel) +
  "</button>";
}

function tasksForSchedulerDate(date = "") {
  return scheduledCareTasks().filter((task) => task.date === date && task.status !== "Cancelled");
}

function taskSchedulerDateHasMissedTasks(date = "") {
  return Boolean(date && date < todayDate() && tasksForSchedulerDate(date).some((task) => task.status !== "Completed" && task.status !== "Cancelled"));
}

function taskSchedulerHourFromTime(time = "") {
  const hour = Number(String(time || "00:00").slice(0, 2));
  return Number.isFinite(hour) ? hour : 9;
}

function taskSchedulerTimeGridRange(dates = []) {
  const tasks = dates.flatMap((date) => tasksForSchedulerDate(date));
  const minStart = tasks.reduce((value, task) => Math.min(value, taskSchedulerMinutesFromTime(task.startTime || "09:00")), TASK_SCHEDULER_DEFAULT_START_HOUR * 60);
  const maxEnd = tasks.reduce((value, task) => Math.max(value, taskSchedulerTaskEndMinutes(task)), TASK_SCHEDULER_DEFAULT_END_HOUR * 60);
  const startHour = Math.max(0, Math.floor(minStart / 60));
  const endHour = Math.min(24, Math.max(startHour + 1, Math.ceil(maxEnd / 60)));
  return {
    startMinutes: startHour * 60,
    endMinutes: endHour * 60,
    slotCount: Math.max(4, Math.ceil((endHour * 60 - startHour * 60) / TASK_SCHEDULER_SLOT_MINUTES)),
    hours: Array.from({ length: endHour - startHour }, (_, index) => startHour + index),
  };
}

function taskSchedulerTaskRow(task = {}, range = taskSchedulerTimeGridRange([task.date || taskSchedulerAnchorDate])) {
  const start = taskSchedulerMinutesFromTime(task.startTime || "09:00");
  return Math.max(2, 2 + Math.floor((start - range.startMinutes) / TASK_SCHEDULER_SLOT_MINUTES));
}

function taskSchedulerTaskSpan(task = {}) {
  return Math.max(1, Math.ceil(Math.max(TASK_SCHEDULER_SLOT_MINUTES, Number(task.durationMinutes || TASK_SCHEDULER_SLOT_MINUTES)) / TASK_SCHEDULER_SLOT_MINUTES));
}

function taskSchedulerOverlaps(left = {}, right = {}) {
  const leftStart = taskSchedulerMinutesFromTime(left.startTime || "09:00");
  const leftEnd = taskSchedulerTaskEndMinutes(left);
  const rightStart = taskSchedulerMinutesFromTime(right.startTime || "09:00");
  const rightEnd = taskSchedulerTaskEndMinutes(right);
  return leftStart < rightEnd && rightStart < leftEnd;
}

function taskSchedulerLayoutDateTasks(date = "", range = taskSchedulerTimeGridRange([date])) {
  const groups = [];
  let activeGroup = null;
  tasksForSchedulerDate(date)
    .slice()
    .sort((a, b) => taskSchedulerMinutesFromTime(a.startTime || "09:00") - taskSchedulerMinutesFromTime(b.startTime || "09:00") || taskSchedulerTaskEndMinutes(b) - taskSchedulerTaskEndMinutes(a))
    .forEach((task) => {
      const start = taskSchedulerMinutesFromTime(task.startTime || "09:00");
      const end = taskSchedulerTaskEndMinutes(task);
      if (!activeGroup || start >= activeGroup.end) {
        activeGroup = { end, tasks: [] };
        groups.push(activeGroup);
      }
      activeGroup.tasks.push(task);
      activeGroup.end = Math.max(activeGroup.end, end);
    });

  return groups.flatMap((group) => {
    const laneEnds = [];
    const laidOut = group.tasks.map((task) => {
      const start = taskSchedulerMinutesFromTime(task.startTime || "09:00");
      const end = taskSchedulerTaskEndMinutes(task);
      let lane = laneEnds.findIndex((laneEnd) => laneEnd <= start);
      if (lane < 0) lane = laneEnds.length;
      laneEnds[lane] = end;
      return {
        task,
        laneIndex: lane,
        row: taskSchedulerTaskRow(task, range),
        span: taskSchedulerTaskSpan(task),
      };
    });
    const laneCount = Math.max(1, laneEnds.length, ...laidOut.map((layout) => layout.laneIndex + 1));
    return laidOut.map((layout) => ({ ...layout, laneCount }));
  });
}

function taskSchedulerMaxOverlap(dates = []) {
  return Math.max(1, ...dates.map((date) => {
    const tasks = tasksForSchedulerDate(date);
    return tasks.reduce((max, task) => Math.max(max, tasks.filter((other) => taskSchedulerOverlaps(task, other)).length), 1);
  }));
}

function taskSchedulerDayMinWidth(dates = []) {
  if (taskSchedulerView === "week") {
    const mobileWeek = typeof window !== "undefined" && window.matchMedia?.("(max-width: 900px)").matches;
    return mobileWeek ? 220 : 130;
  }
  return Math.min(640, Math.max(420, taskSchedulerMaxOverlap(dates) * 190));
}

function taskSchedulerTimelineGridHtml(dates = [], className = "task-scheduler-week-grid") {
  const range = taskSchedulerTimeGridRange(dates);
  const dayMinWidth = taskSchedulerDayMinWidth(dates);
  const dayCount = Math.max(1, dates.length);
  const slots = [];
  for (let index = 0; index < range.slotCount; index += 1) {
    const time = taskSchedulerTimeFromMinutes(range.startMinutes + index * TASK_SCHEDULER_SLOT_MINUTES);
    dates.forEach((date, dateIndex) => {
      slots.push('<div class="task-scheduler-slot ' + (date === todayDate() ? "is-today" : "") + '" data-task-drop-date="' + escapeHtml(date) + '" data-task-drop-time="' + escapeHtml(time) + '" style="grid-column: ' + (dateIndex + 2) + '; grid-row: ' + (index + 2) + ';"></div>');
    });
  }
  const taskCards = dates.flatMap((date, dateIndex) =>
    taskSchedulerLayoutDateTasks(date, range).map((layout) => scheduledCareTaskCardHtml(layout.task, { ...layout, column: dateIndex + 2 }))
  ).join("");
  return '<div class="' + escapeHtml(className) + ' task-scheduler-time-grid" style="--task-day-count: ' + dayCount + '; --task-slot-count: ' + range.slotCount + '; --task-day-min-width: ' + dayMinWidth + 'px; --task-grid-min-width: ' + (70 + dayCount * dayMinWidth) + 'px; --task-mobile-grid-min-width: ' + (52 + dayCount * dayMinWidth) + 'px;">' +
    '<div class="task-scheduler-week-header task-scheduler-time-label">Time</div>' +
    dates.map((date) => '<div class="task-scheduler-week-header ' + (date === todayDate() ? "is-today" : "") + '">' + '<strong>' + escapeHtml(new Date(date + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" })) + '</strong><span>' + escapeHtml(new Date(date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })) + "</span></div>").join("") +
    range.hours.map((hour, index) => '<div class="task-scheduler-time-label" style="grid-column: 1; grid-row: ' + (index * 4 + 2) + ' / span 4;">' + escapeHtml(hourLabel(hour)) + "</div>").join("") +
    slots.join("") +
    taskCards +
  "</div>";
}

function taskSchedulerMobileWeekStripHtml(dates = taskSchedulerWeekDates(taskSchedulerAnchorDate), dayMinWidth = taskSchedulerDayMinWidth(dates)) {
  return '<div class="task-scheduler-mobile-week-strip" style="--task-day-min-width: ' + dayMinWidth + 'px; --task-mobile-grid-min-width: ' + (52 + dates.length * dayMinWidth) + 'px;">' + dates.map((date) => {
    const source = new Date(date + "T12:00:00");
    const active = date === taskSchedulerAnchorDate || date === todayDate();
    return '<button type="button" data-action="task-scheduler-jump-date" data-date="' + escapeHtml(date) + '" class="' + (active ? "is-active" : "") + '">' +
      '<span>' + escapeHtml(source.toLocaleDateString("en-US", { weekday: "short" })) + '</span>' +
      '<strong>' + escapeHtml(String(source.getDate())) + '</strong>' +
    '</button>';
  }).join("") + '</div>';
}

function taskSchedulerWeekHtml() {
  const dates = taskSchedulerWeekDates(taskSchedulerAnchorDate);
  const dayMinWidth = taskSchedulerDayMinWidth(dates);
  return taskSchedulerMobileWeekStripHtml(dates, dayMinWidth) + taskSchedulerTimelineGridHtml(dates, "task-scheduler-week-grid");
}

function taskSchedulerDayBoardHeaderHtml(date = taskSchedulerAnchorDate || todayDate()) {
  const source = new Date((dateOnly(date) || todayDate()) + "T12:00:00");
  return '<div class="task-scheduler-day-board-header">' +
    '<span>Day schedule</span>' +
    '<strong>' + escapeHtml(source.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })) + '</strong>' +
  '</div>';
}

function taskSchedulerDayHtml() {
  const date = taskSchedulerAnchorDate || todayDate();
  return taskSchedulerDayBoardHeaderHtml(date) + taskSchedulerTimelineGridHtml([date], "task-scheduler-week-grid task-scheduler-day-grid");
}

function hourLabel(hour) {
  if (hour === 0) return "12 AM";
  if (hour < 12) return hour + " AM";
  if (hour === 12) return "12 PM";
  return (hour - 12) + " PM";
}

function taskSchedulerMonthWeekdayHeadersHtml() {
  const weekdays = [
    ["Sunday", "Sun"],
    ["Monday", "Mon"],
    ["Tuesday", "Tue"],
    ["Wednesday", "Wed"],
    ["Thursday", "Thu"],
    ["Friday", "Fri"],
    ["Saturday", "Sat"],
  ];
  return weekdays.map(([full, short]) =>
    '<div class="task-scheduler-month-weekday"><span class="weekday-full">' + escapeHtml(full) + '</span><span class="weekday-short">' + escapeHtml(short) + "</span></div>"
  ).join("");
}

function taskSchedulerMonthHtml() {
  const dates = taskSchedulerMonthDates(taskSchedulerAnchorDate);
  const anchorMonth = new Date(taskSchedulerAnchorDate + "T12:00:00").getMonth();
  return '<div class="task-scheduler-month-grid">' +
    taskSchedulerMonthWeekdayHeadersHtml() +
    dates.map((date) => {
      const dateObj = new Date(date + "T12:00:00");
      const tasks = tasksForSchedulerDate(date);
      const outsideClass = dateObj.getMonth() === anchorMonth ? "" : " is-outside-month";
      const todayClass = date === todayDate() ? " is-today" : "";
      const missedClass = taskSchedulerDateHasMissedTasks(date) ? " has-missed-tasks" : "";
      return '<div class="task-scheduler-month-day' + outsideClass + todayClass + missedClass + '" data-task-drop-date="' + escapeHtml(date) + '" data-task-drop-time="09:00">' +
        '<strong>' + escapeHtml(String(dateObj.getDate())) + "</strong>" +
        tasks.slice(0, 4).map(scheduledCareTaskMonthChipHtml).join("") +
        (tasks.length > 2 ? '<span class="task-scheduler-month-more is-mobile" aria-label="' + escapeHtml(String(tasks.length - 2)) + ' more scheduled tasks">...</span>' : "") +
        (tasks.length > 4 ? '<span class="task-scheduler-month-more is-desktop" aria-label="' + escapeHtml(String(tasks.length - 4)) + ' more scheduled tasks">...</span>' : "") +
      "</div>";
    }).join("") +
  "</div>";
}

function renderTaskSchedulerMiniCalendar() {
  const el = $("#taskSchedulerMiniCalendar");
  if (!el) return;
  const dates = taskSchedulerMonthDates(taskSchedulerAnchorDate);
  el.innerHTML = '<div class="task-scheduler-mini-header"><button type="button" class="secondary-button" data-action="task-scheduler-mini-prev" aria-label="Previous month">‹</button><strong>' + escapeHtml(new Date(taskSchedulerAnchorDate + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" })) + '</strong><button type="button" class="secondary-button" data-action="task-scheduler-mini-next" aria-label="Next month">›</button></div>' +
    '<div class="task-scheduler-mini-weekdays"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>' +
    '<div class="task-scheduler-mini-grid">' +
    dates.map((date) => {
      const count = tasksForSchedulerDate(date).length;
      return '<button type="button" data-action="task-scheduler-jump-date" data-date="' + escapeHtml(date) + '" class="' + (date === todayDate() ? "is-today" : "") + (date === taskSchedulerAnchorDate ? " is-selected" : "") + '">' +
        escapeHtml(String(new Date(date + "T12:00:00").getDate())) +
        (count ? '<small>' + count + "</small>" : "") +
      "</button>";
    }).join("") +
    "</div>";
}

function renderTaskSchedulerLegend() {
  const el = $("#taskSchedulerLegend");
  if (!el) return;
  el.innerHTML = '<h3>Task Types</h3>' + TASK_SCHEDULER_TYPES.map((type) =>
    '<label class="task-scheduler-legend-item ' + escapeHtml(type.className) + '" data-task-color-key="' + escapeHtml(type.key) + '"' + taskSchedulerTypeColorStyle(type.key) + '>' +
      '<input type="color" data-task-color-key="' + escapeHtml(type.key) + '" value="' + escapeHtml(taskSchedulerColorForType(type.key)) + '" aria-label="Edit ' + escapeHtml(type.label) + ' color" />' +
      '<i></i><span>' + escapeHtml(type.label) + "</span>" +
    "</label>"
  ).join("");
}

function taskSchedulerDetailPanelHtml(task = {}) {
  const completed = task.status === "Completed";
  const generalTask = task.dogType === "task";
  const pendingConfirmation = scheduledCareTaskPendingConfirmation(task);
  const assignmentLabel = completed ? "Completed by" : "Assigned to";
  const assignmentValue = completed ? task.completedBy || task.assignedToName || "Staff/Admin" : task.assignedToName || "Unassigned";
  const completeButtonHtml = completed
    ? '<button type="button" data-action="complete-scheduled-care-task" data-id="' + escapeHtml(task.id) + '" disabled>' + escapeHtml(generalTask ? "Completed" : "Completed & Logged") + "</button>"
    : '<button type="button" data-action="complete-scheduled-care-task" data-id="' + escapeHtml(task.id) + '">' + escapeHtml(generalTask ? "Complete Task" : "Complete & Log to Care Log") + "</button>";
  const careLogCardHtml = completed && !generalTask && task.careLogId
    ? '<section class="task-scheduler-care-log-card"><strong>Care Log</strong><p>This task has been logged to ' + escapeHtml(task.dogName || "this dog") + "'s care log.</p><button type='button' class='secondary-button' data-action='open-scheduled-care-log' data-id='" + escapeHtml(task.id) + "'>View Care Log</button></section>"
    : "";
  return taskSchedulerPanelHeaderHtml(task.title || task.activityType || "Task Details", completed ? "Completed task details." : "Review, edit, or complete this scheduled task.") +
    '<article class="task-scheduler-detail-card">' +
      '<div class="task-scheduler-detail-hero">' +
        taskSchedulerDetailAvatarHtml(task) +
        '<div><h4>' + escapeHtml(generalTask ? taskSchedulerTaskSubject(task) : task.dogName || "Dog") + '</h4><p>' + escapeHtml(generalTask ? "Task" : task.dogType === "boardingDog" ? "Boarding Dog" : "Our Dog") + '</p>' + taskSchedulerDogProfileActionHtml(task) + '</div>' +
      '</div>' +
      '<div class="task-scheduler-detail-row"><span>Date</span><strong>' + escapeHtml(taskSchedulerLongDateLabel(task.date)) + '</strong></div>' +
      '<div class="task-scheduler-detail-row"><span>Time</span><strong>' + escapeHtml(taskSchedulerTimeRange(task) || task.startTime || "") + '</strong></div>' +
      '<div class="task-scheduler-detail-row"><span>' + escapeHtml(assignmentLabel) + '</span><strong>' + escapeHtml(assignmentValue) + '</strong></div>' +
      '<div class="task-scheduler-detail-row"><span>Category</span><strong>' + escapeHtml(task.activityType || "Care") + '</strong></div>' +
      (task.notes ? '<div class="task-scheduler-detail-row is-notes"><span>Notes</span><p>' + escapeHtml(task.notes) + '</p></div>' : "") +
      '<section class="task-scheduler-status-card ' + (completed ? "is-complete" : "") + (pendingConfirmation ? " is-pending-confirmation" : "") + '"><strong>Status</strong><p>' + escapeHtml(completed ? "Completed" : pendingConfirmation ? "Pending check-in" : task.status || "Scheduled") + '</p>' + (completed ? '<span>Completed by ' + escapeHtml(task.completedBy || "Staff") + (task.completedAt ? " at " + escapeHtml(formatDateTime(task.completedAt)) : "") + '</span>' : '<span>' + escapeHtml(pendingConfirmation ? "This auto-scheduled service becomes confirmed when the dog is checked in or in kennel." : generalTask ? "Completing this task marks it complete." : "Completing this task logs it to the dog care history.") + '</span>') + '</section>' +
      careLogCardHtml +
      '<div class="task-scheduler-form-actions">' +
        completeButtonHtml +
        '<button type="button" class="secondary-button" data-action="edit-scheduled-care-task" data-id="' + escapeHtml(task.id) + '">Edit</button>' +
        '<button type="button" class="secondary-button danger-button" data-action="remove-scheduled-care-task" data-id="' + escapeHtml(task.id) + '">Delete Task</button>' +
      "</div>" +
    "</article>";
}

function renderTaskSchedulerDetail(task = null) {
  const panel = $("#taskSchedulerDetailPanel");
  if (!panel) return;
  const mode = taskSchedulerPanelMode;
  let content = "";
  if (mode === "edit") {
    const editTask = scheduledCareTasks().find((item) => item.id === taskSchedulerEditingTaskId) || task || {};
    content = taskSchedulerPanelHeaderHtml(editTask.id ? "Edit Task" : "New Task", "Schedule a task and link it to a dog's care log.") + scheduledCareTaskFormHtml(editTask);
  } else if (mode === "detail" && task?.id) {
    content = taskSchedulerDetailPanelHtml(task);
  } else {
    content = taskSchedulerPanelHeaderHtml("New Task", "Schedule a task and link it to a dog's care log.") + scheduledCareTaskFormHtml(taskSchedulerDraftTask || {});
  }
  const open = taskSchedulerPanelOpen;
  panel.classList.toggle("is-open", open);
  panel.classList.toggle("is-detail-mode", mode === "detail" && Boolean(task?.id));
  panel.classList.toggle("is-form-mode", mode !== "detail" || !task?.id);
  panel.innerHTML = content;
  syncScheduledCareTaskFormVisibility();
}

function renderTaskScheduler() {
  const board = $("#taskSchedulerBoard");
  if (!board) return;
  const label = $("#taskSchedulerRangeLabel");
  if (label) label.textContent = taskSchedulerRangeLabel();
  $("#taskSchedulerWeekViewButton")?.classList.toggle("is-active", taskSchedulerView === "week");
  $("#taskSchedulerDayViewButton")?.classList.toggle("is-active", taskSchedulerView === "day");
  $("#taskSchedulerMonthViewButton")?.classList.toggle("is-active", taskSchedulerView === "month");
  board.innerHTML = taskSchedulerView === "month" ? taskSchedulerMonthHtml() : taskSchedulerView === "day" ? taskSchedulerDayHtml() : taskSchedulerWeekHtml();
  renderTaskSchedulerMiniCalendar();
  renderTaskSchedulerLegend();
  scheduleDailyCareLogTaskCompletionSync(true);
  scheduleOwnedDogBathTaskSync(true);
  scheduleBoardingServiceTaskSync(true);
  $("#taskSchedulerPage .task-scheduler-layout")?.classList.toggle("has-panel-open", taskSchedulerPanelOpen);
  const selected = scheduledCareTasks().find((task) => task.id === taskSchedulerSelectedTaskId);
  renderTaskSchedulerDetail(selected || null);
  if (typeof hydrateProfilePhotoElements === "function") hydrateProfilePhotoElements($("#taskSchedulerPage"));
}

// Task scheduling: drag/drop only changes the scheduler record date and start time.
async function moveScheduledCareTask(id = "", date = "", startTime = "") {
  const task = scheduledCareTasks().find((item) => item.id === id);
  if (!task) return null;
  if (task.status === "Completed") {
    showToast("Completed tasks cannot be moved.");
    return null;
  }
  const updated = upsertRecord("scheduledCareTask", {
    ...task,
    date: dateOnly(date) || task.date,
    startTime: startTime || task.startTime,
    sourceManualOverride: task.sourceManualOverride || isOwnedDogNextBathTask(task) || isBoardingServiceAutoTask(task) || isBoardingStayMilestoneAutoTask(task),
    updatedAt: new Date().toISOString(),
  });
  await sendPayload(updated);
  taskSchedulerSelectedTaskId = updated.id;
  renderTaskScheduler();
  showToast("Task moved.");
  return updated;
}

function openTaskSchedulerSlotDraft(slot) {
  if (!slot) return;
  taskSchedulerDraftTask = {
    date: dateOnly(slot.dataset.taskDropDate) || taskSchedulerAnchorDate || todayDate(),
    startTime: slot.dataset.taskDropTime || "09:00",
  };
  taskSchedulerSelectedTaskId = "";
  setTaskSchedulerPanel("new", "", true);
  renderTaskScheduler();
}

function setTaskSchedulerActionLoading(button, loading = false, label = "Loading...") {
  if (!button) return;
  if (loading) {
    button.dataset.defaultLabel = button.dataset.defaultLabel || button.textContent || "";
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.classList.add("is-loading");
    button.textContent = label;
    return;
  }
  button.disabled = false;
  button.removeAttribute("aria-busy");
  button.classList.remove("is-loading");
  if (button.dataset.defaultLabel) {
    button.textContent = button.dataset.defaultLabel;
    delete button.dataset.defaultLabel;
  }
}

async function completeScheduledCareTask(id = "") {
  const task = scheduledCareTasks().find((item) => item.id === id);
  if (!task || task.status === "Completed") return null;

  try {
    const timestamp = new Date().toISOString();
    const staff = staffIdentity();
    let careLogId = "";

    // Dog-linked task completion writes through the existing care-log paths before marking the task complete.
    if (task.dogType === "boardingDog") {
      careLogId = await logScheduledCareTaskToBoardingDog(task, timestamp, staff);
    } else if (task.dogType !== "task") {
      careLogId = await logScheduledCareTaskToOwnedDog(task, timestamp);
    }

    const updated = upsertRecord("scheduledCareTask", {
      ...task,
      status: "Completed",
      completedAt: timestamp,
      completedBy: staff.name,
      completedByEmail: staff.email,
      careLogId,
      updatedAt: timestamp,
    });
    await sendPayload(updated);
    if (task.dogType === "ownedDog" && task.activityType === "Bath") scheduleOwnedDogBathTaskSync(true);
    taskSchedulerSelectedTaskId = updated.id;
    renderTaskScheduler();
    renderDashboard();
    showToast(task.dogType === "task" ? "Task completed." : "Task completed and logged to " + (task.dogName || "dog") + ".");
    return updated;
  } catch (error) {
    console.warn("Scheduled care task completion failed.", error);
    showToast(error.message || "Task could not be completed.");
    return null;
  }
}

async function logScheduledCareTaskToOwnedDog(task = {}, timestamp = new Date().toISOString()) {
  const dog = readRecords("ownedDog").find((item) => item.id === task.dogId && !item.removed);
  if (!dog) throw new Error("Our Dog record was not found.");
  const log = buildStructuredCareLog(dog, {
    careType: task.activityType,
    minutes: task.durationMinutes || "",
    note: ["Scheduled task completed.", task.notes || ""].filter(Boolean).join(" "),
    date: task.date || todayDate(),
  });
  log.id = uid("scheduledCareLog");
  log.loggedAt = timestamp;
  log.scheduledCareTaskId = task.id;
  log.source = "taskScheduler";
  await saveStructuredCareLog(log);
  return log.id;
}

function taskSchedulerRawBoardingRecordForTask(task = {}) {
  const displayRecord = boardingDogRecordForDisplay(task.dogId);
  const sourceIds = new Set([displayRecord?.id, task.dogId, ...arrayValue(displayRecord?.sourceRecordIds)].filter(Boolean));
  const rawRecords = readRecords("boardingDog").filter((item) => !item.removed && sourceIds.has(item.id));
  return rawRecords.find((item) => item.id === displayRecord?.id) || rawRecords.find((item) => item.id === task.dogId) || rawRecords[0] || displayRecord || null;
}

async function logScheduledCareTaskToBoardingDog(task = {}, timestamp = new Date().toISOString(), staff = staffIdentity()) {
  const displayDog = boardingDogRecordForDisplay(task.dogId) || consolidatedBoardingDogRecords().find((item) => item.id === task.dogId || arrayValue(item.sourceRecordIds).includes(task.dogId));
  const rawDog = taskSchedulerRawBoardingRecordForTask(task);
  if (!rawDog?.id && !displayDog?.id) throw new Error("Boarding dog record was not found.");
  const dog = rawDog || displayDog;

  const log = {
    id: uid("boardingCareLog"),
    source: "taskScheduler",
    scheduledCareTaskId: task.id,
    dogType: "boardingDog",
    dogId: dog.id,
    dogName: displayDog?.dogName || dog.dogName || task.dogName || "Boarding Dog",
    careType: task.activityType,
    minutes: task.durationMinutes || "",
    note: ["Scheduled task completed.", task.notes || ""].filter(Boolean).join(" "),
    date: task.date || todayDate(),
    loggedAt: timestamp,
    completedBy: staff.name,
    completedEmail: staff.email,
    stayId: task.boardingStayId || "",
    requestCode: task.boardingRequestCode || "",
    serviceTaskId: task.boardingServiceTaskId || "",
    serviceTaskKey: task.boardingServiceTaskKey || "",
    serviceUnitId: task.boardingServiceUnitId || "",
    serviceUnitIndex: task.boardingServiceUnitIndex || "",
    serviceUnitCount: task.boardingServiceUnitCount || "",
  };

  // Task scheduling: boarding care logs live on the raw boardingDog JSON record to preserve kennel_records compatibility.
  const updatedDog = upsertRecord("boardingDog", {
    ...dog,
    careLogs: [log, ...arrayValue(dog.careLogs).filter((item) => item.id !== log.id && item.scheduledCareTaskId !== task.id)],
    updatedAt: timestamp,
  });
  await sendPayload(updatedDog);

  if (task.boardingStayId && (task.boardingServiceTaskId || task.boardingServiceTaskKey) && typeof updateBoardingStayServiceTaskStatus === "function") {
    await updateBoardingStayServiceTaskStatus(
      updatedDog,
      { dogId: updatedDog.id, stayId: task.boardingStayId, requestCode: task.boardingRequestCode || "" },
      task.boardingServiceTaskId || "",
      "completed",
      task.boardingServiceTaskKey || "",
      task.boardingServiceUnitIndex || "",
      {
        createCareLog: false,
        retireLinkedSchedule: false,
        syncScheduler: false,
        scheduledCareTaskId: task.id,
        source: "taskScheduler",
        timestamp,
        staff,
      },
    );
  }

  renderBoardingDogs();
  renderBoardingRequests();
  return log.id;
}

function scheduledCareTaskLogForTask(task = {}) {
  if (!task?.id) return null;
  if (task.dogType === "boardingDog") {
    const dog = taskSchedulerDogForTask(task);
    return arrayValue(dog?.careLogs).find((log) => log.id === task.careLogId || log.scheduledCareTaskId === task.id) || null;
  }
  return readRecords("dailyTask")
    .flatMap((record) => schedulerCareLogsForDailyRecord(record))
    .find((log) => log.id === task.careLogId || log.scheduledCareTaskId === task.id) || null;
}

function openScheduledCareLog(id = "") {
  const task = scheduledCareTasks().find((item) => item.id === id);
  const log = scheduledCareTaskLogForTask(task);
  if (!task || !log) {
    showDetailDialog("Care Log", "<p>The care log for this completed task was not found.</p>");
    return;
  }
  showDetailDialog("Care Log", '<div class="detail-row"><strong>Dog</strong><span>' + escapeHtml(log.dogName || task.dogName || "Dog") + '</span></div>' +
    '<div class="detail-row"><strong>Care</strong><span>' + escapeHtml(log.careType || task.activityType || "Care") + '</span></div>' +
    '<div class="detail-row"><strong>Date</strong><span>' + escapeHtml(log.date || task.date || "") + '</span></div>' +
    (log.minutes ? '<div class="detail-row"><strong>Minutes</strong><span>' + escapeHtml(String(log.minutes)) + '</span></div>' : "") +
    (log.note ? '<div class="detail-row"><strong>Note</strong><span>' + escapeHtml(log.note) + '</span></div>' : "") +
    '<div class="detail-row"><strong>Saved by</strong><span>' + escapeHtml(log.completedBy || task.completedBy || "Staff") + '</span></div>');
}

async function removeScheduledCareTask(id = "") {
  const task = scheduledCareTasks().find((item) => item.id === id);
  if (!task) return null;
  const updated = upsertRecord("scheduledCareTask", {
    ...task,
    removed: true,
    removedAt: new Date().toISOString(),
    removedBy: currentUser?.name || helperName?.value || "Staff",
    updatedAt: new Date().toISOString(),
  });
  await sendPayload(updated);
  if (taskSchedulerSelectedTaskId === id) taskSchedulerSelectedTaskId = "";
  taskSchedulerDraftTask = null;
  taskSchedulerEditingTaskId = "";
  taskSchedulerPanelMode = "new";
  taskSchedulerPanelOpen = false;
  renderTaskScheduler();
  showToast("Scheduled task removed.");
  return updated;
}

function confirmRemoveScheduledCareTask(id = "") {
  const task = scheduledCareTasks().find((item) => item.id === id);
  if (!task) return;
  const taskLabel = task.title || task.activityType || "Task";
  const dogLabel = taskSchedulerTaskSubject(task);
  showDetailDialog("Delete Task", '<article class="record-card compact-record-card task-scheduler-delete-confirm">' +
    '<strong>Delete this scheduled task?</strong>' +
    '<p>' + escapeHtml([taskLabel, dogLabel, taskSchedulerLongDateLabel(task.date), taskSchedulerTimeRange(task)].filter(Boolean).join(" | ")) + '</p>' +
    '<p>This removes the calendar task. Completed care logs already saved for this task will stay in the dog history.</p>' +
    '<div class="button-row">' +
      '<button type="button" class="secondary-button danger-button" data-action="confirm-remove-scheduled-care-task" data-id="' + escapeHtml(id) + '">Delete Task</button>' +
      '<button type="button" class="secondary-button" data-action="close-dialog">Cancel</button>' +
    '</div>' +
  '</article>');
}

function openTaskSchedulerDogProfile(id = "") {
  const task = scheduledCareTasks().find((item) => item.id === id) || {};
  if (task.dogType !== "boardingDog") return;
  const dog = taskSchedulerDogForTask(task);
  if (dog && typeof openBoardingDogToTab === "function") {
    openBoardingDogToTab(dog, "Boarding & Request");
  } else {
    showToast("Boarding dog profile was not found.");
  }
}

function taskSchedulerDropSlotFromPoint(event) {
  const elements = typeof document.elementsFromPoint === "function" ? document.elementsFromPoint(event.clientX, event.clientY) : [];
  const directSlot = elements.find((element) => element?.matches?.("[data-task-drop-date]"));
  if (directSlot) return directSlot;
  if (taskSchedulerView === "month") return event.target.closest(".task-scheduler-month-day[data-task-drop-date]");
  const grid = event.target.closest(".task-scheduler-time-grid") || $("#taskSchedulerBoard .task-scheduler-time-grid");
  if (!grid) return null;
  const dates = taskSchedulerVisibleDates();
  const range = taskSchedulerTimeGridRange(dates);
  const rect = grid.getBoundingClientRect();
  const firstSlot = grid.querySelector(".task-scheduler-slot[data-task-drop-date]");
  if (!firstSlot || event.clientY < firstSlot.getBoundingClientRect().top || event.clientY > rect.bottom) return null;
  const timeColumn = grid.querySelector(".task-scheduler-time-label:not(.task-scheduler-week-header)");
  const timeColumnWidth = timeColumn?.getBoundingClientRect().width || (window.innerWidth <= 900 ? 52 : 70);
  if (event.clientX < rect.left + timeColumnWidth || event.clientX > rect.right) return null;
  const dayWidth = Math.max(1, (rect.width - timeColumnWidth) / Math.max(1, dates.length));
  const dateIndex = Math.max(0, Math.min(dates.length - 1, Math.floor((event.clientX - rect.left - timeColumnWidth) / dayWidth)));
  const slotRect = firstSlot.getBoundingClientRect();
  const slotHeight = slotRect.height || 20;
  const slotIndex = Math.max(0, Math.min(range.slotCount - 1, Math.floor((event.clientY - slotRect.top) / slotHeight)));
  const date = dates[dateIndex];
  const time = taskSchedulerTimeFromMinutes(range.startMinutes + slotIndex * TASK_SCHEDULER_SLOT_MINUTES);
  return Array.from(grid.querySelectorAll(".task-scheduler-slot[data-task-drop-date]"))
    .find((slot) => slot.dataset.taskDropDate === date && slot.dataset.taskDropTime === time) || null;
}

function setupTaskSchedulerEventListeners() {
  const page = $("#taskSchedulerPage");
  if (!page || page.dataset.taskSchedulerBound === "true") return;
  page.dataset.taskSchedulerBound = "true";

  $("#openScheduledCareTaskButton")?.addEventListener("click", () => {
    taskSchedulerDraftTask = null;
    setTaskSchedulerPanel("new", "", true);
    renderTaskScheduler();
  });
  scheduleOwnedDogBathTaskSync(true);
  scheduleBoardingServiceTaskSync(true);
  $("#taskSchedulerTodayButton")?.addEventListener("click", () => {
    taskSchedulerAnchorDate = todayDate();
    renderTaskScheduler();
    if (typeof refreshScheduledCareTaskWindow === "function") refreshScheduledCareTaskWindow(taskSchedulerAnchorDate);
  });
  $("#taskSchedulerPrevButton")?.addEventListener("click", () => {
    taskSchedulerAnchorDate = taskSchedulerView === "month" ? addMonths(taskSchedulerAnchorDate, -1) : addDays(taskSchedulerAnchorDate, taskSchedulerView === "day" ? -1 : -7);
    renderTaskScheduler();
    if (typeof refreshScheduledCareTaskWindow === "function") refreshScheduledCareTaskWindow(taskSchedulerAnchorDate);
  });
  $("#taskSchedulerNextButton")?.addEventListener("click", () => {
    taskSchedulerAnchorDate = taskSchedulerView === "month" ? addMonths(taskSchedulerAnchorDate, 1) : addDays(taskSchedulerAnchorDate, taskSchedulerView === "day" ? 1 : 7);
    renderTaskScheduler();
    if (typeof refreshScheduledCareTaskWindow === "function") refreshScheduledCareTaskWindow(taskSchedulerAnchorDate);
  });

  page.addEventListener("click", async (event) => {
    const doubleClickedSlot = event.detail >= 2 ? event.target.closest("[data-task-drop-date]") : null;
    if (taskSchedulerView !== "month" && doubleClickedSlot && !event.target.closest("[data-action]")) {
      event.preventDefault();
      openTaskSchedulerSlotDraft(doubleClickedSlot);
      return;
    }

    const viewButton = event.target.closest("[data-task-scheduler-view]");
    if (viewButton) {
      taskSchedulerView = viewButton.dataset.taskSchedulerView || "week";
      localStorage.setItem("cth-task-scheduler-view", taskSchedulerView);
      renderTaskScheduler();
      return;
    }

    const monthDay = event.target.closest(".task-scheduler-month-day[data-task-drop-date]");
    if (taskSchedulerView === "month" && monthDay && !event.target.closest("[data-action]")) {
      event.preventDefault();
      taskSchedulerAnchorDate = monthDay.dataset.taskDropDate || taskSchedulerAnchorDate;
      taskSchedulerView = "day";
      localStorage.setItem("cth-task-scheduler-view", taskSchedulerView);
      renderTaskScheduler();
      return;
    }

    const action = event.target.closest("[data-action]");
    if (!action) return;

    if (action.dataset.action === "open-scheduled-care-task") {
      taskSchedulerDraftTask = null;
      setTaskSchedulerPanel("detail", action.dataset.id, true);
      renderTaskScheduler();
      return;
    }

    if (action.dataset.action === "view-task-scheduler-dog-photo") {
      const task = scheduledCareTasks().find((item) => item.id === action.dataset.id) || {};
      const dog = taskSchedulerDogForTask(task);
      if (dog && typeof openDogProfilePhoto === "function" && typeof profilePhotoHasSource === "function" && profilePhotoHasSource(dog)) {
        await openDogProfilePhoto({ ...dog, type: dog.type || task.dogType || "ownedDog" }, task.dogType || dog.type || "ownedDog");
      } else {
        showToast("No profile photo is available for this dog.");
      }
      return;
    }

    if (action.dataset.action === "view-task-scheduler-dog-profile") {
      openTaskSchedulerDogProfile(action.dataset.id);
      return;
    }

    if (action.dataset.action === "edit-scheduled-care-task") {
      taskSchedulerDraftTask = null;
      setTaskSchedulerPanel("edit", action.dataset.id, true);
      renderTaskScheduler();
      return;
    }

    if (action.dataset.action === "complete-scheduled-care-task") {
      setTaskSchedulerActionLoading(action, true, "Saving task...");
      if (typeof setAppPageLoading === "function") setAppPageLoading("taskSchedulerPage", true, "Saving task");
      await new Promise((resolve) => window.requestAnimationFrame(resolve));
      try {
        await completeScheduledCareTask(action.dataset.id);
      } finally {
        if (typeof setAppPageLoading === "function") setAppPageLoading("taskSchedulerPage", false);
        if (action.isConnected) setTaskSchedulerActionLoading(action, false);
      }
      return;
    }

    if (action.dataset.action === "open-scheduled-care-log") {
      openScheduledCareLog(action.dataset.id);
      return;
    }

    if (action.dataset.action === "task-scheduler-jump-date") {
      taskSchedulerAnchorDate = action.dataset.date;
      renderTaskScheduler();
      if (typeof refreshScheduledCareTaskWindow === "function") refreshScheduledCareTaskWindow(taskSchedulerAnchorDate);
      return;
    }

    if (action.dataset.action === "task-scheduler-mini-prev") {
      taskSchedulerAnchorDate = addMonths(taskSchedulerAnchorDate, -1);
      renderTaskScheduler();
      if (typeof refreshScheduledCareTaskWindow === "function") refreshScheduledCareTaskWindow(taskSchedulerAnchorDate);
      return;
    }

    if (action.dataset.action === "task-scheduler-mini-next") {
      taskSchedulerAnchorDate = addMonths(taskSchedulerAnchorDate, 1);
      renderTaskScheduler();
      if (typeof refreshScheduledCareTaskWindow === "function") refreshScheduledCareTaskWindow(taskSchedulerAnchorDate);
      return;
    }

    if (action.dataset.action === "close-task-scheduler-panel") {
      closeTaskSchedulerPanel();
      return;
    }

    if (action.dataset.action === "remove-scheduled-care-task") {
      confirmRemoveScheduledCareTask(action.dataset.id);
      return;
    }
  });

  page.addEventListener("dblclick", (event) => {
    const slot = event.target.closest("[data-task-drop-date]");
    if (!slot || taskSchedulerView === "month" || event.target.closest("[data-action]")) return;
    event.preventDefault();
    openTaskSchedulerSlotDraft(slot);
  });

  page.addEventListener("dragstart", (event) => {
    const card = event.target.closest('[data-action="open-scheduled-care-task"]');
    if (!card) return;
    taskSchedulerDragTaskId = card.dataset.id;
    event.dataTransfer?.setData("text/plain", taskSchedulerDragTaskId);
  });

  page.addEventListener("dragover", (event) => {
    if (taskSchedulerDropSlotFromPoint(event)) event.preventDefault();
  });

  page.addEventListener("drop", async (event) => {
    const slot = taskSchedulerDropSlotFromPoint(event);
    if (!slot) return;
    event.preventDefault();
    const id = event.dataTransfer?.getData("text/plain") || taskSchedulerDragTaskId;
    taskSchedulerDragTaskId = "";
    await moveScheduledCareTask(id, slot.dataset.taskDropDate, slot.dataset.taskDropTime || "09:00");
  });

  page.addEventListener("input", (event) => {
    const colorInput = event.target.closest("[data-task-color-key]");
    if (!colorInput) return;
    saveTaskSchedulerTypeColor(colorInput.dataset.taskColorKey, colorInput.value);
    applyTaskSchedulerTypeColor(colorInput.dataset.taskColorKey, colorInput.value);
  });

  page.addEventListener("change", (event) => {
    const colorInput = event.target.closest("[data-task-color-key]");
    if (colorInput) {
      saveTaskSchedulerTypeColor(colorInput.dataset.taskColorKey, colorInput.value);
      applyTaskSchedulerTypeColor(colorInput.dataset.taskColorKey, colorInput.value);
      return;
    }
    const formEl = event.target.closest("#scheduledCareTaskForm");
    if (!formEl) return;
    syncScheduledCareTaskFormVisibility();
    const boardingDogSelect = formEl.querySelector("[data-task-boarding-dog-select]");
    const serviceSelect = formEl.querySelector("[data-task-boarding-service-select]");
    if (serviceSelect && boardingDogSelect && event.target === boardingDogSelect) {
      serviceSelect.innerHTML = boardingServiceOptionsForScheduler(boardingDogSelect.value);
      serviceSelect.dataset.loadedDogId = boardingDogSelect.value;
    }
  });

  page.addEventListener("submit", async (event) => {
    const formEl = event.target.closest("#scheduledCareTaskForm");
    if (!formEl) return;
    event.preventDefault();
    await saveScheduledCareTaskFromForm(formEl);
  });

  $("#detailDialogBody")?.addEventListener("change", (event) => {
    const formEl = event.target.closest("#scheduledCareTaskForm");
    if (!formEl) return;
    syncScheduledCareTaskFormVisibility();
    const boardingDogSelect = formEl.querySelector("[data-task-boarding-dog-select]");
    const serviceSelect = formEl.querySelector("[data-task-boarding-service-select]");
    if (serviceSelect && boardingDogSelect && event.target === boardingDogSelect) {
      serviceSelect.innerHTML = boardingServiceOptionsForScheduler(boardingDogSelect.value);
      serviceSelect.dataset.loadedDogId = boardingDogSelect.value;
    }
  });

  $("#detailDialogBody")?.addEventListener("submit", async (event) => {
    const formEl = event.target.closest("#scheduledCareTaskForm");
    if (!formEl) return;
    event.preventDefault();
    await saveScheduledCareTaskFromForm(formEl);
  });

  $("#detailDialogBody")?.addEventListener("click", async (event) => {
    const close = event.target.closest('[data-action="close-dialog"]');
    if (close) {
      event.preventDefault();
      $("#detailDialog")?.close();
      return;
    }
    const remove = event.target.closest('[data-action="remove-scheduled-care-task"]');
    if (remove) {
      event.preventDefault();
      confirmRemoveScheduledCareTask(remove.dataset.id);
      return;
    }
    const confirmRemove = event.target.closest('[data-action="confirm-remove-scheduled-care-task"]');
    if (confirmRemove) {
      event.preventDefault();
      $("#detailDialog")?.close();
      await removeScheduledCareTask(confirmRemove.dataset.id);
    }
  });
}
`;
(0, eval)(__snuggleStayModuleSource);
