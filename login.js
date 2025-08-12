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
/*function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
    .then(async (result) => {
      const usuario = result.user;
      console.log('Usuario autenticado con Google:', usuario);
      const credentials = await signInWithGoogle(auth,provider)
    })
    .catch((error) => {
      console.error("Error al iniciar sesión con Google: ", error.message);
      alert("Error al iniciar sesión con Google: " + error.message);
    });
}*/

const googleButton = document.querySelector('#btn-google')

googleButton.addEventListener('click', async () => {

const provider = new GoogleAuthProvider()
try {
const credentials = await signInWithPopup(auth, provider);
console.log(credentials);
window.location.href = `aleluya.html?imgurl=${credentials.user.photoURL}&name=${credentials.user.displayName}`;

} catch (error) { console.log(error)

}
})


// Asignar evento al botón de Google
//document.getElementById("btn-google").addEventListener("click", signInWithGoogle);
console.log('Autenticación con Google habilitada.');