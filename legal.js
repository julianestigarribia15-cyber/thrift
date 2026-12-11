// Dato de contacto público de las páginas legales. Completar cuando se defina (se muestra en privacidad.html).
const MAIL_CONTACTO = 'julianestigarribia15@gmail.com';
const m = document.getElementById('mail');
if (m && MAIL_CONTACTO) m.innerHTML = '<a href="mailto:' + MAIL_CONTACTO + '">' + MAIL_CONTACTO + '</a>';
