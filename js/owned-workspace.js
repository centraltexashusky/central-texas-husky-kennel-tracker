/* Our Dogs presentation only. All writes use the existing profile and care forms. */
var ownedWorkspaceMode = 'edit';
var ownedWorkspaceHistoryLimit = 30;
var ownedWorkspaceMedicalQuery = '';

function ownedWorkspaceIcon(name) {
  const paths = {
    Pedigree: '<rect x="9" y="2" width="6" height="5"/><rect x="2" y="17" width="6" height="5"/><rect x="16" y="17" width="6" height="5"/><path d="M12 7v5M5 17v-5h14v5"/>',
    Overview: '<path d="M3 10l9-7 9 7v10H3zM9 20v-7h6v7"/>',
    Exercise: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    Training: '<path d="M5 4h14v17l-7-4-7 4zM9 9h6M9 12h4"/>',
    Baths: '<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M6 20v2M18 20v2"/>',
    'Heat Cycle': '<path d="M20 7a9 9 0 1 0 1 9M20 2v5h-5M12 7v5l3 2"/>',
    'Medical / Care Notes': '<path d="M4 4h16v16H4zM12 8v8M8 12h8"/>',
    'Weight History': '<path d="M4 19h16M5 16l5-5 4 2 5-7"/><circle cx="19" cy="6" r="1"/>',
    Files: '<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h6"/>',
    Registration: '<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h6"/>',
    Timeline: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>'
  };
  return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.Overview) + '</svg>';
}

function ownedWorkspacePhoto(dog) {
  const name = ownedDogDisplayName(dog) || 'Dog';
  const src = profilePhotoDirectSource(dog);
  // The existing photo hydrator defers off-screen work. Native lazy loading on a
  // hidden image can deadlock its load event and prevent the hydrator revealing it.
  return `<span class="owned-roster-photo"${profilePhotoAccessAttrs(dog, 'ownedDog')}><img${src ? ` src="${escapeHtml(src)}"` : ' hidden'} alt="" /><span data-profile-photo-initials${src ? ' hidden' : ''}>${escapeHtml(avatarText(name))}</span></span>`;
}

function ownedWorkspaceNextCare(dog) {
  return [dog.nextBath && `Bath · ${dog.nextBath}`, dog.nextTrainingDate && `Training · ${dog.nextTrainingDate}`].filter(Boolean).join(' / ') || 'See care routines';
}

function ownedWorkspaceCareFilter() {
  return typeof ownedDogCareFilter === 'string' ? ownedDogCareFilter : 'All';
}

function ownedWorkspaceColumns(general) {
  const titles = {Vaccine:'Vaccination review', 'Heat Watch':'Heat watch', 'Training Due':'Training plan & recent session', 'Exercise Due':'Exercise plan & recent activity', 'Bath Due':'Bath routine & last bath', 'Special Care':'Current special care'};
  if (ownedWorkspaceCareFilter() === "Archived") return [{key:"callName",label:"Dog"}, {key:"archivedAt",label:"Archived on"}];
  const title = titles[ownedWorkspaceCareFilter()];
  return title ? [{key:'callName',label:'Dog'}, {key:'careFocus',label:title}] : general;
}

