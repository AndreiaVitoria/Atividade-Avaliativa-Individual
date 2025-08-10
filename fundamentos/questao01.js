/*
  Escreva um programa em Javascript que exiba propriedades de data e hora no seguinte
  formato:
  ◦ Hoje é: [dia da semana].
  ◦ A hora atual é: [hora atual no formato de HH:MM:SS].
*/


const agora = new Date();

const diasSemana = {
  0:   "domingo",
  1: "segunda-feira", 
  2: "terça-feira",
  3: "quarta-feira",
  4: "quinta-feira",
  5: "sexta-feira",
  6: "sábado"
}

const diaSemana = diasSemana[agora.getDay()];

const horas = String(agora.getHours()).padStart(2, "0");
const minutos = String(agora.getMinutes()).padStart(2, "0");
const segundos = String(agora.getSeconds()).padStart(2, "0");

console.log("---------------------");
console.log(`Hoje é: ${diaSemana}.`);
console.log(`A hora atual é: ${horas}:${minutos}:${segundos}.`);
console.log("---------------------");