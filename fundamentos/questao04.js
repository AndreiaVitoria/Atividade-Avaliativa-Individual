/*
    Faça um programa que verifique dois números. 
    O retorno deverá ser true se um dos números é 30 ou se a soma dos dois é 30. 
*/

function verificaTrinta(num1, num2) {
    return num1 === 30 || num2 === 30 || (num1 + num2) === 30;
}

console.log("---------------------");
console.log(`validação:  ${verificaTrinta(30, 5)}`);
console.log(`validação:  ${verificaTrinta(10, 20)}`);
console.log(`validação:  ${verificaTrinta(15, 15)}`);
console.log(`validação:  ${verificaTrinta(12, 5)}`); 
console.log("---------------------");