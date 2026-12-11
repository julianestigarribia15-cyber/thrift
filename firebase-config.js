// Configuración de Firebase (cuentas con Google / email). Es pública por diseño (clave de app web).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyArsTrVvnc9-d98eNt55JDDp5XcpCkcWIg",
  authDomain: "thrift-6c33a.firebaseapp.com",
  projectId: "thrift-6c33a",
  storageBucket: "thrift-6c33a.firebasestorage.app",
  messagingSenderId: "709387297239",
  appId: "1:709387297239:web:a54b512d9fff16917b2b92",
  measurementId: "G-7QZTG22V3R"
};

// Los precios se actualizan solos cada día desde GitHub Pages (workflow "Actualizar precios SEPA").
// Si esta fuente no responde, la app usa la copia incluida en el sitio (carpeta data/).
window.DATA_BASE = "https://julianestigarribia15-cyber.github.io/thrift/";
