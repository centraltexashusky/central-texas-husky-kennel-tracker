import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync('js/owned-bulk-care.js', 'utf8');
const dogs = [
  {id:'a',type:'ownedDog',rabiesDate:'2026-10-18',nextRabiesDate:'2026-11-18',
    heartwormDate:'2026-11-20',foodAmount:'1 cup',careNotesHistory:[{id:'old',date:'2026-11-01',type:'Medical/Care'}]},
  {id:'b',type:'ownedDog',dhppDate:'2026-11-28',nextDhppDate:'2027-11-28',careNotesHistory:[]},
];
let sequence = 0;
const context = vm.createContext({
  document:{addEventListener(){}},
  currentUser:{name:'Test Staff'}, uid:()=>'entry-'+(++sequence),
  readRecords:()=>dogs, dateOnly:value=>value || '', arrayValue:value=>value || [],
  ownedDogIsArchived:dog=>Boolean(dog.ownedArchive?.archivedAt),
  ownedDogMedicalHistoryFields:[
    {field:'rabiesDate',type:'Rabies Vaccination'},{field:'dhppDate',type:'DHPP Vaccination'},
    {field:'heartwormDate',type:'Heartworm Medication'},
  ],
  ownedDogMedicalHistoryEntryExists:(logs,field,type,date)=>logs.some(log=>log.date===date&&(log.sourceField===field||log.type===type)),
});
vm.runInContext(source,context);
const session = {selected:new Set(['a','b']), shared:new Set(['rabiesDate','heartwormDate']), overrides:new Map([['b',new Set(['dhppDate'])]])};
const json = value => JSON.parse(JSON.stringify(value));
const assignments = json(context.ownedBulkVaccineAssignments(session));
assert.deepEqual(assignments,[['a',['rabiesDate','heartwormDate']],['b',['dhppDate']]]);
const result = context.recordLocalOwnedVaccines(assignments,'2026-11-25',{dhppDate:'2027-11-25'},'Lot 12');
const [first,second] = result.dogs;
assert.equal(result.recorded,3);
assert.equal(first.rabiesDate,'2026-11-25');
assert.equal(first.nextRabiesDate,'');
assert.equal(first.heartwormDate,'2026-11-25');
assert.equal(first.foodAmount,'1 cup');
assert.equal(first.careNotesHistory[0].completedBy,'Test Staff');
assert.match(first.careNotesHistory[0].note,/Lot 12/);
assert.equal(second.dhppDate,'2026-11-28');
assert.equal(second.nextDhppDate,'2027-11-28');
assert.equal(second.careNotesHistory.length,1);
assert.equal(dogs[0].careNotesHistory.length,1);
dogs.splice(0,dogs.length,...result.dogs);
const retry = context.recordLocalOwnedVaccines(assignments,'2026-11-25',{},'');
assert.equal(retry.recorded,0);
assert.equal(retry.alreadyRecorded,3);
assert.throws(()=>context.recordLocalOwnedVaccines([['boarding',['rabiesDate']]],'2026-11-25',{},''),/no longer available/);
dogs[0] = {...dogs[0],ownedArchive:{archivedAt:'2026-12-01T12:00:00Z'}};
assert.throws(()=>context.recordLocalOwnedVaccines([['a',['rabiesDate']]],'2026-11-25',{},''),/no longer available/);
assert.equal(context.ownedBulkVaccineDate('2026-02-30'),false);
assert.equal(context.ownedBulkVaccineDate('2026-11-25'),true);
assert.match(source,/db\.rpc\('record_owned_vaccinations_bulk'/);
console.log('Bulk vaccination checks passed: shared and per-dog selections, mixed vaccines and prevention, retained history, due dates, backdating, and retry deduplication.');
