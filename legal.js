/*! © 2026 Julián Estigarribia · Thrift · Todos los derechos reservados. Prohibida su copia, reproducción o distribución sin autorización escrita. */
// Páginas legales: contacto público + idioma (español / inglés).
const MAIL_CONTACTO = 'julianestigarribia15@gmail.com';
const mailHtml = '<a href="mailto:' + MAIL_CONTACTO + '">' + MAIL_CONTACTO + '</a>';
['mail', 'mail2'].forEach(id => { const m = document.getElementById(id); if (m && MAIL_CONTACTO) m.innerHTML = mailHtml; });
function setL(l) {
  const en = l == 'en';
  document.getElementById('es').hidden = en; document.getElementById('en').hidden = !en;
  document.documentElement.lang = en ? 'en' : 'es-AR';
  const ti = document.querySelector('title'); if (!ti.dataset.es) ti.dataset.es = ti.textContent;
  ti.textContent = en ? ti.dataset.en : ti.dataset.es;
  try { localStorage.setItem('th_lang', JSON.stringify(l)); } catch (e) { }
  return false;
}
let _l = 'es';
try { _l = JSON.parse(localStorage.getItem('th_lang')) || ''; } catch (e) { }
if (!_l) _l = (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
setL(_l);
