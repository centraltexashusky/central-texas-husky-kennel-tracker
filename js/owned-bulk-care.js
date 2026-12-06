/* Batch entry for vaccinations and preventive care in Our Dogs. */
var ownedVaccineSession = null;
var ownedBulkVaccineLabels = {
  rabiesDate:'Rabies', dhppDate:'DHPP', bordetellaDate:'Bordetella',
  leptospirosisDate:'Leptospirosis', heartwormDate:'Heartworm prevention',
};
var ownedBulkVaccineDue = {
  rabiesDate:'nextRabiesDate', dhppDate:'nextDhppDate', bordetellaDate:'nextBordetellaDate',
  leptospirosisDate:'nextLeptospirosisDate', heartwormDate:'nextHeartwormDate',
};

function canRecordOwnedVaccines() {
  return ['admin','staff','helper'].includes(currentRole()) && canWriteRemoteRecordType('ownedDog');
}

async function freshOwnedBulkVaccineDogs() {
  if (!canRecordOwnedVaccines()) throw Error('Your account cannot update Our Dogs care records.');
  if (localTestMode) return activeOwnedDogRecords();
  if (!supabaseClient) throw Error('Connect and sign in before recording vaccinations.');
  const rows = await withRemoteRequestTimeout(fetchRemoteRecordRowsForType('ownedDog'), 'Load current dog records');
  const dogs = rows.filter(row => row.type === 'ownedDog' && row.payload && !row.payload.removed)
    .map(row => ({...row.payload,id:row.id,type:'ownedDog',updatedAt:row.updated_at || row.payload.updatedAt}));
  mergeRecords('ownedDog', dogs);
  return dogs.filter(dog => !ownedDogIsArchived(dog));
}

function ownedBulkVaccineChecks(selected, dogName = '') {
  return Object.entries(ownedBulkVaccineLabels).map(([field,label]) => `<label>
    <input type="checkbox" data-bulk-vaccine="${field}" ${selected.has(field) ? 'checked' : ''}
      ${dogName ? `aria-label="${escapeHtml(label + ' for ' + dogName)}"` : ''} />
    ${escapeHtml(label)}
  </label>`).join('');
}

function ownedBulkVaccineAssignments(session) {
  return [...session.selected].map(id => [id,[...(session.overrides.get(id) || session.shared)]]);
}

function renderOwnedBulkVaccineList(form) {
  const session = ownedVaccineSession;
  const list = form.querySelector('#ownedVaccineList');
  const open = new Set([...list.querySelectorAll('details[open]')].map(details => details.parentElement.dataset.vaccineDog));
  const search = form.elements.dogSearch.value.trim().toLowerCase();
  const matches = session.dogs.filter(dog => ownedDogDisplayName(dog).toLowerCase().includes(search));
  const visible = matches.slice(0,session.limit);
  list.innerHTML = visible.map(dog => {
    const id = escapeHtml(dog.id);
    const name = ownedDogDisplayName(dog);
    const selected = session.selected.has(dog.id);
    const customized = session.overrides.has(dog.id);
    const vaccines = session.overrides.get(dog.id) || session.shared;
    const summary = [...vaccines].map(field => ownedBulkVaccineLabels[field]).join(', ');
    const last = [...vaccines].map(field => ownedBulkVaccineLabels[field] + ' ' + (formatDateOnly(dog[field]) || 'not recorded')).join(' · ');
    return `<div class="owned-vaccine-dog" data-vaccine-dog="${id}">
      <label class="owned-heartworm-row">
        <input type="checkbox" data-vaccine-select-dog ${selected ? 'checked' : ''} />
        <strong>${escapeHtml(name)}</strong>
      </label>
      ${selected ? `<details ${open.has(dog.id) ? 'open' : ''}>
        <summary aria-label="${escapeHtml('Vaccines for ' + name)}">${escapeHtml(summary || 'Choose vaccines')}${customized ? ' · Customized' : ''}</summary>
        <div class="owned-vaccine-options">${ownedBulkVaccineChecks(vaccines,name)}</div>
        ${last ? `<p class="section-help-text">Last recorded · ${escapeHtml(last)}</p>` : ''}
        ${customized ? '<button type="button" class="secondary-button" data-vaccine-use-shared>Use shared selection</button>' : ''}
      </details>` : ''}
    </div>`;
  }).join('') || '<p>No matching dogs.</p>';
  form.querySelector('#ownedVaccineMore').hidden = visible.length >= matches.length;
  const assignments = ownedBulkVaccineAssignments(session);
  const count = assignments.reduce((total,[,vaccines]) => total + vaccines.length,0);
  const incomplete = assignments.some(([,vaccines]) => !vaccines.length);
  form.querySelector('#ownedVaccineCount').textContent = `${assignments.length} dogs selected · ${count} total entries`;
  form.querySelector('#ownedVaccineSelectionHelp').textContent = incomplete
    ? 'Choose at least one vaccination or prevention for every selected dog.'
    : search ? 'Selections are kept when you search.' : '';
  const submit = form.querySelector('#ownedVaccineSave');
  submit.disabled = session.busy || !count || incomplete;
  submit.textContent = session.busy ? 'Saving…' : count ? `Record ${count} ${count === 1 ? 'entry' : 'entries'}` : 'Record vaccinations';
}

