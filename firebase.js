import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
          apiKey: "AIzaSyDhEMsuAUTVqlqpjuj0JYUO7AUcGciilF4",
          authDomain: "cosmix-8ca98.firebaseapp.com",
          databaseURL: "https://cosmix-8ca98-default-rtdb.firebaseio.com",
          projectId: "cosmix-8ca98",
          storageBucket: "cosmix-8ca98.firebasestorage.app",
          messagingSenderId: "365282054059",
          appId: "1:365282054059:web:a4aff8225e3cc733c0ccee",
          measurementId: "G-4QDPBXYGJP"
};

const app = initializeApp(firebaseConfig);
export const database = getFirestore(app);