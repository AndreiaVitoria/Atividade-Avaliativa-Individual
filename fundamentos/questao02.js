/*
    Escreva um programa em Javascript que calcule a área de um triângulo. 
    Você pode fornecer os valores de cada lado em variáveis separadas ou em uma lista de valores.
*/

let a = 5;
let b = 6;
let c = 7;

function calcAreaTriangulo(a, b, c){
    let p = (a + b + c) / 2;
    return Math.sqrt(p * (p - a) * (p - b) * (p - c)).toFixed(2);
}

console.log("---------------------");
console.log(`A área do triângulo é: ${calcAreaTriangulo(a, b, c)}`);
console.log("---------------------");