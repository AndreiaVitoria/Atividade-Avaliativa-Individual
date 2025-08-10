/*
    Escreva um programa que determine se uma palavra está presente ou não em uma frase. 
*/

function palavraNaFrase(frase, palavra) {
  const fraseMinuscula = frase.toLowerCase();
  const palavraMinuscula = palavra.toLowerCase();

  return fraseMinuscula.includes(palavraMinuscula);
}

const frase = "O rato roeu a roupa do rei de Roma";
const palavra = "roupa";

console.log("---------------------");
if (palavraNaFrase(frase, palavra)) {
  console.log(`A palavra "${palavra}" está presente na frase.`);
} else {
  console.log(`A palavra "${palavra}" NÃO está presente na frase.`);
}
console.log("---------------------");