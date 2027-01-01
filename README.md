# PriceMarket Web 1.8.3

Actualización de la interfaz web para instalaciones existentes de PriceMarket.

## Vista de línea simple

En **Tipo de gráfico → Línea simple** puedes elegir Día, Semana, Mes o Año. Los periodos se cuentan hacia atrás desde el último dato disponible. La cobertura depende del proveedor. Pasa el ratón o desliza el dedo sobre el gráfico para consultar precios de cierre.

En **Cuenta y ajustes → Gráfico al iniciar** puedes guardar el periodo inicial en tu cuenta o volver a la vista avanzada.

## Precio histórico en la versión 1.8.3

Al recorrer la línea con el cursor o las flechas, el precio principal muestra el valor seleccionado y el porcentaje refleja la variación desde el inicio del periodo hasta ese punto. Al salir del gráfico o pulsar Escape, vuelve la última cotización disponible.

## Mejoras de la versión 1.8.2

- Acceso rápido entre la línea simple y el gráfico avanzado en pantallas grandes.
- Línea de referencia al precio de inicio y etiquetas de cierre mínimo y máximo.
- Consulta de cierres con las flechas, Inicio y Fin. Escape cancela la selección. La lectura se conserva al actualizar los precios.
- Si faltan datos de cinco minutos en la vista diaria, se intenta obtener el histórico por horas y se indica el respaldo en pantalla.
- La vista simple suspende las consultas de comparación del segundo gráfico.

## Integración

Esta actualización contiene tres archivos que deben desplegarse juntos en el directorio `public/` de la aplicación existente.

- `index.html` carga la interfaz.
- `session.js` gestiona la sesión y la sincronización de preferencias.
- `app.js` incorpora la vista simple y el selector de periodos.

Conserva el resto de la instalación, incluidos `chart.js`, `style.css`, `valuation.mjs`, los logos y el servicio `/api/`. El repositorio solo contiene la actualización web. Para ejecutarla se necesita el servidor de PriceMarket.
