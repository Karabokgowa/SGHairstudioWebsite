// firebase.js: shared Firebase setup. Both pages import from here.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp,
    query,
    orderBy,
    onSnapshot,
    updateDoc,
    doc,
    deleteDoc,
    writeBatch,
    where,
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

// Paste YOUR config from Firebase console > Project settings > Your apps > Web app
const firebaseConfig = {
    apiKey: 'AIzaSyAMf4zjDxbxYjDg78gQfN_eO2QVdf2jq9c',
    authDomain: 'sghairstudio-58c28.firebaseapp.com',
    projectId: 'sghairstudio-58c28',
    storageBucket: 'sghairstudio-58c28.firebasestorage.app',
    messagingSenderId: '425786327736',
    appId: '1:425786327736:web:16cae3b0a0d8de5f0aea4d',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const bookingsRef = collection(db, 'bookings');
export {
    collection,
    doc,
    addDoc,
    updateDoc,
    deleteDoc,
    writeBatch,
    serverTimestamp,
    query,
    where,
    orderBy,
    onSnapshot,
};
