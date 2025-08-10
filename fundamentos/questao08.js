/*
  Escreva um programa que exiba uma frase ao inverso.
*/

function inverterFrase(frase) {
  let invertida = '';

  for (let i = frase.length - 1; i >= 0; i--) {
    invertida += frase[i];
  }

  return invertida;
}

const fraseOriginal = "Olá, tudo bem?";
const fraseInvertida = inverterFrase(fraseOriginal);

console.log("---------------------");
console.log(fraseInvertida);
console.log("---------------------");