function ownedWorkspaceCareFacts(items) {
  return '<dl class="owned-focus-facts">' + items.map(([label,value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value || 'Not recorded')}</dd></div>`).join('') + '</dl>';
}

function ownedWorkspaceCareEntryMeta(log) {
  return typeof careLogEntryMetadataText === 'function' ? careLogEntryMetadataText(log) : '';
}

function ownedWorkspaceCareFocus(record) {
  const filter = ownedWorkspaceCareFilter();
  if (!['Vaccine','Heat Watch','Training Due','Exercise Due','Bath Due','Special Care'].includes(filter)) return '';
  const dog = normalizeOwnedDogCare(record);
  const today = todayDate();
  if (filter === 'Special Care') {
    const logs = ownedDogActivityLogs(dog).filter(log => log.group === 'Medical/Care' && dateOnly(log.date || log.loggedAt) <= today).slice(0,2);
    return `<p class="owned-care-warning owned-care-note">${escapeHtml(ownedDogCareAlertNotes(dog) || 'No specific care instructions saved — review this profile.')}</p>` + ownedWorkspaceCareFacts([
      ['Care status',dog.careStatus || 'Special care instructions on file'],
      ...logs.map((log,index) => [index ? 'Previous care note' : 'Latest care note',[log.date || dateOnly(log.loggedAt),log.note || 'No note recorded',log.completedBy,ownedWorkspaceCareEntryMeta(log)].filter(Boolean).join(' · ')])
    ]) + (logs.length ? '' : '<p>No medical / behavior notes recorded.</p>');
  }
  if (filter === 'Bath Due') {
    const log = ownedDogActivityLogs(dog).find(log => log.group === 'Bath' && dateOnly(log.date || log.loggedAt) <= today);
    const days = dog.nextBath ? daysBetweenDates(today,dog.nextBath) : null;
    return ownedWorkspaceCareFacts([
      ['Next bath',dog.nextBath ? `${dog.nextBath}${days < 0 ? ` · ${-days} days overdue` : days === 0 ? ' · Due today' : ''}` : 'Date needs review'],
      ['Last bath',dog.lastBath],['Bath routine',dog.bathRoutine],['Products / shampoo',dog.bathProducts],
      ['Frequency',dog.bathIntervalDays > 0 ? `Every ${dog.bathIntervalDays} days` : 'No recurring reminder'],
      ['Latest bath note',log ? [log.date || dateOnly(log.loggedAt),log.note || 'No note recorded',log.completedBy,ownedWorkspaceCareEntryMeta(log)].filter(Boolean).join(' · ') : 'No bath log recorded']
    ]);
  }
  if (filter === 'Vaccine') {
    return '<div class="owned-vaccine-review">' + ownedLoggedVaccinationConfig.map((config,index) => {
      const last = dateOnly(dog[config.field]);
      const due = dateOnly(dog[ownedHealthDueConfig[index].field]);
      const days = due ? daysBetweenDates(today,due) : null;
      const invalidOrder = last && due && due < last;
      const futureGiven = last && last > today;
      const missing = !last || !due || days === null || invalidOrder || futureGiven;
      const tone = missing || days < 0 ? 'attention' : days <= 30 ? 'soon' : 'current';
      const status = !last ? 'Administration date missing' : futureGiven ? 'Given date is in the future — review' : invalidOrder ? 'Renewal is before given date — review' : !due || days === null ? 'Renewal date needs review' : days < 0 ? `Overdue by ${-days} days` : days === 0 ? 'Due today' : days <= 30 ? `Due in ${days} days` : 'Current';
      return `<section class="owned-vaccine-item"><strong>${escapeHtml(config.label)}</strong><span class="owned-focus-status is-${tone}">${escapeHtml(status)}</span><small>Last given: ${escapeHtml(last || 'Not recorded')} · Next due: ${escapeHtml(due || 'Not recorded')}</small></section>`;
    }).join('') + '</div>';
  }
  if (filter === 'Heat Watch') {
    const heat = ownedDogHeatStatus(dog,today);
    const elapsed = dog.lastHeat ? daysBetweenDates(dog.lastHeat,today) : null;
    const confirmed = String(dog.heatCycleStatus || '').toLowerCase() === 'in heat';
    const status = confirmed ? 'Recorded as in heat' : heat.inHeat ? 'Recent heat start — confirm current status' : heat.overdue ? 'Estimated date passed — review' : heat.expectedSoon ? 'Coming up — estimated' : 'Heat dates need review';
    const since = elapsed === null ? 'Start date needed' : elapsed < 0 ? 'Start date is in the future — review' : `${elapsed} days since start (day ${elapsed + 1})`;
    return `<span class="owned-focus-status is-${confirmed ? 'attention' : 'soon'}">${escapeHtml(status)}</span>` + ownedWorkspaceCareFacts([
      ['Recorded start',dog.lastHeat],['Cycle timing',since],['Estimated next heat',dog.nextHeat],['Saved notes',dog.heatCycleNotes || dog.heatCycle]
    ]);
  }
  const training = filter === 'Training Due';
  const logs = (training ? dog.trainingLogs : dog.exerciseLogs).filter(log => dateOnly(log.date || log.loggedAt) && dateOnly(log.date || log.loggedAt) <= today).slice().sort((a,b) => String(b.date || b.loggedAt).localeCompare(String(a.date || a.loggedAt)));
  const last = logs[0];
  const lastDate = training ? dog.lastTrainingDate : dog.lastExerciseDate;
  const frequency = training ? dog.trainingFrequencyDays : dog.exerciseFrequencyDays;
  const due = training && dog.nextTrainingDate ? dog.nextTrainingDate : lastDate && frequency > 0 ? addDays(lastDate,frequency) : '';
  const days = due ? daysBetweenDates(today,due) : null;
  const next = due ? `${due}${days === null ? '' : days < 0 ? ` · ${-days} days overdue` : days === 0 ? ' · Due today' : ` · In ${days} days`}` : 'No last session date — review routine';
  const session = last ? [last.date || dateOnly(last.loggedAt),last.type,last.minutes ? `${last.minutes} minutes` : '',last.completedBy,ownedWorkspaceCareEntryMeta(last)].filter(Boolean).join(' · ') : lastDate ? `${lastDate} · Session details not recorded` : 'No completed session recorded';
  return ownedWorkspaceCareFacts([
    ['Work on next — saved plan',training ? [dog.trainingRoutine,dog.trainingGoals].filter(Boolean).join(' · ') : dog.exerciseRoutine],
    ['Next scheduled / due',next],['Most recent completed session',session],
    ['Last session notes',last?.note],['Current instructions',training ? dog.trainingSessionNotes : dog.exerciseNotes]
  ]);
}

function renderOwnedWorkspaceCareIntro() {
  const filter = ownedWorkspaceCareFilter();
  const text = {
    All:'General care at a glance. Show five more dogs when you need them.',
    Archived:'Open a profile to review its history or restore it to active care.',
    Vaccine:'Review missing dates, overdue vaccines, and vaccines due within 30 days. Dates come from saved records; confirm the schedule with your veterinarian.',
    'Heat Watch':'Recorded heat status, days since start, and estimated upcoming cycles. Estimates are not confirmation; missing dates are included for review.',
    'Training Due':'Use the saved routine, goals, and last completed session to plan the next training session.',
    'Exercise Due':'Review the saved exercise routine, current instructions, and most recent completed activity.',
    'Bath Due':'Bath dates, saved routine and products, and the latest bath note. Open View for the full bath history.',
    'Special Care':'Current care instructions and the two most recent medical / behavior notes. Routine exercise, training, and bath logs stay in the dog profile.'
  }[filter];
  let panel = document.getElementById('ownedCareViewIntro');
  if (!panel) {
    panel = document.createElement('p'); panel.id = 'ownedCareViewIntro';
    document.getElementById('ownedDogCareFilters').after(panel);
  }
  panel.textContent = text || ''; panel.hidden = !text;
  const focused = ['Vaccine','Heat Watch','Training Due','Exercise Due','Bath Due','Special Care','Archived'].includes(filter);
  document.getElementById('ownedDogTable')?.classList.toggle('owned-focus-table',focused);
  const columns = document.getElementById('ownedColumnsButton');
  if (columns) columns.hidden = focused;
  if (focused) document.getElementById('ownedDogColumnManager').hidden = true;
}

function ownedWorkspaceAge(birth, today) {
  if (birth > today) return 'Age unavailable';

  const year = today.getUTCFullYear();
  const month = today.getUTCMonth();
  const lastDayOfMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const anniversaryDay = Math.min(birth.getUTCDate(), lastDayOfMonth);
  const months = (year - birth.getUTCFullYear()) * 12 + month - birth.getUTCMonth()
    - Number(today.getUTCDate() < anniversaryDay);
  if (months === 0) {
    const days = (today - birth) / 86400000;
    return days === 0 ? 'Born today' : days + (days === 1 ? ' day old' : ' days old');
  }

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const parts = [];
  if (years) parts.push(years + (years === 1 ? ' year' : ' years'));
  if (remainingMonths) parts.push(remainingMonths + (remainingMonths === 1 ? ' month' : ' months'));
  return parts.join(', ') + ' old';
}

function ownedWorkspaceBirthDetails(dog) {
  const date = String(dog.dateOfBirth || dog.birthday || '').trim().split('T')[0];
  const birth = new Date(date + 'T00:00:00Z');
  if (!Number.isFinite(birth.getTime()) || birth.toISOString().slice(0, 10) !== date) {
    return 'DOB not recorded';
  }

  const today = new Date(todayDate() + 'T00:00:00Z');
  return `DOB <time datetime="${date}">${escapeHtml(formatDateOnly(date))}</time> · ${ownedWorkspaceAge(birth, today)}`;
}

function ownedWorkspaceIdentity(dog, sexFallback = '') {
  return `<div class="owned-roster-identity">${ownedWorkspacePhoto(dog)}<div>
    <strong>${escapeHtml(ownedDogDisplayName(dog))}</strong><small>${escapeHtml(dog.sex || sexFallback)}</small>
    <small class="owned-roster-birth-details">${ownedWorkspaceBirthDetails(dog)}</small>
  </div></div>`;
}

function ownedWorkspaceCell(column, dog) {
  if (column.key === 'careFocus') return ownedWorkspaceCareFocus(dog);
  if (column.key === 'archivedAt') return escapeHtml(formatDateOnly(dog.ownedArchive?.archivedAt));
  if (column.key === 'callName') return ownedWorkspaceIdentity(dog, 'Sex not set');
  if (column.key === 'careStatus') return ownedDogCareTagsHtml(dog);
  if (column.key === 'nextCare') return escapeHtml(ownedWorkspaceNextCare(dog));
  return escapeHtml(column.value(dog) || '—');
}

function ownedWorkspaceMobileCard(dog) {
  if (ownedDogIsArchived(dog)) {
    return `<article class="owned-modern-card" data-id="${escapeHtml(dog.id)}">
      ${ownedWorkspaceIdentity(dog)}
      <p>Archived ${escapeHtml(formatDateOnly(dog.ownedArchive.archivedAt))}</p>
      <div class="owned-card-actions"><button type="button" class="secondary-button" data-action="view-owned" data-id="${escapeHtml(dog.id)}">View</button></div>
    </article>`;
  }
  const focus = ownedWorkspaceCareFocus(dog);
  return `<article class="owned-modern-card" data-id="${escapeHtml(dog.id)}">
    ${ownedWorkspaceIdentity(dog)}
    ${focus || ownedDogCareTagsHtml(dog)}
    ${ownedWorkspaceCareFilter() !== 'Special Care' && ownedDogCareAlertNotes(dog) ? `<p class="owned-care-warning owned-care-note">${escapeHtml(ownedDogCareAlertNotes(dog))}</p>` : ''}
    ${focus ? '' : `<dl class="owned-card-facts"><div><dt>Next care</dt><dd>${escapeHtml(ownedWorkspaceNextCare(dog))}</dd></div><div><dt>Food</dt><dd>${escapeHtml(dog.foodAmount || 'Not specified')}</dd></div></dl>`}
    <div class="owned-card-actions"><button type="button" class="secondary-button" data-action="view-owned" data-id="${escapeHtml(dog.id)}">View</button><button type="button" data-action="log-owned-care" data-id="${escapeHtml(dog.id)}">Log Care</button></div>
  </article>`;
}

function ownedLeptospirosisBoosterDate(lastDate) {
  if (!lastDate) return '';
  const [year, month, day] = lastDate.split('-');
  const nextYear = String(Number(year) + 1).padStart(4, '0');
  const nextDay = month === '02' && day === '29' ? '28' : day;
  return [nextYear, month, nextDay].join('-');
}

function resetOwnedLeptospirosisDateSuggestion(form) {
  const { leptospirosisDate, nextLeptospirosisDate } = form.elements;
  nextLeptospirosisDate.dataset.suggestedDate = ownedLeptospirosisBoosterDate(leptospirosisDate.value);
}

function setupOwnedWorkspace() {
  const modal = document.getElementById('ownedDogDetail');
  const form = document.getElementById('ourDogForm');
  resetOwnedLeptospirosisDateSuggestion(form);
  modal.classList.add('owned-workspace');
  modal.setAttribute('aria-labelledby', 'ownedDogPhotoName');
  ownedWorkspaceMode = 'edit';
  ownedWorkspaceHistoryLimit = 30;
  ownedWorkspaceMedicalQuery = '';
  ownedDogWeightVisibleCount = 20;
  if (!document.getElementById('ownedWorkspaceReadPanel')) {
    const panel = document.createElement('section');
    panel.id = 'ownedWorkspaceReadPanel';
    panel.hidden = true;
    form.append(panel);
    const { leptospirosisDate, nextLeptospirosisDate } = form.elements;
    leptospirosisDate.addEventListener('change', () => {
      const suggestedDate = ownedLeptospirosisBoosterDate(leptospirosisDate.value);
      if (!nextLeptospirosisDate.value || nextLeptospirosisDate.value === nextLeptospirosisDate.dataset.suggestedDate) {
        nextLeptospirosisDate.value = suggestedDate;
        nextLeptospirosisDate.dataset.suggestedDate = suggestedDate;
      }
    });
    nextLeptospirosisDate.addEventListener('change', () => {
      delete nextLeptospirosisDate.dataset.suggestedDate;
    });
    const actions = document.createElement('div');
    actions.className = 'owned-workspace-actions';
    actions.innerHTML = '<button type="button" class="secondary-button" data-owned-workspace-action="edit">Edit Profile</button><button type="button" class="secondary-button" data-owned-workspace-action="archive" hidden>Archive Dog</button><button type="button" data-owned-workspace-action="care">Log Care</button>';
    modal.querySelector('.dog-profile-editor').append(actions);
    const meta = document.createElement('p');
    meta.id = 'ownedWorkspaceMeta';
    document.getElementById('ownedDogPhotoName').after(meta);
    const nav = document.getElementById('ownedDogProfileTabs');
    nav.setAttribute('role', 'tablist');
    nav.querySelectorAll('[data-owned-profile-tab]').forEach((button, index) => {
      const name = button.dataset.ownedProfileTab;
      button.innerHTML = ownedWorkspaceIcon(name) + '<span>' + escapeHtml(name) + '</span>';
      button.setAttribute('role', 'tab');
      button.id = 'owned-workspace-tab-' + index;
      const group = { Overview: 'DAILY CARE', 'Heat Cycle': 'HEALTH', Pedigree: 'RECORDS' }[name];
      if (group) {
        const heading = document.createElement('span');
        heading.className = 'owned-nav-group';
        heading.textContent = group;
        button.before(heading);
      }
    });
    modal.addEventListener('click', event => {
      if (event.target.closest('#ownedDogPhotoPicker') && ownedWorkspaceMode === 'view') {
        editOwnedWorkspace();
      }
      const button = event.target.closest('[data-owned-workspace-action]');
      if (!button) return;
      const action = button.dataset.ownedWorkspaceAction;
      if (action === 'pedigree') {
        const id = activeOwnedDog()?.id;
        if (!id) return showToast('Save the dog profile first.');
        window.loadAppPageModule('pedigreePage').then(() => window.openPedigreeForOwned(id)).catch(error => showToast(error.message));
      } else if (action === 'edit') {
        editOwnedWorkspace();
      } else if (action === 'archive') openOwnedDogArchiveConfirm(activeOwnedDog());
      else if (action === 'care') openOwnedWorkspaceCare(activeOwnedDog());
      else if (action === 'more-history') {
        ownedWorkspaceHistoryLimit += 30;
        if (button.closest('[data-owned-medical-history-results]')) refreshOwnedMedicalHistory();
        else refreshOwnedWorkspace();
      } else if (action === 'quick') openDashboardQuickCare(activeOwnedDog()?.id, button.dataset.careType);
    });
    modal.addEventListener('input', event => {
      if (event.target.id !== 'ownedMedicalHistorySearch') return;
      ownedWorkspaceMedicalQuery = event.target.value;
      ownedWorkspaceHistoryLimit = 30;
      refreshOwnedMedicalHistory();
    });
    modal.addEventListener('keydown', event => {
      if (event.target.id === 'ownedMedicalHistorySearch' && event.key === 'Enter') event.preventDefault();
    });
    nav.addEventListener('keydown', event => {
      if (!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      const buttons = [...nav.querySelectorAll('[role="tab"]:not(:disabled)')];
      const index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (['ArrowDown','ArrowRight'].includes(event.key) ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].click(); buttons[next].focus();
    });
  }
  refreshOwnedWorkspace();
}

function openOwnedWorkspace(record, tab = ({'Exercise Due':'Exercise','Training Due':'Training','Heat Watch':'Heat Cycle','Bath Due':'Baths','Special Care':'Medical / Care Notes'}[ownedWorkspaceCareFilter()] || 'Overview')) {
  openOwnedDog(record);
  ownedWorkspaceMode = 'view';
  setOwnedDogActiveTab(tab);
}

function finishOwnedWorkspaceEdit() {
  ownedWorkspaceMode = 'view';
  refreshOwnedWorkspace();
  document.querySelector('#ownedDogDetail:not([hidden]) [data-owned-workspace-action="edit"]')?.focus();
}

function editOwnedWorkspace() {
  // Care can be logged from the read view. Start editing from the latest record,
  // not the form snapshot taken before that care was saved.
  if (ownedWorkspaceMode === 'view') {
    const dog = normalizeOwnedDogCare(activeOwnedDog() || {});
    const form = document.getElementById('ourDogForm');
    setFormValues(form, dog);
    resetOwnedLeptospirosisDateSuggestion(form);
    form.elements.medicalCareNotes.value = ownedDogCareAlertNotes(dog);
    updateOwnedDogConditionalFields();
    syncOwnedDogTabAvailability(dog);
  }
  ownedWorkspaceMode = 'edit';
  refreshOwnedWorkspace();
}

function ownedWorkspaceFacts(dog, fields, className = '') {
  return '<dl class="owned-workspace-facts ' + className + '">' + fields.map(([label, key]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(dog[key] === 0 ? '0 (no reminder)' : dog[key] || 'Not specified')}</dd></div>`).join('') + '</dl>';
}

