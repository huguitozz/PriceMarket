# PriceMarket Web 1.8

Actualización de la interfaz web para instalaciones existentes de PriceMarket.

## Vista de línea simple

En **Tipo de gráfico → Línea simple** puedes elegir Día, Semana, Mes o Año. Los periodos se cuentan hacia atrás desde el último dato disponible. La cobertura depende del proveedor. Pasa el ratón o desliza el dedo sobre el gráfico para consultar precios de cierre.

En **Cuenta y ajustes → Gráfico al iniciar** puedes guardar el periodo inicial en tu cuenta o volver a la vista avanzada.

## Integración

Esta actualización contiene tres archivos que deben desplegarse juntos en el directorio `public/` de la aplicación existente.

- `index.html` carga la interfaz.
- `session.js` gestiona la sesión y la sincronización de preferencias.
- `app.js` incorpora la vista simple y el selector de periodos.

Conserva el resto de la instalación, incluidos `chart.js`, `style.css`, `valuation.mjs`, los logos y el servicio `/api/`. El repositorio solo contiene la actualización web. Para ejecutarla se necesita el servidor de PriceMarket.
