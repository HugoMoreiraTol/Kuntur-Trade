# Kuntur Trade · Comparador de fletes

Compara dos tarifas marítimas para la misma carga. Incluye un ejemplo de Shenzhen a Guayaquil con precios ficticios. El cálculo funciona sin conexión, sin registro y sin bibliotecas externas.

## Primeros 15 minutos

1. Abre `index.html` en el navegador de tu computadora. Si ves una vista previa fija, descarga el archivo y ábrelo directamente en el navegador.
2. Deja el volumen en 1 m³. Antes de cambiar el peso de 750 a 500 kg, intenta adivinar qué oferta costará menos. Encuentra el peso al que empatan.
3. Despliega **Aprende con el código**. La función `unidades` toma tres datos y devuelve la cantidad de RT que se cobrarán. La instrucción `Math.max` elige el mayor de dos valores.

## Primer cambio de código

Abre una copia de `index.html` en un editor de texto plano. Busca el comentario `PRIMERA LECCIÓN` en la sección de JavaScript. Imagina que ambos agentes empiezan a cobrar un mínimo de 1 RT por envío.

Cambia esta línea

```js
return Math.max(m3, porPeso);
```

por esta otra

```js
return Math.max(1, m3, porPeso);
```

Guarda el archivo y vuelve a cargarlo en el navegador. Prueba con 0,4 m³ y 100 kg. Con las tarifas de ejemplo, los costos pasan de USD 32 y USD 40 a USD 80 y USD 100. La función que acabas de editar ahora compara tres valores. Si conservas el cambio, actualiza también las explicaciones sobre mínimos y el criterio de cobro.

## Qué calcula la versión original

Para cada oferta, las RT facturables se calculan tomando el mayor valor entre el volumen en m³ y el peso bruto en kg dividido entre los kg por RT. Cada RT se multiplica por la tarifa en dólares. Los totales se redondean a centavos antes de compararse.

Introduce los números sin separador de miles. Para los decimales puedes usar coma o punto. Cada oferta tiene su propia equivalencia de peso. El modelo admite fracciones de RT y excluye mínimos, redondeos de RT, gastos en origen y destino, seguros, impuestos y recargos. Comprueba las condiciones del agente antes de usar una cotización comercial.

## Pruebas opcionales

Si ya tienes Node.js, ejecuta `node pruebas.mjs` desde la carpeta del proyecto. Las 15 comprobaciones cubren los criterios de peso y volumen, un empate, una tarifa cero y el redondeo de importes. No necesitas Node.js para abrir la calculadora.

## Siguiente mejora

Prueba a añadir un gasto fijo por oferta. Con los datos iniciales, sumar USD 25 solo a la opción B debería cambiar la elección a la opción A. Documenta un ejemplo y añade una prueba para que otro usuario pueda comprobarlo.

Esta es una versión de práctica. Antes de publicarla, elige una licencia de código abierto y usa únicamente ejemplos que puedas compartir.
