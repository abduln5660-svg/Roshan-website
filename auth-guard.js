
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
    getAuth,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBz6X0yKlm6cebQWr6LCadjL6mxMg6f2yc",
    authDomain: "roshan-2a0e3.firebaseapp.com",
    projectId: "roshan-2a0e3",
    storageBucket: "roshan-2a0e3.firebasestorage.app",
    messagingSenderId: "802734149044",
    appId: "1:802734149044:web:d17519f8c36dfa783a36e1",
    measurementId: "G-BLY8LW8BJT"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.body.style.display = "none";

onAuthStateChanged(auth, (user) => {
    if (user) {
        document.body.style.display = "";
    } else {
        window.location.href = "login.html";
    }
});
