import {CallService} from './token.mjs';import{DurablePolicyStore,DurableRoomScheduler,dispatchRoomAlarms}from'./durable-adapter.mjs';import{hostIdentityVerifier}from'./host-auth.mjs';import{importJWK}from'jose';
// Runtime fixture exposes no external endpoints and has no provider credentials.
// Fake provider records actions in Durable Object storage, never fetches a media service.
export class LocalRoomPolicy {
 constructor(ctx,env){this.ctx=ctx;this.env=env;this.ready=this.initialize()}
 async initialize(){const storage=this.ctx.storage;this.scheduler=new DurableRoomScheduler(storage);const key=await importJWK(JSON.parse(this.env.TEST_PUBLIC_JWK),'RS256');this.service=new CallService({store:new DurablePolicyStore(storage),scheduler:this.scheduler,apiKey:'fixture-api-key',apiSecret:this.env.TEST_SIGNING_SECRET,url:'wss://fixture.invalid',allowedOrigin:'https://fixture.invalid',hostVerifier:hostIdentityVerifier({keyResolver:key,issuer:'https://identity.fixture.invalid',audience:'fixture-project',ownerSubjects:['owner-fixture']}),limits:{maxParticipants:2,roomSeconds:1,tokenSeconds:1,maxRoomsPerMonth:20,maxCreatesPerDay:4,maxAttemptsPerMinute:12,emptyTimeout:120,departureTimeout:20},provider:{createRoom:async options=>{await storage.put('providerRoom',options)},deleteRoom:async id=>{await storage.put('deletedRoom',id)}}})}
 async fetch(request){await this.ready;if(new URL(request.url).pathname==='/fixture-state')return Response.json({policy:await this.ctx.storage.get('policy'),deletedRoom:await this.ctx.storage.get('deletedRoom'),alarm:await this.ctx.storage.getAlarm()});return this.service.handle(request)}
 async alarm(){await this.ready;await dispatchRoomAlarms(this.service,this.scheduler)}
}
export default{fetch(request,env){return env.POLICY.get(env.POLICY.idFromName('local-fixture')).fetch(request)}};
