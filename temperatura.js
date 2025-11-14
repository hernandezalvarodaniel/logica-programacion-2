const prompt = require("prompt-sync")();
let temperatura; 

while(true){
    console.log("Conversor de temperatura de Celsius a grados Fahrenheit y Kelvin")
    temperatura= prompt("Ingrese el valor de temperatura en grados Celsius: ")
    if (isNaN(temperatura) || temperatura.trim() === "") {
    console.log("Eso no es un número. Intenta de nuevo.");
  } else {
    temperatura = Number(temperatura);  // convertir a número
    fahrenheit= (9*temperatura/5)+32;
    kelvin=temperatura+273.15;
    console.log("Grados kelvin:"+kelvin)
    console.log("Grados Fahrenheit:"+fahrenheit)

    break;
  }

}