function ownedWorkspaceVaccinationFacts(dog) {
  return ownedWorkspaceFacts({ ...dog, nextHeartwormDate: ownedDogNextHeartwormDate(dog) }, [
    ['Rabies · last','rabiesDate'],['Rabies · next','nextRabiesDate'],
    ['DHPP · last','dhppDate'],['DHPP · next','nextDhppDate'],
    ['Bordetella · last','bordetellaDate'],['Bordetella · next','nextBordetellaDate'],
    ['Heartworm · last','heartwormDate'],['Heartworm · next','nextHeartwormDate'],
    ['Leptospirosis · last','leptospirosisDate'],['Leptospirosis · next','nextLeptospirosisDate'],
  ], 'owned-vaccination-grid');
}

function ownedWorkspaceTimeline(dog, filter) {
  const logs = ownedDogActivityLogs(dog).filter(log => filter === 'All' || filter === log.group || filter === log.type);
  return logs.length ? logs.slice(0, ownedWorkspaceHistoryLimit).map(log => ownedDogActivityLogCardHtml(log, {removable:true})).join('') + (logs.length > ownedWorkspaceHistoryLimit ? '<button type="button" class="secondary-button" data-owned-workspace-action="more-history">Load more history</button>' : '') : '<p>No matching activity recorded yet.</p>';
}

