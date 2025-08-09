import { initializeApp, getApps } from "firebase/app";

const firebaseConfig = {
    projectId: "lexilearn-1sulk",
    appId: "1:107091898797:web:9a3b1a0dce1d76496df124",
    storageBucket: "lexilearn-1sulk.firebasestorage.app",
    apiKey: "AIzaSyBGEIF-J5CRtSJDWQkVMa3XyqI36lgBB2M",
    authDomain: "lexilearn-1sulk.firebaseapp.com",
    messagingSenderId: "107091898797",
};

// Initialize Firebase
let firebaseApp;
if (!getApps().length) {
  firebaseApp = initializeApp(firebaseConfig);
} else {
  firebaseApp = getApps()[0];
}

export { firebaseApp };
