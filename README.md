# Una noche para recordar · 2026 → 2027

Una experiencia web de celebración, en español, para despedir 2026 y recibir 2027. Incluye una portada con fuegos artificiales, galería de imágenes optimizadas, recuerdos positivos, un espacio para escribir una intención, una melodía ambiental generada en el navegador y una celebración con confeti.

## Empezar

No necesita compilación ni dependencias. Abre `index.html` en un navegador moderno. Para servirlo en local, puedes usar cualquier servidor estático, por ejemplo:

```sh
python3 -m http.server 8000
```

Después visita `http://localhost:8000`.

## Personalizar

- Edita los textos y las anécdotas modelo en `index.html` para añadir recuerdos reales, nombres, fotos y dedicatorias.
- Cambia los colores, la tipografía y la composición en `styles.css`.
- La música es un motivo instrumental breve sintetizado localmente con Web Audio API en `app.js`; comienza solo al pulsar «Activar música», no reproduce canciones protegidas ni requiere archivos de audio.
- La intención se guarda en `localStorage` únicamente en el dispositivo y navegador de quien la escribe. No se envía a ningún servidor.

## Accesibilidad y compatibilidad

La página incluye etiquetas semánticas, estados accesibles para controles, campos etiquetados, mensajes anunciados por lectores de pantalla, diseño adaptable y respeto por `prefers-reduced-motion`. El sonido requiere un navegador con Web Audio API y una interacción explícita del usuario. Las fuentes remotas son una mejora visual; se usan alternativas del sistema si no están disponibles.

## Comprobación rápida

Abre la página y comprueba el salto a recuerdos, el control de música, la persistencia de la intención, el botón del deseo y la visualización en anchuras móviles. No hay suite automatizada configurada todavía.
