import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js';
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
} from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js';

const firebaseConfig = {
    apiKey: 'AIzaSyCn9YfhsO7fiSaqjid9C3Lq2aewt4ni31I',
    authDomain: 'login-d1e40.firebaseapp.com',
    projectId: 'login-d1e40',
    storageBucket: 'login-d1e40.firebasestorage.app',
    messagingSenderId: '327258360225',
    appId: '1:327258360225:web:1f96fb0139779d89b923e0',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = 'english';
const provider = new GoogleAuthProvider();

const googleSignIn = document.getElementById('signin');
googleSignIn.addEventListener('click', function () {
    const auth = getAuth();
    signInWithPopup(auth, provider)
        .then((result) => {
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential.accessToken;

            const user = result.user;
            console.log(user);
            window.location.href = '../success.html';
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;

            const email = error.customData.email;

            const credential = GoogleAuthProvider.credentialFromError(error);
        });
});
