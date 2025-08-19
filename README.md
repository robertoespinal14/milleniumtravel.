# Millenium Travel Tours — Next.js (Vercel)

Sitio listo para Vercel con búsqueda de vuelos (Amadeus) y **markup** en servidor.

## Despliegue rápido en Vercel
1. Crea proyecto en https://vercel.com/new → **Importar** desde ZIP/carpeta o repositorio.
2. Vercel detecta Next.js automáticamente (build `next build`).
3. En **Project → Settings → Environment Variables**, agrega:
   - `AMADEUS_CLIENT_ID` = tu API Key
   - `AMADEUS_CLIENT_SECRET` = tu API Secret
   - `AMADEUS_ENV` = `test` (o `production` cuando ya tengas acceso)
   - `MARKUP_FLIGHT_PER_PAX_USD` = `40` (ajusta a tu política)
4. Deploy. Obtendrás una URL tipo `https://tuapp.vercel.app`.

## Cómo funciona el markup
El endpoint `/api/flight-search` suma **$40 USD por pasajero** a `price.grandTotal` del API de Amadeus y devuelve `total` al cliente. Esto evita manipulación en el front y simplifica la lógica. Cambia el valor con `MARKUP_FLIGHT_PER_PAX_USD`.

## Credenciales y producción
- **Amadeus Self-Service** (test/prod) usa OAuth 2.0 Client Credentials para emitir `access_token`. 
- Para emisión completa con BSP/ARC usando tu IATA en el GDS, revisa los requisitos de **Amadeus Travel APIs (Enterprise)**.

## Reemplaza assets
Pon tu logo oficial y fotos reales en `/public` y actualiza referencias si hace falta.