function ownedWorkspaceHeatHistory(dog, logs) {
  const { starts } = ownedDogHeatCycleEstimate(dog);
  const profileDate = String(dog.lastHeat || '').slice(0,10);
  const dates = new Set(logs.map(log => dateOnly(log.date)));
  if (starts.includes(profileDate) && !dates.has(profileDate)) {
    logs = [...logs, {type:'Heat start', group:'Heat', date:profileDate, note:'Recorded in the dog’s profile.'}]
      .sort((a,b) => String(b.date || b.loggedAt || '').localeCompare(String(a.date || a.loggedAt || '')));
  }

  const precedingDates = new Map();
  let previous = '';
  for (const date of starts) {
    if (previous) precedingDates.set(date, previous);
    previous = date;
  }

  return logs.map(log => {
    const date = dateOnly(log.date);
    const prior = precedingDates.get(date);
    if (!prior) return log;
    const days = (Date.parse(date) - Date.parse(prior)) / 86400000;
    const interval = `${days} ${days === 1 ? 'day' : 'days'} since previous heat (${formatDateOnly(prior)})`;
    return {...log, note:[log.note, interval].filter(Boolean).join(' · ')};
  });
}

function ownedWorkspaceHistory(dog, tab) {
  if (tab === 'Medical / Care Notes') return `<section class="owned-workspace-history">
    <h3>Medical history</h3>
    <label for="ownedMedicalHistorySearch">Search medical history</label>
    <input id="ownedMedicalHistorySearch" type="search" value="${escapeHtml(ownedWorkspaceMedicalQuery)}" placeholder="Search notes, dates, or staff" />
    <div data-owned-medical-history-results>${ownedWorkspaceMedicalResults(dog)}</div>
  </section>`;
  const groups = {Exercise:'Exercise',Training:'Training',Baths:'Bath', 'Heat Cycle':'Heat'};
  const activity = ownedDogActivityLogs(dog).filter(log => !groups[tab] || log.group === groups[tab]);
  const logs = tab === 'Heat Cycle' ? ownedWorkspaceHeatHistory(dog, activity) : activity;
  return `<section class="owned-workspace-history"><h3>Recent ${tab === 'Overview' ? 'activity' : 'history'}</h3>${ownedWorkspaceHistoryEntries(logs)}</section>`;
}