async function openOwnedVaccineBulk() {
  if (ownedVaccineSession?.busy) return;
  if (!canRecordOwnedVaccines()) return showToast('Your account cannot update Our Dogs care records.');
  const session = {dogs:[],selected:new Set(),shared:new Set(),overrides:new Map(),limit:50,busy:false};
  ownedVaccineSession = session;
  showDetailDialog('Bulk Vaccinations', '<p role="status">Loading current dog records…</p>');
  try {
    session.dogs = (await freshOwnedBulkVaccineDogs()).sort((a,b) => ownedDogDisplayName(a).localeCompare(ownedDogDisplayName(b)));
    if (ownedVaccineSession !== session || !document.getElementById('detailDialog').open) return;
    showDetailDialog('Bulk Vaccinations', `<form id="ownedVaccineForm" class="owned-heartworm-form">
      <div class="owned-heartworm-fields">
        <label>Date given<input type="date" name="date" required max="${todayDate()}" value="${todayDate()}" /></label>
        <label>Note (optional)<input type="text" name="note" maxlength="500" placeholder="Product, lot number, or appointment" /></label>
      </div>
      <fieldset class="owned-vaccine-fieldset">
        <legend>Vaccines and prevention</legend>
        <p class="section-help-text">Applies to selected dogs. Open a dog’s selection to make changes for that dog.</p>
        <div class="owned-vaccine-options" data-vaccine-shared>${ownedBulkVaccineChecks(session.shared)}</div>
      </fieldset>
      <details class="owned-vaccine-due">
        <summary>Next due dates (optional)</summary>
        <div class="owned-vaccine-due-grid">
          ${Object.keys(ownedBulkVaccineDue).map(field => `<label>${ownedBulkVaccineLabels[field]} due<input type="date" name="${ownedBulkVaccineDue[field]}" /></label>`).join('')}
        </div>
        <p class="section-help-text">Next due dates apply to newly recorded doses. Backdated entries keep newer dates and reminders.</p>
      </details>
      <div class="owned-heartworm-selection">
        <strong id="ownedVaccineCount" aria-live="polite"></strong>
        <div><button type="button" class="secondary-button" data-vaccine-select="all">Select all dogs</button>
        <button type="button" class="secondary-button" data-vaccine-select="none">Clear selection</button></div>
      </div>
      <label>Find a dog<input type="search" name="dogSearch" placeholder="Search dog name" /></label>
      <div id="ownedVaccineList" class="owned-heartworm-list" aria-label="Dogs to update"></div>
      <button type="button" class="secondary-button" id="ownedVaccineMore" hidden>Show 50 more</button>
      <p id="ownedVaccineSelectionHelp" class="section-help-text"></p>
      <p id="ownedVaccineStatus" role="status" aria-live="polite"></p>
      <div class="owned-heartworm-footer">
        <button type="submit" id="ownedVaccineSave" disabled>Record vaccinations</button>
        <button type="button" class="secondary-button" data-vaccine-close>Cancel</button>
      </div>
    </form>`);
    renderOwnedBulkVaccineList(document.getElementById('ownedVaccineForm'));
  } catch (error) {
    if (ownedVaccineSession === session && document.getElementById('detailDialog').open) {
      showDetailDialog('Vaccination records unavailable', `<p>${escapeHtml(error.message)}</p>`);
    }
  }
}

function ownedBulkVaccineDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value;
}

function recordLocalOwnedVaccines(assignments, date, dueDates, note) {
  const dogs = [];
  let recorded = 0;
  let alreadyRecorded = 0;
  const records = new Map(readRecords('ownedDog').map(dog => [dog.id,dog]));
  const definitions = new Map(ownedDogMedicalHistoryFields.map(rule => [rule.field,rule]));
  for (const [id, fields] of assignments) {
    const dog = records.get(id);
    if (!dog || dog.removed || ownedDogIsArchived(dog)) throw Error('A selected dog is no longer available.');
    const history = arrayValue(dog.careNotesHistory);
    const updated = {...dog};
    const entries = [];
    for (const field of fields) {
      const {type} = definitions.get(field);
      const last = dateOnly(dog[field]);
      if (last === date || ownedDogMedicalHistoryEntryExists(history,field,type,date)) {
        alreadyRecorded++;
        continue;
      }
      if (!last || last < date) {
        updated[field] = date;
        const dueField = ownedBulkVaccineDue[field];
        if (dueField && (dueDates[field] || (dog[dueField] && dog[dueField] <= date))) updated[dueField] = dueDates[field] || '';
      }
      entries.push({id:uid('care-log'),type,date,minutes:'',note:type + ' recorded in bulk.' + (note ? ' ' + note : ''),
        mediaItems:[],completedBy:currentUser?.name || 'Staff',createdAt:new Date().toISOString(),
        source:'owned-bulk-vaccinations',sourceField:field});
      recorded++;
    }
    dogs.push(entries.length ? {...updated,updatedAt:new Date().toISOString(),careNotesHistory:[...entries,...history]} : dog);
  }
  return {dogs,recorded,alreadyRecorded};
}

async function saveOwnedVaccineBulk(form) {
  const session = ownedVaccineSession;
  if (!session || session.busy || !canRecordOwnedVaccines()) return;
  const assignments = ownedBulkVaccineAssignments(session);
  if (!assignments.length || assignments.some(([,fields]) => !fields.length)) return;
  const date = form.elements.date.value;
  const status = form.querySelector('#ownedVaccineStatus');
  if (!ownedBulkVaccineDate(date) || date > todayDate()) {
    status.textContent = 'Choose a valid date on or before today.';
    return;
  }
  const used = new Set(assignments.flatMap(([,fields]) => fields));
  const dueDates = Object.fromEntries(Object.entries(ownedBulkVaccineDue)
    .filter(([field,input]) => used.has(field) && form.elements[input].value)
    .map(([field,input]) => [field,form.elements[input].value]));
  if (Object.values(dueDates).some(due => !ownedBulkVaccineDate(due) || due <= date)) {
    form.querySelector('.owned-vaccine-due').open = true;
    status.textContent = 'Next due dates must be after the date given.';
    return;
  }
  const note = form.elements.note.value.trim();
  session.busy = true;
  const close = document.getElementById('closeDetailDialog');
  close.disabled = true;
  const controls = form.querySelectorAll('input,button');
  controls.forEach(control => {control.disabled = true;});
  form.querySelector('#ownedVaccineSave').textContent = 'Saving…';
  let recorded = 0;
  let alreadyRecorded = 0;
  let processed = 0;
  try {
    for (let i = 0; i < assignments.length; i += 40) {
      const batch = assignments.slice(i,i + 40);
      status.textContent = `Saving ${Math.min(i + 40,assignments.length)} of ${assignments.length} dogs…`;
      let saved;
      if (localTestMode) saved = recordLocalOwnedVaccines(batch,date,dueDates,note);
      else {
        if (!supabaseClient) throw Error('Connect and sign in before recording vaccinations.');
        const result = await withRemoteRequestTimeout(cuddleStayRequest(db => db.rpc('record_owned_vaccinations_bulk', {
          p_given_on:date,p_assignments:Object.fromEntries(batch),p_due_dates:dueDates,p_note:note,
        })), 'Record vaccinations');
        if (result.error) throw result.error;
        saved = result.data;
      }
      if (!Array.isArray(saved?.dogs) || batch.some(([id]) => !saved.dogs.some(dog => dog.id === id))) {
        throw Error('The save could not be confirmed. Retry to verify.');
      }
      recorded += saved.recorded;
      alreadyRecorded += saved.alreadyRecorded;
      processed += batch.length;
      for (const [id] of batch) {
        session.selected.delete(id);
        session.overrides.delete(id);
      }
      const byId = new Map(saved.dogs.map(dog => [dog.id,dog]));
      session.dogs = session.dogs.map(dog => byId.get(dog.id) || dog);
      mergeRecords('ownedDog',saved.dogs);
    }
    status.textContent = `${recorded} recorded${alreadyRecorded ? ` · ${alreadyRecorded} already recorded` : ''} across ${processed} ${processed === 1 ? 'dog' : 'dogs'}.`;
    form.querySelector('[data-vaccine-close]').textContent = 'Done';
  } catch (error) {
    status.textContent = `${processed ? `${processed} dogs completed. ` : ''}${error.message || 'The save could not be confirmed.'} Remaining selections are kept.`;
  } finally {
    session.busy = false;
    close.disabled = false;
    controls.forEach(control => {control.disabled = false;});
    renderOwnedBulkVaccineList(form);
    if (activePageId() === 'ourDogsPage') renderOwnedDogs();
  }
}

