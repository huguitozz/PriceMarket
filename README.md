# PriceMarket Web 1.9.1

Interfaz para instalaciones existentes de PriceMarket. La vista de línea permite comparar dos activos, analizar un tramo y preparar una alerta desde el gráfico.

## Cómo usarla

En **Tipo de gráfico → Línea simple**, elige Día, Semana, Mes o Año. En **Cuenta y ajustes → Gráfico al iniciar** puedes guardar tu vista predeterminada. El modo avanzado conserva las velas, las herramientas de dibujo y los indicadores.

| Acción | Resultado |
| --- | --- |
| Mover el cursor o usar las flechas | La cabecera indica el precio histórico y su variación desde el primer punto. |
| Arrastrar o usar Mayús y las flechas | Queda seleccionado un tramo y se muestra su variación en orden cronológico. |
| Pulsar Escape o Quitar tramo | Vuelve la última cotización disponible. |
| Pulsar Comparar | Se puede elegir un activo del seguimiento o buscar otro por nombre o símbolo. |
| Pulsar Alerta tras marcar un tramo | Abre un borrador con el precio del punto elegido si la moneda coincide. Solo se guarda al confirmar. |
| Ordenar seguimiento | Permite ordenar por subida, caída o símbolo y recuperar el orden original. |

## Interpretación de los datos

- El periodo termina en el último dato disponible del proveedor. La cobertura depende del histórico y de las sesiones de mercado. Si falla la consulta diaria de cinco minutos, se intenta una consulta horaria.
- Al comparar, las dos series parten de cero y muestran su rentabilidad porcentual en sus respectivas monedas, sin conversión. Se conserva el último dato de cada intervalo UTC con valores positivos en ambos activos. Los horarios de cierre pueden diferir. Los intervalos sin coincidencia se omiten y los puntos tienen separación uniforme.
- La diferencia en puntos porcentuales (pp) es la variación del activo principal menos la del segundo. En una medición se calcula entre los extremos del tramo. La escala de ambas líneas sigue mostrando la referencia del primer intervalo común.
- El resumen lateral se refiere al periodo representado, no al tramo marcado. La caída máxima es el mayor descenso desde un máximo previo de la serie hasta un punto posterior. En la vista individual el último punto puede incorporar la cotización en directo.
- El resumen de seguimiento distingue los valores con cambios diarios conocidos de los que no tienen datos recientes. El orden elegido es temporal.

## Integración y pruebas

Despliega los archivos de `public/` junto con sus subdirectorios en la instalación existente. Conserva el resto de los recursos, incluidos `chart.js`, `valuation.mjs`, los logos, el favicon y el servicio `/api/`. Este repositorio contiene la actualización de la interfaz y requiere el servidor de PriceMarket.

Para comprobar los cálculos, las mediciones y la precisión del formulario con Node.js, ejecuta `node --test tests/series.test.cjs` en la raíz del repositorio. Las pruebas utilizan datos sintéticos.

## Cotizaciones de cripto

Para PriceMarket 2.1, aplica `deploy/crypto_aliases.py` con `apply(bundle)` tras combinar los archivos del servidor y la web, antes de escribirlos. Conserva los símbolos guardados y traduce SUI, UNI y TON al consultar gráficos, alertas y precios en directo. No apliques el cambio a las acciones que comparten ticker.

Ejecuta `node tests/catalog.test.cjs` desde la raíz para comprobar las asignaciones de iconos. Los nuevos SVG proceden de [Switcheo/token-icons](https://github.com/Switcheo/token-icons/tree/master/tokens). Las marcas pertenecen a sus titulares.
