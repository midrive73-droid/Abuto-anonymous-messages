import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

const firebaseConfig = {

apiKey: "AIzaSyAU5jhhpdjomcPmySQND7jY_PvFqGEdsys",
  authDomain: "abuto-anonymous-messages.firebaseapp.com",
  projectId: "abuto-anonymous",

authDomain: "abuto-anonymous-messages.firebaseapp.com",

projectId: "abuto-anonymous-messages",

storageBucket: "abuto-anonymous-messages.firebasestorage.app",

messagingSenderId: "540857334315",

appId: "1:540857334315:web:b3a0a8db2a355a683cc86e"

};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);
