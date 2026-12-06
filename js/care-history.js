/* Entry timestamps and admin-only corrections. Never infer an entry time from an event date. */
var ownedCareHistoryFields = ['exerciseLogs', 'trainingLogs', 'bathHistory', 'heatHistory', 'careNotesHistory'];
var ownedCareHistorySession = null;
function careLogTimestamp(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(value) && Number.isFinite(Date.parse(value)) ? value : '';
}
function careLogEnteredAt(log = {}) { return careLogTimestamp(log.loggedAt) || careLogTimestamp(log.createdAt); }
function careLogTimeLabel(value) {
  return careLogTimestamp(value) ? new Intl.DateTimeFormat('en-US', {timeZone:'America/Chicago', year:'numeric', month:'short', day:'numeric', hour:'numeric', minute:'2-digit', timeZoneName:'short'}).format(new Date(value)) : '';
}
function careLogEntryMetadataText(log = {}) {
  const entered = careLogTimeLabel(careLogEnteredAt(log));
  const edited = careLogTimeLabel(log.updatedAt);
  return 'Entered: ' + (entered || 'Time not recorded') + (edited ? ' · Edited: ' + edited : '');
}
function careLogEntryMetadataHtml(log = {}) {
  const entered = careLogTimeLabel(careLogEnteredAt(log));
  const edited = careLogTimeLabel(log.updatedAt);
  return '<span class="care-log-times">Entered: ' + escapeHtml(entered || 'Time not recorded') + (edited ? '<br>Edited: ' + escapeHtml(edited + (log.updatedByEmail ? ' · ' + log.updatedByEmail : '')) : '') + '</span>';
}
function ownedCareHistoryEditButtonHtml(log) {
  if (currentRole() !== 'admin' || !log.historyDogId || !ownedCareHistoryFields.includes(log.historyField) || !Number.isInteger(log.historyIndex) || !log.historyExpected) return '';
  return '<button type="button" class="secondary-button" data-edit-owned-history data-dog-id="' + escapeHtml(log.historyDogId) + '" data-field="' + escapeHtml(log.historyField) + '" data-index="' + log.historyIndex + '" data-history-expected="' + escapeHtml(JSON.stringify(log.historyExpected)) + '">Edit</button>';
}
function careHistoryEqual(left, right) {
  const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])) : value;
  return JSON.stringify(canonical(left)) === JSON.stringify(canonical(right));
}
function ownedCareHistoryEntry(dog, field, index, expected) {
  if (!dog || dog.removed || !(dog.type === 'boardingDog' ? field === 'careLogs' : ownedCareHistoryFields.includes(field)) || !Number.isInteger(index) || index < 0) throw Error('This care entry is no longer available.');
  const entry = arrayValue(dog[field])[index];
  if (!entry || (expected && !careHistoryEqual(entry, expected))) throw Error('This history changed while you were editing. Cancel and reopen the entry to review the latest version.');
  return entry;
}
function correctedCareHistoryEntry(entry, note, minutes, timestamp, email) {
  const next = {...entry, note, updatedAt:timestamp, updatedByEmail:email,
    editHistory:[...arrayValue(entry.editHistory), {note:entry.note || '', minutes:entry.minutes ?? '', editedAt:timestamp, editedByEmail:email}]};
  if (minutes !== null) next.minutes = minutes;
  return next;
}
async function freshOwnedCareHistoryDog(id, recordType = 'ownedDog') {
  if (currentRole() !== 'admin') throw Error('Only admins can edit care history.');
  if (localTestMode) return readRecords(recordType).find(d=>d.id===id && !d.removed);
  if (!supabaseClient) throw Error('Connect and sign in before editing care history.');
  const result = await withRemoteRequestTimeout(cuddleStayRequest(db=>db.from('kennel_records').select('payload').eq('type',recordType).eq('id',id).maybeSingle()), 'Load care history');
  if (result.error) throw result.error;
  return result.data?.payload;
}
function ownedCareHistoryDialog() {
  let dialog = document.getElementById('ownedCareHistoryEditDialog');
  if (!dialog) {
    dialog = document.createElement('dialog'); dialog.id = 'ownedCareHistoryEditDialog'; dialog.className = 'detail-dialog owned-history-editor'; dialog.setAttribute('aria-label','Edit care history'); document.body.append(dialog);
    dialog.addEventListener('cancel', event=>{if(ownedCareHistorySession?.busy)event.preventDefault();});
    dialog.addEventListener('close', ()=>{if(!dialog.open)ownedCareHistorySession=null;});
  }
  return dialog;
}
async function openOwnedCareHistoryEditor(dogId, field, index, expected, recordType = 'ownedDog', deleteOnOpen = false) {
  if (ownedCareHistorySession?.busy) return;
  if (currentRole() !== 'admin') return showToast('Only admins can edit care history.');
  const dialog = ownedCareHistoryDialog();
  const session = {dogId,field,index,recordType,busy:false}; ownedCareHistorySession=session;
  dialog.innerHTML='<h2>Edit care history</h2><p role="status">Loading current entry…</p><button type="button" data-cancel-owned-history>Cancel</button>';
  if (!dialog.open) dialog.showModal();
  try {
    const dog=await freshOwnedCareHistoryDog(dogId,recordType);
    if (ownedCareHistorySession!==session || !dialog.open) return;
    if (dog) {
      mergeRecords(recordType,[dog]);
      if (recordType==='ownedDog' && activeOwnedDog()?.id===dogId) { renderOwnedActivity(dog); refreshOwnedWorkspace(); }
    }
    const entry=ownedCareHistoryEntry(dog,field,index,expected);
    session.expected=JSON.parse(JSON.stringify(entry));
    session.historyCount = dog[field].length;
    session.editMinutes=field==='exerciseLogs' || (recordType==='boardingDog' && Object.hasOwn(entry,'minutes'));
    const canDelete = recordType === 'ownedDog';
    const deleteAction = canDelete ? '<button type="button" class="secondary-button danger-button" data-delete-owned-history>Delete Entry</button>' : '';
    const confirmation = canDelete ? '<section data-owned-history-confirm hidden><p><strong>Delete this entry?</strong></p><p>This removes the selected entry and any linked daily care copies.</p><div class="button-row"><button type="button" class="secondary-button" data-keep-owned-history>Keep Entry</button><button type="button" class="secondary-button danger-button" data-confirm-owned-history-delete>Confirm Delete</button></div></section>' : '';
    dialog.innerHTML='<h2>Edit care history</h2><p>'+escapeHtml(recordType==='boardingDog' ? dog.dogName || 'Boarding dog' : ownedDogDisplayName(dog))+' · '+escapeHtml(entry.type || 'Care')+'</p><p>Event date: '+escapeHtml(entry.date || 'Not recorded')+'</p>'+careLogEntryMetadataHtml(entry)+'<form id="ownedCareHistoryEditForm" class="tracker-form"><label>Care note<textarea name="note" rows="7" wrap="off"></textarea></label>'+(session.editMinutes?'<label>Minutes<input name="minutes" type="number" min="0" step="any"></label>':'')+'<p role="status" id="ownedCareHistoryEditStatus"></p><div data-owned-history-actions><div class="button-row"><button type="submit">Save</button><button type="button" class="secondary-button" data-cancel-owned-history>Cancel</button>'+deleteAction+'</div></div>'+confirmation+'</form>';
    const form=dialog.querySelector('form'); form.elements.note.value=entry.note || ''; if(session.editMinutes)form.elements.minutes.value=entry.minutes ?? '';
    form.elements.note.focus();form.elements.note.setSelectionRange(0,0);form.elements.note.scrollLeft=0;form.elements.note.scrollTop=0;
    if (canDelete && deleteOnOpen) toggleOwnedCareHistoryDelete(form, true);
  } catch(error) {
    if (ownedCareHistorySession===session && dialog.open) dialog.innerHTML='<h2>Care history unavailable</h2><p role="alert">'+escapeHtml(error.message)+'</p><button type="button" data-cancel-owned-history>Close</button>';
  }
}
async function persistOwnedCareHistoryEdit(session, note, minutes) {
  if (currentRole() !== 'admin') throw Error('Only admins can edit care history.');
  if (!localTestMode) {
    if (!supabaseClient) throw Error('Connect and sign in before saving.');
    const result=await withRemoteRequestTimeout(cuddleStayRequest(db=>db.rpc(session.recordType==='boardingDog' ? 'edit_boarding_care_history' : 'edit_owned_care_history', {p_dog_id:session.dogId,p_history_field:session.field,p_entry_index:session.index,p_expected_entry:session.expected,p_note:note,p_minutes:minutes})), 'Save care history');
    if(result.error)throw result.error;
    if(!result.data?.dog)throw Error('The save could not be confirmed. Reopen the entry before retrying.');
    return result.data;
  }
  if(session.recordType==='boardingDog')return persistLocalBoardingCareHistoryEdit(session,note,minutes);
  const dog=readRecords('ownedDog').find(d=>d.id===session.dogId);
  const entry=ownedCareHistoryEntry(dog,session.field,session.index,session.expected);
  const now=new Date().toISOString(), email=currentUser?.email || '';
  const next=correctedCareHistoryEntry(entry,note,minutes,now,email);
  let source=null;
  if(entry.sourceDailyTaskId && entry.sourceCareLogId){
    const record=readRecords('dailyTask').find(r=>r.id===entry.sourceDailyTaskId);
    const field=record?.structuredCareLogs ? 'structuredCareLogs' : 'careLogs';
    const matches=arrayValue(record?.[field]).filter(log=>log.id===entry.sourceCareLogId);
    if(matches.length!==1 || matches[0].dogId!==dog.id || matches[0].date!==entry.date || (matches[0].note || '')!==(entry.note || '') || String(matches[0].minutes || '')!==String(entry.minutes || ''))throw Error('The source care log changed or is unavailable. Refresh and reopen this entry.');
    source={...record,updatedAt:now,[field]:record[field].map(log=>log.id===entry.sourceCareLogId?correctedCareHistoryEntry(log,note,minutes,now,email):log)};
  }
  return {dog:{...dog,updatedAt:now,[session.field]:dog[session.field].map((log,i)=>i===session.index?next:log)},source};
}
async function saveOwnedCareHistoryEditor(form) {
  const session=ownedCareHistorySession;
  if(!session?.expected || session.busy || form.querySelector('[data-owned-history-confirm]')?.hidden === false)return;
  const note=form.elements.note.value;
  const minutes=session.editMinutes ? form.elements.minutes.value : null;
  const status=form.querySelector('[role="status"]');
  if(minutes!==null && minutes!=='' && (!Number.isFinite(Number(minutes)) || Number(minutes)<0)){status.textContent='Enter valid minutes.';return;}
  if(note===(session.expected.note || '') && (minutes===null || String(minutes)===String(session.expected.minutes ?? ''))){ownedCareHistoryDialog().close();return;}
  session.busy=true;form.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=true);status.textContent='Saving…';
  try{
    const saved=await persistOwnedCareHistoryEdit(session,note,minutes);
    refreshSavedCareHistory(session, saved);
    if(ownedCareHistorySession===session && form.isConnected){ownedCareHistoryDialog().close();showToast('Care history saved.');}
  }catch(error){if(ownedCareHistorySession===session && form.isConnected)status.textContent='Not saved: '+error.message;}
  finally{session.busy=false;if(ownedCareHistorySession===session && form.isConnected)form.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=false);}
}
function toggleOwnedCareHistoryDelete(form, confirming) {
  form.querySelector('[data-owned-history-actions]').hidden = confirming;
  form.querySelector('[data-owned-history-confirm]').hidden = !confirming;
  form.querySelector(confirming ? '[data-keep-owned-history]' : '[data-delete-owned-history]').focus();
}

