import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth/cordova";
import { addDoc, collection } from "firebase/firestore/lite";

const firebaseConfig = {
    apiKey: "AIzaSyBtD0w6arq5x1ImDGJxOjbsGGQwNZk9EQw",
    authDomain: "web-netflix-c430a.firebaseapp.com",
    projectId: "web-netflix-c430a",
    storageBucket: "web-netflix-c430a.firebasestorage.app",
    messagingSenderId: "933798298394",
    appId: "1:933798298394:web:c4c93f47992ec66c9562a3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)
const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password)
        const user = res.user
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authprovider: "local",
            email

        })
    } catch (error) {
        console.log(error);
        alert(error)


    }
}