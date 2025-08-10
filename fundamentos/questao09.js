/*
  Escreva um programa que calcule a soma dos tamanhos de todas as palavras em uma frase.
*/

function somaTamanhos(frase) {
  const palavras = frase.split(' ');
  let soma = 0;

  for (let palavra of palavras) {
    soma += palavra.length;
  }

  return soma;
}

console.log("---------------------");
const frase = "Eu gosto de programar em JavaScript";
console.log(somaTamanhos(frase));
console.log("---------------------");
