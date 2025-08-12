import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";
import { getAnalytics } from 'https://www.gstatic.com/firebasejs/10.9.0/firebase-analytics.js';

// Configuración de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAJNSQ9lJ9zdr5VxtzAngqaLj0qb3qEGAw",
    authDomain: "final1-26299.firebaseapp.com",
    projectId: "final1-26299",
    storageBucket: "final1-26299.firebasestorage.app",
    messagingSenderId: "155289662876",
    appId: "1:155289662876:web:e32b4a9232788a46c5c459",
    measurementId: "G-C2CXXQX39E"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const analytics = getAnalytics(app);

// Función para iniciar sesión con Google
function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
    .then((result) => {
      const user = result.user;
      console.log('Usuario autenticado con Google:', user);
      window.location.href = "aleluya.html";
    })
    .catch((error) => {
      console.error("Error al iniciar sesión con Google: ", error.message);
      alert("Error al iniciar sesión con Google: " + error.message);
    });
}

// Asignar evento al botón de Google
document.getElementById("btn-google").addEventListener("click", signInWithGoogle);

console.log('Autenticación con Google habilitada.');