function refreshSavedCareHistory(session, saved) {
  mergeRecords(session.recordType, saved.records || [saved.dog]);
  if (saved.source) mergeRecords('dailyTask', [saved.source]);
  if (session.recordType === 'boardingDog') {
    const current = boardingDogRecordForDisplay(session.dogId) || saved.dog;
    if (boardingEditorShowsRecord(current)) {
      renderBoardingWorkspaceCareLog(current);
      renderBoardingHistory(current);
    }
  } else {
    renderOwnedDogs();
    if (activeOwnedDog()?.id === session.dogId) {
      renderOwnedActivity(saved.dog);
      refreshOwnedWorkspace();
    }
  }
}

async function deleteOwnedCareHistoryEditor(form) {
  const session = ownedCareHistorySession;
  if (currentRole() !== 'admin' || session?.recordType !== 'ownedDog' || !session.expected || session.busy) return;
  const status = form.querySelector('[role="status"]');
  session.busy = true;
  form.querySelectorAll('button,input,textarea').forEach(element => element.disabled = true);
  status.textContent = 'Deleting…';
  try {
    const saved = localTestMode ? deleteLocalOwnedCareHistory(session) : await deleteRemoteOwnedCareHistory(session);
    try {
      refreshSavedCareHistory(session, saved);
    } catch (_) {
      showToast('Entry deleted. Refresh to update the displayed history.');
      ownedCareHistoryDialog().close();
      return;
    }
    ownedCareHistoryDialog().close();
    showToast('Care entry deleted.');
    if (session.field === 'bathHistory' && typeof syncOwnedDogBathTask === 'function') {
      syncOwnedDogBathTask(saved.dog).catch(() => showToast('Entry deleted. The bath reminder could not refresh.'));
    }
  } catch (error) {
    status.textContent = error.message;
  } finally {
    session.busy = false;
    form.querySelectorAll('button,input,textarea').forEach(element => element.disabled = false);
  }
}