function ownedWorkspaceHistoryEntries(logs, emptyText = 'No entries recorded yet.') {
  if (!logs.length) return '<p>' + emptyText + '</p>';
  return logs.slice(0, ownedWorkspaceHistoryLimit).map(log => ownedDogActivityLogCardHtml(log)).join('') +
    (logs.length > ownedWorkspaceHistoryLimit ? '<button type="button" class="secondary-button" data-owned-workspace-action="more-history">Load more history</button>' : '');
}

function ownedWorkspaceMedicalResults(dog) {
  const terms = ownedWorkspaceMedicalQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const logs = ownedDogActivityLogs(dog).filter(log => {
    if (log.group !== 'Medical/Care') return false;
    if (!terms.length) return true;
    const searchable = [log.type, log.note, log.completedBy, log.date, formatDateOnly(log.date),
      ownedWorkspaceCareEntryMeta(log)].join(' ').toLowerCase();
    return terms.every(term => searchable.includes(term));
  });
  return (terms.length ? `<p role="status">${logs.length} matching ${logs.length === 1 ? 'entry' : 'entries'}</p>` : '') +
    ownedWorkspaceHistoryEntries(logs, terms.length ? 'No medical history matches this search.' : 'No entries recorded yet.');
}

function refreshOwnedMedicalHistory() {
  const results = document.querySelector('[data-owned-medical-history-results]');
  const dog = activeOwnedDog();
  if (results && dog) {
    results.innerHTML = ownedWorkspaceMedicalResults(dog);
    hydrateProfilePhotoElements(results);
  }
}

