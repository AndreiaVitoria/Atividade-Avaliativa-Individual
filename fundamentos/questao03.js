/*
    Escreva um programa que faça a conversão de temperaturas entre Celsius e Fahrenheit.
*/

function celsiusParaFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function fahrenheitParaCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

let tempC = 25;
let tempF = 77;

console.log("---------------------");
console.log(`${tempC}°C = ${celsiusParaFahrenheit(tempC).toFixed(2)}°F`);
console.log(`${tempF}°F = ${fahrenheitParaCelsius(tempF).toFixed(2)}°C`);
console.log("---------------------");