async function deleteRemoteOwnedCareHistory(session) {
  if (!supabaseClient) throw Error('Connect and sign in before deleting care history.');
  const result = await withRemoteRequestTimeout(cuddleStayRequest(db => db.rpc('delete_owned_care_history', {
    p_dog_id: session.dogId,
    p_history_field: session.field,
    p_entry_index: session.index,
    p_expected_entry: session.expected,
    p_expected_count: session.historyCount,
  })), 'Delete care history');
  if (result.error) throw result.error;
  if (!result.data?.dog) throw Error('The deletion could not be confirmed. Reopen history before trying again.');
  return result.data;
}

function deleteLocalOwnedCareHistory(session) {
  const dog = readRecords('ownedDog').find(record => record.id === session.dogId);
  const entry = ownedCareHistoryEntry(dog, session.field, session.index, session.expected);
  if (dog[session.field].length !== session.historyCount) throw Error('Care history changed. Close and reopen the entry before deleting.');
  const remaining = dog[session.field].filter((_, index) => index !== session.index);
  const stamp = new Date().toISOString();
  const updated = {...dog, [session.field]:remaining, updatedAt:stamp};
  const fields = {
    exerciseLogs:['lastExerciseDate','lastExerciseUpdatedFromDailyTaskId'],
    trainingLogs:['lastTrainingDate','lastTrainingUpdatedFromDailyTaskId'],
    bathHistory:['lastBath','bathUpdatedFromDailyTaskId','nextBath'],
    heatHistory:['lastHeat','heatUpdatedFromDailyTaskId'],
  }[session.field];
  if (fields && entry.date && entry.date === updated[fields[0]]) {
    const [last, sourceField, next] = fields;
    const latestDate = latestLogDate(remaining);
    const latest = remaining.find(item => item.date === latestDate);
    updated[last] = latestDate;
    updated[sourceField] = latest?.sourceDailyTaskId || '';
    if (session.field === 'bathHistory') updated.bathUpdatedFromDailyTaskDate = updated[sourceField] ? latestDate : '';
    if (next && latestDate !== entry.date) updated[next] = nextBathFromFrequency(latestDate, dog.bathIntervalDays);
  }
  if (session.field === 'heatHistory') {
    const heat = ownedDogHeatCycleEstimate(updated);
    updated.heatCycleLengthDays = heat.cycleLengthDays;
    updated.nextHeat = heat.nextHeat;
  }
  const sourceId = entry.sourceDailyTaskId;
  const logId = entry.sourceCareLogId;
  if (Boolean(sourceId) !== Boolean(logId)) throw Error('This entry has an incomplete daily care link.');
  if (!sourceId || remaining.some(item => item.sourceDailyTaskId === sourceId && item.sourceCareLogId === logId)) {
    return {dog:updated};
  }
  const daily = readRecords('dailyTask').find(record => record.id === sourceId);
  if (!daily) throw Error('The linked daily care record is unavailable.');
  const source = {...daily, updatedAt:stamp};
  let found = false;
  for (const field of ['structuredCareLogs','careLogs']) {
    const matches = arrayValue(daily[field]).filter(log => log.id === logId);
    if (!matches.length) continue;
    const [log] = matches;
    if (matches.length !== 1 || log.dogId !== dog.id || (log.date || daily.date) !== entry.date
      || (log.note || '') !== (entry.note || '') || String(log.minutes || '') !== String(entry.minutes || '')) {
      throw Error('The linked daily care entry changed. Refresh and reopen.');
    }
    found = true;
    source[field] = daily[field].filter(item => item.id !== logId);
  }
  if (!found && session.field === 'bathHistory' && logId === 'legacy-bath-' + dog.id
    && daily.date === entry.date && arrayValue(daily.dogsBathedIds).includes(dog.id)) {
    source.dogsBathedIds = daily.dogsBathedIds.filter(id => id !== dog.id);
    found = true;
  }
  if (!found) throw Error('The linked daily care entry is unavailable.');
  const logs = arrayValue(source.structuredCareLogs || source.careLogs);
  source.careSummary = {
    total:logs.length, dogsLogged:new Set(logs.map(log => log.dogId).filter(Boolean)).size,
    alerts:logs.filter(log => /heat|medical|behavior/i.test(log.careType || log.category || '')).length,
  };
  return {dog:updated, source};
}

