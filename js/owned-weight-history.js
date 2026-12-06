/* Dated weigh-ins for Our Dogs. */
var ownedDogWeightVisibleCount = 20;
var ownedDogWeightChartObserver = null;

function ownedDogWeighIns(dog = {}) {
  return arrayValue(dog?.weightHistory).filter(entry => entry?.id && /^\d{4}-\d{2}-\d{2}$/.test(entry.measuredOn)
    && Number.isFinite(Date.parse(entry.measuredOn)) && Number.isFinite(Number(entry.weightLbs)) && Number(entry.weightLbs) >= 0.1)
    .sort((left, right) => right.measuredOn.localeCompare(left.measuredOn)
      || String(right.recordedAt || '').localeCompare(String(left.recordedAt || ''))
      || right.id.localeCompare(left.id));
}

function ownedDogWeightCanLog(dog) {
  return Boolean(dog?.id && !dog.removed && !ownedDogIsArchived(dog) && isStaffRole() && canWriteRemoteRecordType('ownedDog'));
}

function ownedDogWeightHistoryHtml(dog) {
  const entries = ownedDogWeighIns(dog);
  const newest = entries[0];
  const oldest = entries.at(-1);
  const legacy = newest ? dog.legacyWeightLbs : dog.weightLbs;
  const weight = newest?.weightLbs ?? legacy;
  const change = newest && oldest ? Math.round((Number(newest.weightLbs) - Number(oldest.weightLbs)) * 1000) / 1000 : 0;
  const changeLabel = (change > 0 ? '+' : '') + change + ' lbs since ' + formatDateOnly(oldest?.measuredOn);
  const chartLabel = 'Weight in pounds from ' + formatDateOnly(oldest?.measuredOn) + ' to ' + formatDateOnly(newest?.measuredOn);
  const rows = entries.slice(0, ownedDogWeightVisibleCount).map(entry =>
    '<tr><td><time datetime="' + entry.measuredOn + '">' + escapeHtml(formatDateOnly(entry.measuredOn)) +
    '</time></td><td>' + escapeHtml(entry.weightLbs) + '</td></tr>').join('');
  return '<div class="owned-read-heading"><h2>Weight History</h2></div>' +
    '<p class="owned-weight-summary">Current weight<strong>' + (weight ? escapeHtml(weight) + ' lbs' : 'No weight recorded') + '</strong>' +
    (newest ? escapeHtml(formatDateOnly(newest.measuredOn)) : legacy ? 'Previously recorded · date unknown' : '') + '</p>' +
    (ownedDogWeightCanLog(dog) ? '<button type="button" data-owned-weight-log>Log Weigh-In</button>' : '') +
    (entries.length >= 2 ? '<figure class="owned-weight-figure"><figcaption>' + escapeHtml(changeLabel) +
      '</figcaption><canvas data-owned-weight-chart role="img" aria-label="' + escapeHtml(chartLabel) + '"></canvas></figure>' : '') +
    (newest && legacy ? '<p class="section-help-text">Previously recorded weight: ' + escapeHtml(legacy) + ' lbs · date unknown</p>' : '') +
    (newest ? '<table class="owned-weight-table" aria-label="Weigh-ins"><thead><tr><th scope="col">Date</th><th scope="col">Weight (lbs)</th></tr></thead><tbody>' +
      rows + '</tbody></table>' : '<p>No dated weigh-ins yet.</p>') +
    (entries.length > ownedDogWeightVisibleCount ? '<button type="button" class="secondary-button" data-owned-weight-more>Show more weigh-ins</button>' : '');
}

function observeOwnedDogWeightChart(canvas, dog) {
  ownedDogWeightChartObserver?.disconnect();
  if (!canvas) return;
  const entries = ownedDogWeighIns(dog).reverse();
  ownedDogWeightChartObserver = new ResizeObserver(() => drawOwnedDogWeightChart(canvas, entries));
  ownedDogWeightChartObserver.observe(canvas);
}

function drawOwnedDogWeightChart(canvas, entries) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height || entries.length < 2) return;
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext('2d');
  if (!context) return;
  context.scale(scale, scale);
  context.font = '12px system-ui, sans-serif';
  const weights = entries.map(entry => Number(entry.weightLbs));
  const lowest = Math.min(...weights);
  const highest = Math.max(...weights);
  const range = highest - lowest;
  const padding = Math.max(0.2, range * 0.12);
  const interval = Math.max(0.1, range / 4);
  const magnitude = 10 ** Math.floor(Math.log10(interval));
  const step = [1, 2, 2.5, 5, 10].find(value => value * magnitude >= interval) * magnitude;
  const lower = Math.max(0, Math.floor((lowest - padding) / step) * step);
  const upper = Math.ceil((highest + padding) / step) * step;
  const tickCount = Math.round((upper - lower) / step);
  const tickLabel = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });
  const left = Math.max(49, context.measureText(tickLabel.format(upper) + ' lb').width + 10);
  const right = width - 12;
  const top = 14;
  const bottom = height - 30;
  const start = Date.parse(entries[0].measuredOn);
  const end = Date.parse(entries.at(-1).measuredOn);
  const x = time => end === start ? (left + right) / 2 : left + (time - start) / (end - start) * (right - left);
  const y = weight => bottom - (weight - lower) / (upper - lower) * (bottom - top);

  context.fillStyle = '#40566e';
  context.strokeStyle = '#d5e1eb';
  context.textAlign = 'right';
  context.textBaseline = 'middle';
  for (let index = 0; index <= tickCount; index++) {
    const value = lower + step * index;
    const line = y(value);
    context.beginPath();
    context.moveTo(left, line);
    context.lineTo(right, line);
    context.stroke();
    context.fillText(tickLabel.format(value) + ' lb', left - 8, line);
  }

  const dateFormat = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  context.textBaseline = 'top';
  context.textAlign = end === start ? 'center' : 'left';
  context.fillText(dateFormat.format(start), x(start), bottom + 9);
  if (end !== start) {
    context.textAlign = 'right';
    context.fillText(dateFormat.format(end), right, bottom + 9);
  }

  const points = entries.map((entry, index) => [x(Date.parse(entry.measuredOn)), y(weights[index])]);
  context.strokeStyle = '#006ba6';
  context.lineWidth = 2.5;
  context.lineJoin = 'round';
  context.beginPath();
  context.moveTo(...points[0]);
  points.slice(1).forEach(point => context.lineTo(...point));
  context.stroke();
  context.fillStyle = '#006ba6';
  points.forEach(([pointX, pointY]) => {
    context.beginPath();
    context.arc(pointX, pointY, 3, 0, Math.PI * 2);
    context.fill();
  });
}

function ownedDogWeightToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

function openOwnedDogWeighIn() {
  const dog = activeOwnedDog();
  if (!ownedDogWeightCanLog(dog)) return;
  const today = ownedDogWeightToday();
  showDetailDialog('Log Weigh-In', '<form id="ownedWeighInForm" class="tracker-form" data-dog-id="' + escapeHtml(dog.id) + '">' +
    '<p>' + escapeHtml(ownedDogDisplayName(dog)) + '</p><div class="field-grid">' +
    '<label>Weigh-in date<input type="date" name="measuredOn" value="' + today + '" min="0001-01-01" max="' + today + '" required /></label>' +
    '<label>Weight (lbs)<input type="number" name="weightLbs" min="0.1" step="any" inputmode="decimal" required /></label></div>' +
    '<div class="button-row"><button type="submit">Save Weigh-In</button>' +
    '<button type="button" class="secondary-button" data-action="close-dialog">Cancel</button></div></form>');
}

async function recordOwnedDogWeighIn(dog, entry) {
  if (!ownedDogWeightCanLog(dog)) throw new Error('This dog is unavailable for a new weigh-in.');
  let saved;
  if (localTestMode) {
    const history = ownedDogWeighIns(dog);
    if (history.some(item => item.id === entry.id)) return dog;
    const next = { ...dog, legacyWeightLbs: history.length ? dog.legacyWeightLbs : dog.weightLbs,
      weightHistory: [...history, { ...entry, recordedAt: new Date().toISOString() }] };
    saved = { ...next, weightLbs: ownedDogWeighIns(next)[0].weightLbs };
  } else {
    if (!supabaseClient) throw new Error('Connect and sign in before recording a weigh-in.');
    const { data, error } = await withRemoteRequestTimeout(cuddleStayRequest(db => db.rpc('record_owned_dog_weight', {
      p_dog_id: dog.id,
      p_entry_id: entry.id,
      p_measured_on: entry.measuredOn,
      p_weight_lbs: entry.weightLbs,
    })), 'Save weigh-in');
    if (error) throw error;
    if (data?.id !== dog.id || !ownedDogWeighIns(data).some(item => item.id === entry.id)) {
      throw new Error('The server did not confirm this weigh-in.');
    }
    saved = data;
  }
  return upsertRecord('ownedDog', saved);
}

document.addEventListener('click', event => {
  if (event.target.closest('[data-owned-weight-history]')) setOwnedDogActiveTab('Weight History');
  if (event.target.closest('[data-owned-weight-log]')) openOwnedDogWeighIn();
  if (event.target.closest('[data-owned-weight-more]')) {
    ownedDogWeightVisibleCount += 20;
    refreshOwnedWorkspace();
  }
});

document.addEventListener('submit', async event => {
  const form = event.target.closest('#ownedWeighInForm');
  if (!form) return;
  event.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  if (button.disabled || !form.reportValidity()) return;
  const dog = readRecords('ownedDog').find(record => record.id === form.dataset.dogId);
  const measuredOn = form.elements.measuredOn.value;
  const weightLbs = Number(form.elements.weightLbs.value);
  if (!Number.isFinite(weightLbs) || weightLbs < 0.1 || !measuredOn || measuredOn > ownedDogWeightToday()) return;
  const signature = measuredOn + ':' + weightLbs;
  if (signature !== form.dataset.signature) {
    form.dataset.signature = signature;
    form.dataset.entryId = uid('weigh-in');
  }
  const saved = await runPopupOperation(button, 'Saving weigh-in…',
    () => recordOwnedDogWeighIn(dog, { id: form.dataset.entryId, measuredOn, weightLbs }), 'Weigh-in could not be saved');
  if (!saved || !form.isConnected) return;
  if (activeOwnedDog()?.id === saved.id) {
    document.getElementById('ourDogForm').elements.weightLbs.value = saved.weightLbs;
    refreshOwnedWorkspace();
  }
  document.getElementById('detailDialog').close();
  document.querySelector('[data-owned-weight-log]')?.focus();
  showToast('Weigh-in saved.');
});
