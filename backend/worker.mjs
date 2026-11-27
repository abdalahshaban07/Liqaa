import {DurableObject} from 'cloudflare:workers';
import {RoomServiceClient} from 'livekit-server-sdk';
import {createRemoteJWKSet,jwtVerify} from 'jose';
import {CallService,policy} from './token.mjs';
import {DurablePolicyStore,DurableRoomScheduler,dispatchRoomAlarms} from './durable-adapter.mjs';
const keys=createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));
export class LiqaaRooms extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.scheduler=new DurableRoomScheduler(ctx.storage);this.service=new CallService({store:new DurablePolicyStore(ctx.storage),scheduler:this.scheduler,provider:new RoomServiceClient(env.LIVEKIT_URL.replace('wss:','https:'),env.LIVEKIT_API_KEY,env.LIVEKIT_API_SECRET),apiKey:env.LIVEKIT_API_KEY,apiSecret:env.LIVEKIT_API_SECRET,url:env.LIVEKIT_URL,allowedOrigin:env.ALLOWED_ORIGIN,hostVerifier:async a=>{try{if(!a?.startsWith('Bearer '))return false;const {payload:p}=await jwtVerify(a.slice(7),keys,{issuer:'https://securetoken.google.com/liqaa-calls',audience:'liqaa-calls',algorithms:['RS256']});return p.sub===env.OWNER_UID&&p.email===env.OWNER_EMAIL&&p.email_verified===true&&p.firebase?.sign_in_provider==='google.com'}catch{return false}},limits:{...policy,maxRoomsPerMonth:Number.MAX_SAFE_INTEGER,maxCreatesPerDay:Number.MAX_SAFE_INTEGER,roomSeconds:null}})}
 fetch(r){return this.service.handle(r)}
 alarm(){return dispatchRoomAlarms(this.service,this.scheduler)}
}
export default {fetch(request,env){return env.LIQAA_ROOMS.get(env.LIQAA_ROOMS.idFromName('owner-rooms-v1')).fetch(request)}};
