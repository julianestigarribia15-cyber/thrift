# Thrift en Google Play — guía y textos listos para copiar

Gráficos ya generados (en `D:\ASPEN-videos\play-store\thrift\`):
- `icono-512.png` (ícono 512×512)
- `grafico-de-funciones-1024x500.png`
- `capturas\1-inicio … 7-perfil.png` (7 capturas de teléfono 1080×2160; Play pide mínimo 2, usar 6–8)

## 1. Pasos (en orden)
1. Cuenta de desarrollador (ya en proceso). Cuenta personal nueva = **prueba cerrada con 12 testers durante 14 días** antes de producción (confirmarlo en la consola).
2. Crear la app en Play Console: nombre «Thrift: Ahorrá en el súper», idioma ES (Argentina), tipo App, **Gratis**.
3. Armar el AAB con https://www.pwabuilder.com → URL `https://thrift-ahorro-ar.netlify.app` → Android → Google Play.
   - Package ID sugerido: `com.thriftahorro.app` (NO se puede cambiar después). Nombre: Thrift. Versión 1.
   - Dejar que PWABuilder genere la clave de firma; guardar el `.keystore` y contraseñas en D: y en una copia aparte. Sin eso no se puede actualizar la app.
4. Subir el AAB a **Prueba cerrada**, activar Play App Signing, sumar los 12 testers (mails de Gmail).
5. Vincular app y sitio: copiar la huella SHA-256 de Play Console → Integridad de la app → y avisarme para ponerla en `/.well-known/assetlinks.json` del sitio (sin eso la app muestra la barra del navegador).
6. Completar la ficha (sección 2), los formularios (secciones 3–5) y enviar a revisión. La primera revisión tarda de 1 a 7 días.

## 2. Ficha de la tienda
**Nombre (30)**: Thrift: Ahorrá en el súper
**Descripción corta (80)**:
- ES: Compará precios reales del súper y la farmacia, armá tu lista y ahorrá.
- EN: Compare real supermarket and pharmacy prices, build your list and save.

**Categoría**: Compras (Shopping) · **Etiquetas**: ahorro, supermercado, precios, ofertas, recetas
**Correo de contacto**: julianestigarribia15@gmail.com · **Sitio web**: https://thrift-ahorro-ar.netlify.app
**Política de privacidad**: https://thrift-ahorro-ar.netlify.app/privacidad.html
**Borrar cuenta (URL requerida)**: https://thrift-ahorro-ar.netlify.app/borrar-cuenta.html

**Descripción larga (ES)**:
```
Thrift te ayuda a gastar menos en tus compras de todos los días, con precios reales y actualizados.

🛒 PRECIOS REALES DE TU ZONA
Compará el precio de miles de productos en supermercados, mayoristas, comercios de barrio, farmacias y más cerca tuyo. Los precios vienen de SEPA, el sistema oficial de precios de la Secretaría de Comercio de Argentina, y se actualizan todos los días.

📋 ARMÁ TU LISTA Y MIRÁ DÓNDE CONVIENE
Sumá lo que necesitás y Thrift te muestra en qué comercio te sale más barata la compra completa.

🍲 PLATOS Y MENÚ SEMANAL
Más de 150 recetas con lo que tenés que comprar, cuánto sale cada plato y un menú armado para toda la semana. Ordenalas por precio y elegí las más baratas.

📷 ESCANEÁ Y COMPARÁ
Escaneá el código de barras de un producto y mirá al instante dónde está más barato.

🔔 ALERTAS DE PRECIO
Avisos cuando baja el precio de lo que comprás. 

🗺️ MAPA DE COMERCIOS
Encontrá los comercios más cercanos y armá tu recorrido.

🌎 Español e inglés, modo letra grande y funciona también sin internet con los últimos precios que viste.

Gratis, sin publicidad. La cuenta es opcional.

Thrift es una app independiente. No está afiliada ni respaldada por ningún organismo del Gobierno. Los precios se toman de datos públicos y pueden diferir del precio en góndola; verificá siempre en el comercio. Las recetas y la información nutricional son aproximadas y no reemplazan a un profesional de la salud.
```

**Descripción larga (EN)**:
```
Thrift helps you spend less on everyday shopping, with real, up-to-date prices.

🛒 REAL PRICES NEAR YOU
Compare the price of thousands of products at supermarkets, wholesalers, neighborhood stores, pharmacies and more. Prices come from SEPA, the official price system of Argentina's Secretariat of Commerce, updated every day.

📋 BUILD YOUR LIST, SEE WHERE IT'S CHEAPEST
Add what you need and Thrift shows which store gives you the lowest total.

🍲 MEALS AND WEEKLY MENU
150+ recipes showing what to buy and what each dish costs, plus a menu for the whole week. Sort by price and pick the cheapest.

📷 SCAN AND COMPARE
Scan a product's barcode and instantly see where it's cheapest.

🔔 PRICE ALERTS
Get notified when the price of something you buy drops.

🗺️ STORE MAP
Find the nearest stores and plan your route.

🌎 Spanish and English, large-text mode, and it works offline with the latest prices you saw.

Free, no ads. An account is optional.

Thrift is an independent app. It is not affiliated with or endorsed by any government body. Prices come from public data and may differ from the shelf price; always check in store. Recipes and nutrition info are approximate and don't replace a health professional.
```

## 3. Formulario «Seguridad de los datos» (respuestas)
- ¿Recopila o comparte datos? **Sí**.
- **Datos recopilados** (todos opcionales, solo si el usuario crea cuenta o envía algo):
  - Información personal → **Nombre**, **Dirección de correo** (cuenta). Finalidad: funcionalidad de la app, administración de la cuenta.
  - Fotos y videos → **Fotos** (foto de producto que el usuario decide enviar). Finalidad: funcionalidad de la app.
  - Actividad en la app → **Otro contenido generado por el usuario** (reportes de precio). Finalidad: funcionalidad de la app.
  - Identificadores → **ID de usuario** (Firebase). Finalidad: funcionalidad/cuenta.
- **Ubicación: NO se recopila** (se procesa solo en el dispositivo para calcular cercanía y no se envía a los servidores). Si Google lo pide, aclarar «procesada en el dispositivo».
- **Compartido con terceros: No** (Firebase y Netlify actúan como proveedores de servicio que procesan en nuestro nombre).
- **Cifrado en tránsito: Sí** (HTTPS). 
- **¿Pueden pedir que se borren sus datos? Sí** → URL: https://thrift-ahorro-ar.netlify.app/borrar-cuenta.html
- Contador de visitas: es un número agregado por día, sin identificadores → no se declara.

## 4. Clasificación de contenido (IARC)
Contestar **No** a violencia, sexo, drogas, juego de azar, lenguaje y contenido generado por usuarios sin moderar (las fotos pasan por revisión del administrador antes de publicarse, y las cuentas no tienen chat). Resultado esperado: apta para todo público.
**Público objetivo**: elegir mayores de 18 (no es una app para niños).
**Anuncios**: No. **App de noticias**: No. **Salud**: No (las recetas son orientativas).

## 5. Otras declaraciones
- **Apps de gobierno / afiliación**: declarar que NO es una app gubernamental ni está afiliada (el texto de la ficha lo aclara).
- **Acceso a la app**: no requiere cuenta ni credenciales para revisarla.
- **Permisos** (ubicación, cámara, notificaciones): se piden solo al usarlos; explicar en el formulario que la cámara escanea códigos de barras y saca fotos de productos.
- **Capturas**: usar las de `D:\ASPEN-videos\play-store\thrift\capturas\`.
