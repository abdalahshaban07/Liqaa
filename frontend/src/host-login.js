import {initializeApp} from '@firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup} from '@firebase/auth';
import config from './firebase-config.json';
const auth=getAuth(initializeApp(config));
export async function hostToken(){await auth.authStateReady();const result=auth.currentUser?{user:auth.currentUser}:await signInWithPopup(auth,new GoogleAuthProvider());if(result.user.email!=='abdalahshaban129@gmail.com'){await auth.signOut();throw Error('Only the owner can create rooms.')}return result.user.getIdToken(true)}
