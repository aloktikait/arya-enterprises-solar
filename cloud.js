/* Cloud Sync Module — Firebase Auth (Google Sign-In) + Firestore Enterprise */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js';
import {
  getFirestore, doc, getDoc, setDoc, onSnapshot
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';

let auth = null;
let db = null;
let currentUser = null;
let unsubWorkspace = null;
let lastCloudSyncAt = '';
let ready = false;
let initError = '';
let applyingRemote = false;

function handleFirestoreError(error, operationType, path) {
  const u = auth ? auth.currentUser : null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u ? u.uid : null,
      email: u ? u.email : null,
      emailVerified: u ? u.emailVerified : null,
      isAnonymous: u ? u.isAnonymous : null,
      tenantId: u ? u.tenantId : null,
      providerInfo: u && u.providerData ? u.providerData.map(p => ({ providerId: p.providerId, email: p.email })) : []
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function initCloud() {
  try {
    // Normalize 127.0.0.1 -> localhost so Firebase Auth Google Sign-In works locally
    if (window.location.hostname === '127.0.0.1') {
      const target = new URL(window.location.href);
      target.hostname = 'localhost';
      window.location.replace(target.toString());
      return;
    }

    const res = await fetch('/api/firebase-config', { cache: 'no-store' });
    if (!res.ok) throw new Error('Cloud config endpoint returned ' + res.status);
    const cfg = await res.json();
    const app = initializeApp(cfg);
    auth = getAuth(app);
    db = getFirestore(app, cfg.firestoreDatabaseId || 'arya-solar-db');
    ready = true;

    onAuthStateChanged(auth, (user) => {
      if (unsubWorkspace) { unsubWorkspace(); unsubWorkspace = null; }
      currentUser = user || null;
      if (window.__AE && window.__AE.onCloudStatusChange) window.__AE.onCloudStatusChange();
      if (!user) return;

      const ref = doc(db, 'workspaces', user.uid);
      unsubWorkspace = onSnapshot(ref, (snap) => {
        if (!snap.exists()) {
          // Wait for explicit save or push current local data once signed in
          return;
        }
        const data = snap.data();
        if (data && data.payloadJson && data.updatedAt !== lastCloudSyncAt) {
          lastCloudSyncAt = data.updatedAt;
          try {
            const parsed = JSON.parse(data.payloadJson);
            applyingRemote = true;
            if (window.__AE && window.__AE.applyCloudState) window.__AE.applyCloudState(parsed, data.updatedAt);
          } catch (e) {
            console.error('Failed parsing cloud state', e);
          } finally {
            applyingRemote = false;
          }
        }
      }, (err) => {
        try { handleFirestoreError(err, 'get', `workspaces/${user.uid}`); } catch (_) {}
        if (window.__AE && window.__AE.onCloudError) window.__AE.onCloudError(err.message || 'Permission error');
      });
    });
  } catch (err) {
    initError = err.message || String(err);
    console.warn('Cloud sync running in offline local mode:', initError);
    if (window.__AE && window.__AE.onCloudStatusChange) window.__AE.onCloudStatusChange();
  }
}

async function signInAndSync() {
  if (!ready || !auth) {
    throw new Error(initError || 'Cloud sync not initialized (offline mode)');
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  currentUser = cred.user;
  // Check if user already has cloud data; if so load it, else ask/save local
  const ref = doc(db, 'workspaces', currentUser.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists() && snap.data().payloadJson) {
      const data = snap.data();
      lastCloudSyncAt = data.updatedAt;
      applyingRemote = true;
      if (window.__AE && window.__AE.applyCloudState) {
        window.__AE.applyCloudState(JSON.parse(data.payloadJson), data.updatedAt);
      }
      applyingRemote = false;
      return { user: currentUser, restored: true, updatedAt: data.updatedAt };
    }
  } catch (err) {
    applyingRemote = false;
    handleFirestoreError(err, 'get', `workspaces/${currentUser.uid}`);
  }
  return { user: currentUser, restored: false };
}

async function saveToCloud(stateObj) {
  if (applyingRemote) return;
  if (!ready || !auth || !db) throw new Error('Offline mode — saved locally on device');
  if (!auth.currentUser) {
    const res = await signInAndSync();
    if (res.restored) return res;
  }
  const u = auth.currentUser;
  const updatedAt = new Date().toISOString();
  const payload = {
    ownerId: u.uid,
    payloadJson: JSON.stringify(stateObj),
    updatedAt,
    recordCount: Array.isArray(stateObj.customers) ? stateObj.customers.length : 0
  };
  if (u.email && u.emailVerified) {
    payload.ownerEmail = u.email;
  }
  const utf8Bytes = new TextEncoder().encode(payload.payloadJson).length;
  if (payload.payloadJson.length > 690000 || utf8Bytes > 800000) {
    throw new Error('Workspace size exceeds cloud limit — compress custom seal/QR image in Settings.');
  }
  const ref = doc(db, 'workspaces', u.uid);
  try {
    await setDoc(ref, payload);
    lastCloudSyncAt = updatedAt;
    return { ok: true, updatedAt };
  } catch (err) {
    handleFirestoreError(err, 'write', `workspaces/${u.uid}`);
  }
}

async function signOutCloud() {
  if (auth) await signOut(auth);
  currentUser = null;
  lastCloudSyncAt = '';
  if (window.__AE && window.__AE.onCloudStatusChange) window.__AE.onCloudStatusChange();
}

window.__AE_CLOUD = {
  getStatus: () => ({
    ready,
    user: currentUser ? { uid: currentUser.uid, email: currentUser.email, displayName: currentUser.displayName } : null,
    lastCloudSyncAt,
    initError
  }),
  signInAndSync,
  saveToCloud,
  signOutCloud
};

initCloud();
