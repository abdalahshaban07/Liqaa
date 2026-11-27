// Cloudflare Durable Object storage adapter, not deployed.
// Keep all Liqaa policy state in one named object to enforce shared room budgets.
export class DurablePolicyStore {
 constructor(storage){this.storage=storage}
 async transaction(fn){return this.storage.transaction(async tx=>{const state=await tx.get('policy')||{};const result=fn(state);if(result?.then)throw Error('Policy callbacks must be synchronous');await tx.put('policy',state);return result})}
}
// One Durable Object has one native alarm. Store per-room deadlines and always arm the earliest.
export class DurableRoomScheduler {
 constructor(storage){this.storage=storage}
 async arm(roomId,when){await this.storage.transaction(async tx=>{const deadlines=await tx.get('deadlines')||{};deadlines[roomId]=when;await tx.put('deadlines',deadlines);await this.storage.setAlarm(Math.min(...Object.values(deadlines)))})}
 async disarm(roomId){await this.storage.transaction(async tx=>{const deadlines=await tx.get('deadlines')||{};delete deadlines[roomId];await tx.put('deadlines',deadlines);const values=Object.values(deadlines);if(values.length)await this.storage.setAlarm(Math.min(...values));else await this.storage.deleteAlarm()})}
 async due(now=Date.now()){const deadlines=await this.storage.get('deadlines')||{};return Object.entries(deadlines).filter(([,when])=>when<=now).map(([id])=>id)}
}
// Alarm dispatch remains retryable if any provider deletion fails. The provider's own
// Build-plan cap, not this scheduler alone, is the outer no-overage protection.
export async function dispatchRoomAlarms(service,scheduler,now=Date.now()){const errors=[];for(const room of await scheduler.due(now)){try{await service.expire(room)}catch(e){errors.push(e)}}if(errors.length)throw new AggregateError(errors,'Room expiry needs retry')}
