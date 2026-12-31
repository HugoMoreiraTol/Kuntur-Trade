// Estas pruebas ejecutan el cálculo de index.html sin instalar bibliotecas.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const codigo = html.split('<script>')[1].split('// La interfaz')[0];
const {unidades, cotizar} = runInNewContext(codigo + '\n({unidades, cotizar})');

// Comprueba qué criterio de cobro se aplica.
assert.equal(unidades(1, 750, 500), 1.5);
assert.equal(unidades(1, 750, 1000), 1);
assert.equal(unidades(2.6, 452, 500), 2.6);

// Volumen en m³, peso en kg, flete A y flete B en centavos.
const ejemplos = [
  [1, 750, 12000, 10000],
  [1, 500, 8000, 10000],
  [1, 625, 10000, 10000],
  [2.6, 452, 20800, 26000],
  [1, 1600, 25600, 16000]
];
for (const [volumen, peso, esperadoA, esperadoB] of ejemplos) {
  const a = cotizar(volumen, peso, 500, 80);
  const b = cotizar(volumen, peso, 1000, 100);
  assert.equal(a.centavos, esperadoA);
  assert.equal(b.centavos, esperadoB);
}
assert.equal(cotizar(1, 500, 1000, 0).centavos, 0);
assert.equal(cotizar(1.005, 200, 500, 1).centavos, 101);
console.log('Las 15 comprobaciones pasaron.');
