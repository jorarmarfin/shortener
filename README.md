# Servicio de Redirección de Enlaces

Este es un simple servicio de redirección de enlaces hecho en Node.js y Express.

## Cómo agregar nuevas rutas

Para agregar una nueva URL de redirección, sigue estos pasos:

1.  Abre el archivo `routes.json`.
2.  Agrega una nueva línea dentro de las llaves `{}` con el formato `"nuevo-codigo": "https://tu-url.com"`. Asegúrate de agregar una coma `,` al final de la línea anterior si no es la última.
3.  Guarda el archivo.
4.  Reinicia el servidor para que los cambios tomen efecto. Si estás usando `npm run dev`, el servidor se reiniciará automáticamente.

## Uso

**Iniciar el servidor en producción:**
```bash
npm start
```

**Iniciar el servidor en modo de desarrollo (con reinicio automático):**
```bash
npm run dev
```

**Generar un nuevo código aleatorio:**
```bash
node generate-code.js
```