function ownedWorkspaceReadHtml(dog, tab) {
  if (tab === 'Weight History') return ownedDogWeightHistoryHtml(dog);
  const facts = (fields) => ownedWorkspaceFacts(dog, fields);
  const archived = ownedDogIsArchived(dog);
  const quick = (type, label = 'Log ' + type) => archived ? '' : `<button type="button" data-owned-workspace-action="quick" data-care-type="${escapeHtml(type)}">${escapeHtml(label)}</button>`;
  let content = '';
  if (tab === 'Overview') {
    content = `${archived ? "" : ownedDogCareTagsHtml(dog)}${ownedDogCareAlertNotes(dog) ? `<p class="owned-care-warning owned-care-note">${escapeHtml(ownedDogCareAlertNotes(dog))}</p>` : ''}
    ${facts([['Show name','showName'],['Sex','sex'],['Date of birth','dateOfBirth'],['Current weight (lbs)','weightLbs'],['Spayed / neutered','spayNeuterStatus']])}
    ${dog.id ? '<button type="button" class="secondary-button" data-owned-weight-history>View Weight History</button>' : ''}
    <h3>Feeding</h3><p>${escapeHtml(dog.foodAmount || 'No feeding instructions saved.')}</p>
    <h3>Vaccinations & preventive care</h3>${ownedWorkspaceVaccinationFacts(dog)}
    <details><summary>Identification & parentage</summary>${facts([['AKC registration','akcRegistrationNumber'],['Microchip','microchipNumber'],['Sire','sireName'],['Dam','damName']])}</details><h3>General notes</h3><p>${escapeHtml(dog.notes || 'No general notes.')}</p>`;
  } else if (tab === 'Exercise') content = facts([['Routine','exerciseRoutine'],['Frequency (days)','exerciseFrequencyDays'],['Last exercise','lastExerciseDate'],['Notes','exerciseNotes']]) + '<div class="owned-inline-actions">' + ['Treadmill','Scooter','Yard Run'].map(type => quick(type)).join('') + '</div>';
  else if (tab === 'Training') content = facts([['Routine','trainingRoutine'],['Frequency (days)','trainingFrequencyDays'],['Last training','lastTrainingDate'],['Next session','nextTrainingDate'],['Goals','trainingGoals'],['Session notes','trainingSessionNotes']]) + quick('Training', 'Add Training Entry');
  else if (tab === 'Baths') content = facts([['Last bath','lastBath'],['Next bath','nextBath'],['Interval (days)','bathIntervalDays'],['Routine','bathRoutine'],['Products','bathProducts'],['Coat notes','coatNotes']]) + quick('Bath', 'Log Bath');
  else if (tab === 'Heat Cycle') {
    const heat = ownedDogHeatCycleEstimate(dog);
    content = ownedWorkspaceCareFacts([
      ['Status',dog.heatCycleStatus],['Last heat',heat.lastHeat],['Estimated next heat',heat.nextHeat],
      ['Average cycle length',ownedHeatCycleAverageLabel(heat)],['Summary',dog.heatCycle],['Notes',dog.heatCycleNotes],
    ]) + quick('Heat Note');
  }
  else if (tab === 'Medical / Care Notes') content = `<p class="owned-care-warning owned-care-note">${escapeHtml(ownedDogCareAlertNotes(dog) || 'No current medical or care alerts.')}</p>` + quick('Medical/Behavior Note', 'Add Care Note');
  if (tab !== 'Overview') content += ownedWorkspaceHistory(dog, tab);
  return `<div class="owned-read-heading"><h2>${escapeHtml(tab)}</h2><p>Care details and records for ${escapeHtml(ownedDogDisplayName(dog))}.</p></div>${content}`;
}

