import {jwtVerify} from 'jose';
// Verify an already issued identity-provider JWT. No login provider is provisioned here.
// Never accept a client-supplied key, issuer, audience or owner-subject list.
export function hostIdentityVerifier({keyResolver,issuer,audience,ownerSubjects,now=()=>new Date()}) {
 if(!keyResolver||!issuer||!audience||!Array.isArray(ownerSubjects)||!ownerSubjects.length)throw Error('Host identity verifier is not configured');
 return async authorization=>{if(typeof authorization!=='string'||!authorization.startsWith('Bearer '))return false;try{const {payload}=await jwtVerify(authorization.slice(7),keyResolver,{issuer,audience,algorithms:['RS256'],currentDate:now(),clockTolerance:5});return typeof payload.sub==='string'&&ownerSubjects.includes(payload.sub)&&payload.email_verified===true&&payload.firebase?.sign_in_provider!=='anonymous'}catch{return false}}
}
