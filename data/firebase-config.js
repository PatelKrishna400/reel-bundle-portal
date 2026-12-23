// Firebase Configuration for Pixora Digital Store
const firebaseConfig = {
  apiKey: "AIzaSyAugruuDGiy1N7mjVQHCM5B6Up7cHZC_PI",
  authDomain: "gen-lang-client-0805644950.firebaseapp.com",
  databaseURL: "https://gen-lang-client-0805644950-default-rtdb.firebaseio.com",
  projectId: "gen-lang-client-0805644950",
  storageBucket: "gen-lang-client-0805644950.firebasestorage.app",
  messagingSenderId: "665849139059",
  appId: "1:665849139059:web:d0f38f3eae236f69fb7f06"
};

if (typeof firebase !== "undefined") {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  window.firebaseDB = firebase.database();
}