function refreshOwnedWorkspace() {
  const modal = document.getElementById('ownedDogDetail');
  if (!modal?.classList.contains('owned-workspace') || modal.hidden) return;
  const tab = modal.querySelector('[data-owned-profile-tab].is-active')?.dataset.ownedProfileTab || 'Overview';
  const read = ownedWorkspaceMode === 'view';
  modal.dataset.mode = ownedWorkspaceMode;
  const panel = document.getElementById('ownedWorkspaceReadPanel');
  panel.classList.toggle('owned-overview-read', tab === 'Overview');
  const native = tab !== 'Weight History' && (!read || ['Files','Timeline','Registration','Pedigree'].includes(tab));
  modal.querySelectorAll('.owned-profile-section').forEach(section => {
    section.hidden = !native || section.dataset.ownedProfileSection !== tab;
    section.setAttribute('role', 'tabpanel');
  });
  modal.querySelectorAll('[data-owned-profile-tab]').forEach(button => {
    const selected = button.dataset.ownedProfileTab === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    const section = [...modal.querySelectorAll('.owned-profile-section')].find(item => item.dataset.ownedProfileSection === button.dataset.ownedProfileTab);
    if (section) {
      section.id ||= button.id + '-panel';
      section.setAttribute('aria-labelledby', button.id);
      button.setAttribute('aria-controls', selected && !native ? panel.id : section.id);
    }
  });
  panel.hidden = native;
  if (!native) {
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby', modal.querySelector('[data-owned-profile-tab].is-active').id);
    panel.innerHTML = ownedWorkspaceReadHtml(activeOwnedDog() || {}, tab);
    hydrateProfilePhotoElements(panel);
  } else panel.innerHTML = '';
  observeOwnedDogWeightChart(panel.querySelector('canvas[data-owned-weight-chart]'), activeOwnedDog());
  const dog = activeOwnedDog();
  const archived = ownedDogIsArchived(dog);
  document.getElementById('ownedWorkspaceMeta').textContent = [dog?.sex, dog?.dateOfBirth && 'Born ' + dog.dateOfBirth, archived && 'Archived'].filter(Boolean).join(' · ');
  modal.querySelector('.owned-workspace-actions').hidden = !dog?.id;
  const canArchive = currentRole() === 'admin' && Boolean(dog?.id);
  const archiveLabel = archived ? 'Restore Dog' : 'Archive Dog';
  const archiveButton = document.getElementById('archiveOwnedDogButton');
  archiveButton.hidden = !canArchive;
  archiveButton.textContent = archiveLabel;
  const headerArchive = modal.querySelector('[data-owned-workspace-action="archive"]');
  headerArchive.textContent = archiveLabel;
  headerArchive.hidden = !canArchive || !read;
  modal.querySelector('[data-owned-workspace-action="care"]').hidden = archived;
  if (tab === 'Registration' && window.dogRegistrationProfileHtml) document.getElementById('ownedRegistrationProfile').innerHTML = window.dogRegistrationProfileHtml('ownedDog', dog);
  if (dog && tab === 'Pedigree') window.loadAppPageModule('pedigreePage').then(() => window.renderOwnedPedigreePreview()).catch(error => { const panel = document.getElementById('ownedPedigreePreview'); if (panel) panel.textContent = error.message; });
  if (dog && tab === 'Files') renderOwnedDogFiles(dog);
  if (dog && tab === 'Timeline') renderOwnedActivity(dog);
  modal.querySelector('.owned-dog-submit-row').hidden = read || ['Registration','Pedigree','Weight History'].includes(tab);
}

