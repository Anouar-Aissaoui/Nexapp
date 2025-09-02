// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDVdf5t8B2Qc1Ln2rvthL-W7k8SuX0xUNw",
  authDomain: "appsgrid-3c5uo.firebaseapp.com",
  projectId: "appsgrid-3c5uo",
  storageBucket: "appsgrid-3c5uo.appspot.com",
  messagingSenderId: "383804880582",
  appId: "1:383804880582:web:8a7324c6ad131f4378c9c7"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export { app };