document.addEventListener('click', event => {
  const remove = event.target.closest('[data-action="remove-owned-log"]');
  if (!remove) return;
  // Timeline and Recent history use the same confirmed, exact-entry deletion.
  event.preventDefault();
  event.stopPropagation();
  const edit = remove.closest('.record-card')?.querySelector('[data-edit-owned-history]');
  if (edit) openOwnedCareHistoryEditor(edit.dataset.dogId, edit.dataset.field, Number(edit.dataset.index), JSON.parse(edit.dataset.historyExpected), 'ownedDog', true);
}, true);

document.addEventListener('click',event=>{
  const edit=event.target.closest('[data-edit-owned-history]');
  if(edit){event.preventDefault();openOwnedCareHistoryEditor(edit.dataset.dogId,edit.dataset.field,Number(edit.dataset.index),JSON.parse(edit.dataset.historyExpected),edit.dataset.recordType || 'ownedDog');}
  if(event.target.closest('[data-cancel-owned-history]') && !ownedCareHistorySession?.busy)ownedCareHistoryDialog().close();
  const form = event.target.closest('#ownedCareHistoryEditForm');
  if (!form || ownedCareHistorySession?.busy) return;
  if (event.target.closest('[data-delete-owned-history]')) toggleOwnedCareHistoryDelete(form, true);
  if (event.target.closest('[data-keep-owned-history]')) toggleOwnedCareHistoryDelete(form, false);
  if (event.target.closest('[data-confirm-owned-history-delete]')) deleteOwnedCareHistoryEditor(form);
});
document.addEventListener('submit',event=>{if(event.target.id==='ownedCareHistoryEditForm'){event.preventDefault();saveOwnedCareHistoryEditor(event.target);}});