function openOwnedWorkspaceCare(dog) {
  if (!dog?.id || ownedDogIsArchived(dog)) return;
  const types = ['Treadmill','Scooter','Yard Run','Training','Bath','Medical/Behavior Note', ...(dog.sex === 'Female' ? ['Heat Note'] : [])];
  showDetailDialog('Log Care · ' + ownedDogDisplayName(dog), `<p>Choose the care completed. Your existing routines and records stay in one place.</p><div class="owned-care-picker">${types.map(type => `<button type="button" class="secondary-button" data-owned-care-choice="${escapeHtml(type)}" data-id="${escapeHtml(dog.id)}">${escapeHtml(type)}</button>`).join('')}</div>`);
}

document.addEventListener('click', event => {
  const choice = event.target.closest('[data-owned-care-choice]');
  if (choice) openDashboardQuickCare(choice.dataset.id, choice.dataset.ownedCareChoice);
  const columns = event.target.closest('#ownedColumnsButton');
  if (columns) {
    const panel = document.getElementById('ownedDogColumnManager');
    panel.hidden = !panel.hidden;
    columns.setAttribute('aria-expanded', String(!panel.hidden));
  }
});
matchMedia('(max-width: 760px)').addEventListener('change', () => {
  if (typeof activePageId === 'function' && activePageId() === 'ourDogsPage' && typeof renderOwnedDogs === 'function') renderOwnedDogs();
});
