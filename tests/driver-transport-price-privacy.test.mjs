import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const ui = read('pages/driver.tsx')
assert.doesNotMatch(ui, /priceAmount|priceCurrency|paymentTerms|billingInfo|mission\.notes/)
const overview = read('pages/api/driver/overview.ts')
const start = overview.indexOf('function asRecord(')
const end = overview.indexOf('\n}', overview.indexOf('function mapMissionAssignment(')) + 2
const map = new Function(stripTypeScriptTypes(overview.slice(start, end)) + '\nreturn mapMissionAssignment')()
const synthetic = {
  id: 'assignment', scheduledDate: new Date('2026-01-03'),
  mission: {id: 'mission', pickupAddress: 'Depot A', deliveryAddress: 'Depot B', priceAmount: 999,
    priceCurrency: 'EUR', paymentTerms: 'cash', billingInfo: {instructions: 'private billing'},
    notes: 'internal message with commercial terms', requirements: {straps: true, internal: 'private'},
    contacts: {pickupPhone: '+00001', deliveryPhone: '+00002', internal: 'private'}},
  trailerTransitions: [{internal: 'private'}],
}
for (const record of [synthetic, {...synthetic, id: 'upcoming'}]) {
  const projected = map(record)
  for (const key of ['priceAmount', 'priceCurrency', 'paymentTerms', 'billingInfo', 'notes', 'trailerTransitions']) {
    assert.ok(!Object.hasOwn(projected, key), key)
  }
  assert.equal(projected.pickupAddress, 'Depot A')
  assert.equal(projected.deliveryAddress, 'Depot B')
  assert.equal(projected.contacts.pickupPhone, '+00001')
  assert.equal(projected.requirements.straps, true)
  assert.doesNotMatch(JSON.stringify(projected), /private/)
}
const actionSource = read('pages/api/driver/mission-action.ts')
  .replace(/^import .+\n/gm, '').replace(/^export default .+$/m, '')
const events = []
const prisma = {
  missionAssignment: {findFirst: async () => ({missionId:'mission', mission:{...synthetic.mission,status:'PLANNED'}})},
  $transaction: async fn => fn({
    mission: {update: async () => {events.push('mission'); return synthetic.mission}},
    missionEvent: {create: async () => events.push('event')},
  }),
}
const handler = new Function('MissionStatus','MissionEventType','TruckStatus','prisma','requireActiveUser','requireOrganizationModule','synchronizeParkPresence',stripTypeScriptTypes(actionSource) + '\nreturn handler')(
  {IN_PROGRESS:'IN_PROGRESS'}, {STATUS_CHANGED:'STATUS_CHANGED'}, {EN_ROUTE_TO_PICKUP:'EN_ROUTE_TO_PICKUP'},
  prisma, async () => ({id:'user',driverId:'driver',role:'DRIVER'}), async () => true, async () => {}
)
let code, body
await handler({method:'POST',body:{missionId:'mission',action:'START_MISSION'}},{
  status(value){code=value;return this}, json(value){body=value;return this},
})
assert.equal(code,200)
assert.deepEqual(body,{ok:true})
assert.deepEqual(events,['mission','event'])
console.log('OK: driver overview, UI and action response preserve transport fare privacy')
