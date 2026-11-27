# Demo microapp ICP Tungurahua (inscripciones y pensiones)

Demo de propuesta hecha por Astrobrand. Solo front-end (HTML/CSS/JS), sin backend. Los datos son ficticios y se guardan en `localStorage` (clave `icpDemo.v1`) del navegador.

- `inscripcion.html`: lo que ve el estudiante (móvil). 3 pasos: carrera + horario, datos, resumen con valores referenciales. Al confirmar guarda la pre-inscripción, da un número `PRE-AAAA-NNN`, botón de WhatsApp al 098 484 3727 con los datos escritos y "Subir foto del depósito" (solo vista previa).
- `panel.html`: lo que ve secretaría (escritorio). KPIs, pre-inscripciones (incluye las del formulario) con "Confirmar matrícula", tabla con filtros, buscador, "Registrar pago" y "Recordar por WhatsApp", gráfico por carrera. "Restablecer demo" vuelve a los datos de ejemplo.
- Atajos para capturas: `inscripcion.html?demo=3` (resumen) e `inscripcion.html?demo=ok` (pantalla final). `inscripcion.html?carrera=enf` preselecciona carrera (enf, bel, maq, cor, ele, par).
- Íconos de línea Lucide (ISC) incrustados en `app.js`; logo de WhatsApp en `icons/whatsapp.svg`.
- Valores de matrícula/pensión y la promo "primera pensión gratis" son de ejemplo: se cambian en `CAREERS` dentro de `app.js`.