function boardingCareHistoryEditButtonHtml(record, log) {
  if(currentRole()!=='admin')return '';
  const ids=new Set([record.id,...arrayValue(record.sourceRecordIds),...arrayValue(record.duplicateProfileIds)]);
  for(const source of readRecords('boardingDog').filter(r=>ids.has(r.id) && !r.removed)) {
    const index=arrayValue(source.careLogs).findIndex(entry=>careHistoryEqual(entry,log));
    if(index>=0)return '<button type="button" class="secondary-button" data-edit-owned-history data-record-type="boardingDog" data-dog-id="'+escapeHtml(source.id)+'" data-field="careLogs" data-index="'+index+'" data-history-expected="'+escapeHtml(JSON.stringify(log))+'">Edit</button>';
  }
  return '';
}
function persistLocalBoardingCareHistoryEdit(session,note,minutes) {
  const dog=readRecords('boardingDog').find(d=>d.id===session.dogId);
  const entry=ownedCareHistoryEntry(dog,'careLogs',session.index,session.expected);
  const stamp=new Date().toISOString(),email=currentUser?.email || '';
  const records=[];
  for(const source of readRecords('boardingDog').filter(r=>!r.removed)) {
    const indexes=arrayValue(source.careLogs).map((e,i)=>({e,i})).filter(({e,i})=>entry.id ? e.id===entry.id : source.id===dog.id && i===session.index);
    if(!indexes.length)continue;
    if(indexes.length!==1 || indexes.some(({e})=>!careHistoryEqual(boardingCareComparable(e),boardingCareComparable(entry))))throw Error('A linked boarding care entry changed. Refresh and reopen.');
    records.push({...source,updatedAt:stamp,careLogs:source.careLogs.map((e,i)=>i===indexes[0].i?correctedCareHistoryEntry(e,note,minutes,stamp,email):e)});
  }
  return {dog:records.find(r=>r.id===dog.id),records};
}
function boardingCareComparable(entry) {
  const copy={...entry};for(const key of ['dogId','dogName','stayId'])delete copy[key];return copy;
}
