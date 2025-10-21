// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBixvuUVBKnvQh7RuwIOztjrZpxxhlprv4",
//   authDomain: "dragon-news-app-fdcbe.firebaseapp.com",
//   projectId: "dragon-news-app-fdcbe",
//   storageBucket: "dragon-news-app-fdcbe.firebasestorage.app",
//   messagingSenderId: "94369169693",
//   appId: "1:94369169693:web:6cf909b2c416c73fbd21f4"
// };
const firebaseConfig = {
  apiKey: import.meta.env.VITE_apiKey,
  authDomain: import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env.VITE_appId,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;