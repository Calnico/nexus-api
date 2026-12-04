# Nexus API

API Express de demostración para la actividad. Los libros se almacenan en el
servidor; la aplicación móvil los obtiene mediante peticiones HTTP.

```powershell
npm install
npm start
```

Rutas:
- `GET /health`: estado del servidor.
- `GET /books`: catálogo.
- `GET /books/:id`: detalle o error 404.

Ejecuta `npm test` para comprobar las rutas.

Para probar desde un móvil, usa la IPv4 del ordenador, no `localhost`, y la misma
red local. Si Windows lo solicita, permite Node solo en redes privadas.
Este servidor no implementa todavía autenticación ni reservas.

Antes de crear el APK de entrega, despliega esta API en un alojamiento HTTPS y
configura esa URL en la aplicación: la IP privada solo sirve para desarrollo.
