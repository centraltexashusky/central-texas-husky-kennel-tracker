import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const workspace=fs.readFileSync('js/owned-workspace.js','utf8');
const weightHistory=fs.readFileSync('js/owned-weight-history.js','utf8');
const daily=fs.readFileSync('js/daily.js','utf8');
const shared=fs.readFileSync('js/shared.js','utf8');
const settings=fs.readFileSync('js/settings.js','utf8');
const index=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('owned-workspace.css','utf8');
new vm.Script(workspace);
const context=vm.createContext({document:{addEventListener(){}},matchMedia:()=>({addEventListener(){}}),escapeHtml:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),ownedDogDisplayName:d=>d.callName,profilePhotoDirectSource:()=>'',profilePhotoAccessAttrs:()=>'',avatarText:()=> 'Q',ownedDogCareTagsHtml:()=>'<span>Training due</span>',ownedDogCareAlertNotes:d=>d.medicalCareNotes||'',ownedDogActivityLogs:d=>d.logs||[],ownedDogActivityLogCardHtml:log=>'<article>'+log.id+'</article>'});
context.formatDateOnly = value => String(value || '').slice(0,10);
context.dateOnly = context.formatDateOnly;
context.todayDate = () => '2026-12-05';
context.arrayValue = value => Array.isArray(value) ? value : [];
context.addDays = (date,days) => new Date(Date.parse(date)+days*86400000).toISOString().slice(0,10);
context.isStaffRole = () => true;
context.canWriteRemoteRecordType = () => true;
vm.runInContext(shared.match(/function ownedDogIsArchived\([\s\S]*?\n\}/)[0],context);
vm.runInContext(shared.match(/function ownedDogHeatCycleEstimate\([\s\S]*?\n\}/)[0],context);
vm.runInContext(shared.match(/function ownedHeatCycleAverageLabel\([\s\S]*?\n\}/)[0],context);
vm.runInContext(shared.match(/var HEARTWORM_MEDICATION_INTERVAL_DAYS = \d+;/)[0],context);
vm.runInContext(shared.match(/function ownedDogNextHeartwormDate\([\s\S]*?\n\}/)[0],context);
vm.runInContext(workspace,context);
vm.runInContext(weightHistory,context);
const dog={id:'qa',callName:'<script>bad</script>',foodAmount:'1 cup',sex:'Female',medicalCareNotes:'<img onerror="bad">',nextBath:'2026-10-01'};
const html=context.ownedWorkspaceMobileCard(dog);
assert(!html.includes('<script>'));assert(html.includes('&lt;script&gt;'));
assert(!html.includes('<img onerror='));
assert.equal((html.match(/<button /g)||[]).length,2);
assert(html.includes('1 cup'));assert(html.includes('2026-10-01'));
assert(!context.ownedWorkspacePhoto(dog).includes('loading="lazy"'), 'Hidden private thumbnails must be revealed by the existing photo hydrator');
for(const tab of ['Overview','Exercise','Training','Baths','Heat Cycle','Medical / Care Notes']) assert(context.ownedWorkspaceReadHtml(dog,tab).includes(tab.replaceAll('&','&amp;')));
const vaccines = context.ownedWorkspaceVaccinationFacts({...dog,heartwormDate:'2026-12-05',
  leptospirosisDate:'2026-10-06',nextLeptospirosisDate:'2027-10-06'});
