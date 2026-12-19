import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'

const code = readFileSync(new URL('../pages/api/mission-chat/[missionId].ts', import.meta.url), 'utf8')
  .replace(/^import .+\n/gm, '').replace(/^export const config .+\n/m, '').replace(/^export default .+$/m, '')
const mockUser = {id:'u',role:'DRIVER',driverId:'driver',organizationId:'org',enabledModules:['PLANNING']}
let member, txnMember, readWhere, write, finds
const prisma = {
  mission:{findFirst: async ({where}) => {
    finds++
    assert.equal(where.organizationId, 'org')
    assert.equal(where.assignment.is.OR[0].driverId,'driver')
    return member ? {id:'mission'} : null
  }},
  missionChatMessage: {
    findFirst: async ({where}) => {
      readWhere=where
      return {imageMime:'image/png',imageBytes:new Uint8Array([1,2,3])}
    },
    findMany: async ({where}) => {readWhere=where;return []},
  },
  $transaction: async (callback, options) => {
    assert.equal(options.isolationLevel,'Serializable')
    return callback({
      mission:{findFirst:async ({where}) => {
        assert.equal(where.assignment.is.OR[0].driverId, 'driver')
        return txnMember ? {id:'mission'} : null
      }},
      missionChatMessage:{create:async ({data}) => {write=data;return {id:'message'}}},
    })
  },
}
const handler = new Function('prisma','requireActiveUser','requirePermission','permissions','readMissionChatImage',
  stripTypeScriptTypes(code) + '\nreturn handler')(
  prisma, async () => mockUser, async () => false, {}, () => null
)
async function request(method, image, body) {
  let status, value
  const headers={}
  await handler({method,query:{missionId:'mission',image},headers:{'content-type':'application/json'},body},{
    setHeader(k,v){headers[k]=v},status(v){status=v;return this},
    end(){},json(v){value=v},send(v){value=v},
  })
  return {status,value,headers}
}
member=false;finds=0
assert.equal((await request('GET')).status,404)
assert.equal((await request('GET','photo')).status,404)
assert.equal(readWhere,undefined)
member=true
assert.equal((await request('GET')).status,200)
assert.equal(readWhere.mission.is.assignment.is.OR[0].driverId,'driver')
const photo=await request('GET','photo')
assert.equal(photo.status,200)
assert.equal(photo.headers['Cache-Control'],'private, no-store')
assert.deepEqual([...photo.value],[1,2,3])
assert.equal(readWhere.organizationId,'org')
assert.equal(readWhere.missionId,'mission')
txnMember=false
assert.equal((await request('POST',undefined,{body:'QR au portail'})).status,404)
assert.equal(write,undefined)
txnMember=true
assert.equal((await request('POST',undefined,{body:'QR au portail'})).status,201)
assert.equal(write.organizationId,'org')
assert.equal(write.authorKind,'DRIVER')
console.log('PASS: private mission chat reads, photos, and reassignment-safe sending')