document.addEventListener('click',event => {
  if (event.target.closest('#bulkOwnedHeartwormButton')) {openOwnedVaccineBulk();return;}
  const form = event.target.closest('#ownedVaccineForm');
  const session = ownedVaccineSession;
  if (!form || !session || session.busy) return;
  const select = event.target.closest('[data-vaccine-select]');
  if (select) {
    session.selected = select.dataset.vaccineSelect === 'all' ? new Set(session.dogs.map(dog => dog.id)) : new Set();
    renderOwnedBulkVaccineList(form);
  }
  const reset = event.target.closest('[data-vaccine-use-shared]');
  if (reset) {
    const dogId = reset.closest('[data-vaccine-dog]').dataset.vaccineDog;
    session.overrides.delete(dogId);
    renderOwnedBulkVaccineList(form);
    [...form.querySelectorAll('[data-vaccine-dog]')].find(row => row.dataset.vaccineDog === dogId)?.querySelector('summary')?.focus();
  }
  if (event.target.closest('#ownedVaccineMore')) {session.limit += 50;renderOwnedBulkVaccineList(form);}
  if (event.target.closest('[data-vaccine-close]')) document.getElementById('closeDetailDialog').click();
});
document.addEventListener('input',event => {
  if (event.target.name === 'dogSearch' && event.target.form?.id === 'ownedVaccineForm') {
    ownedVaccineSession.limit = 50;
    renderOwnedBulkVaccineList(event.target.form);
  }
});
document.addEventListener('change',event => {
  const input = event.target;
  const form = input.form;
  const session = ownedVaccineSession;
  if (form?.id !== 'ownedVaccineForm' || !session || session.busy) return;
  const dogId = input.closest('[data-vaccine-dog]')?.dataset.vaccineDog;
  const field = input.dataset.bulkVaccine;
  if (input.hasAttribute('data-vaccine-select-dog')) {
    if (input.checked) session.selected.add(dogId); else session.selected.delete(dogId);
  } else if (field) {
    const vaccines = dogId ? new Set(session.overrides.get(dogId) || session.shared) : session.shared;
    if (input.checked) vaccines.add(field); else vaccines.delete(field);
    if (dogId) session.overrides.set(dogId,vaccines);
  } else return;
  renderOwnedBulkVaccineList(form);
  if (dogId) {
    const row = [...form.querySelectorAll('[data-vaccine-dog]')].find(item => item.dataset.vaccineDog === dogId);
    row?.querySelector(field ? `[data-bulk-vaccine="${field}"]` : '[data-vaccine-select-dog]')?.focus({preventScroll:true});
  }
});
document.addEventListener('submit',event => {
  if (event.target.id !== 'ownedVaccineForm') return;
  event.preventDefault();
  saveOwnedVaccineBulk(event.target);
});
document.addEventListener('cancel',event => {
  if (event.target.id === 'detailDialog' && ownedVaccineSession?.busy) {
    event.preventDefault();event.stopImmediatePropagation();
  }
},true);