assert(vaccines.includes('owned-vaccination-grid'));
assert.match(vaccines, /Heartworm · next<\/dt><dd>2027-01-04/);
assert.match(vaccines, /Leptospirosis · next<\/dt><dd>2027-10-06/);
assert.equal(context.ownedDogNextHeartwormDate({heartwormDate:'2026-12-05',nextHeartwormDate:'2027-01-05'}),'2027-01-05');
assert.equal(context.ownedLeptospirosisBoosterDate('2026-12-06'),'2027-12-06');
assert.equal(context.ownedLeptospirosisBoosterDate('2024-02-29'),'2025-02-28');
assert.equal(context.ownedLeptospirosisBoosterDate(''),'');
const archivedDog = {...dog,ownedArchive:{archivedAt:'2026-12-05T15:00:00Z'},logs:[{id:'saved-training',group:'Training'}]};
const archivedCard = context.ownedWorkspaceMobileCard(archivedDog);
assert.match(archivedCard,/Archived 2026-12-05/);
assert(!archivedCard.includes('Log Care') && !archivedCard.includes('Training due'));
assert(!context.ownedWorkspaceReadHtml(archivedDog,'Training').includes('Add Training Entry'));
assert.match(context.ownedWorkspaceTimeline(archivedDog,'All'),/saved-training/);
const timeline=context.ownedWorkspaceTimeline({logs:Array.from({length:500},(_,i)=>({id:i,type:'Treadmill',group:'Exercise'}))},'All');
assert.equal((timeline.match(/<article>/g)||[]).length,30);
assert(timeline.includes('Load more history'));
context.ownedWorkspaceMedicalQuery = 'past yuko';
const medical = context.ownedWorkspaceReadHtml({...dog,logs:[
  ...Array.from({length:35},(_,i)=>({id:'new-'+i,type:'Medical/Care',group:'Medical/Care',note:'Recent appointment'})),
  {id:'old-medical',type:'Medical/Care',group:'Medical/Care',note:'Past appointment',completedBy:'Yuko'},
  {id:'exercise-entry',type:'Training',group:'Training',note:'Past training',completedBy:'Yuko'},
]},'Medical / Care Notes');
assert(medical.includes('Search medical history') && medical.includes('1 matching entry'));
assert(medical.includes('old-medical') && !medical.includes('exercise-entry') && !medical.includes('new-0'));
const weighedDog = {...dog,weightLbs:45.25,legacyWeightLbs:'43.9',weightHistory:[
  {id:'latest',measuredOn:'2026-12-05',recordedAt:'2026-12-05T20:00:00Z',weightLbs:45.25},
  {id:'backdated',measuredOn:'2026-10-05',recordedAt:'2026-12-05T21:00:00Z',weightLbs:42.25},
  {id:'earlier-same-day',measuredOn:'2026-12-05',recordedAt:'2026-12-05T18:00:00Z',weightLbs:44.25},
]};
assert.equal(context.ownedDogWeighIns(weighedDog).map(entry=>entry.id).join(','),'latest,earlier-same-day,backdated');
const weights=context.ownedWorkspaceReadHtml(weighedDog,'Weight History');
assert(weights.includes('45.25 lbs') && weights.includes('43.9 lbs · date unknown'));
assert(weights.includes('Weight in pounds from 2026-10-05 to 2026-12-05') && weights.includes('+3 lbs since 2026-10-05'));
assert(!context.ownedWorkspaceReadHtml({...weighedDog,ownedArchive:{archivedAt:'2026-12-05'}},'Weight History').includes('Log Weigh-In'));
assert(!/\b(fetch|sendPayload|upsertRecord|writeRecords)\(/.test(workspace),'No alternate persistence path');
for(const token of ['if (mobileRoster) renderOwnedDogMobileCards(visibleRecords)','else if (!mobileRoster)','ownedDogMatchesCareFilter(record) && (!query || matches(record, query))','setupOwnedWorkspace()','ownedWorkspaceTimeline(record || {}, filter)']) assert(daily.includes(token),token);
assert.match(workspace, /const dog = normalizeOwnedDogCare\(activeOwnedDog\(\) \|\| \{\}\);\s+const form = document.getElementById\('ourDogForm'\);\s+setFormValues\(form, dog\);/, 'Editing starts from current saved care data');
assert(workspace.includes("button.tabIndex = selected ? 0 : -1"));
assert(workspace.includes("['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End']"));
assert(settings.includes('saved[type] ? savedKeys : ["callName", "careStatus", "specialCare", "nextCare", "foodAmount"]'));
assert(shared.includes('if (record) openOwnedWorkspace(record)'));
assert(index.includes('owned-workspace.css?v=owned-workspace-v117'));
assert(index.includes('js/owned-workspace.js?v=owned-workspace-v117-photo'));
assert(css.includes('inset: 6px !important; transform: none !important;'));
assert(css.includes('overflow-x: hidden; overflow-y: auto; overscroll-behavior-y: contain;'), 'Mobile dialog owns vertical scrolling');
assert(css.includes('height: auto; max-height: none; overflow: visible; overscroll-behavior: auto;'), 'Mobile panels expand without nested scrolling');
assert.equal((index.match(/id="appReleaseVersion"/g) || []).length, 1, 'One authoritative stamped version');
assert.match(index, /class="app-title-row">\s*<h1>Snuggle Stay<\/h1>\s*<time id="appReleaseVersion"/, 'Version sits beside app title');
console.log('Our Dogs workspace checks passed: escaped compact cards, 8-tab navigation, 30-entry history, current-record editing, single responsive roster, saved columns, filtered search and unchanged persistence.');
