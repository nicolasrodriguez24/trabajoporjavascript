// ===== EJERCICIO 2 =====
let celsius = prompt("Ejercicio 2: Ingresa la temperatura en Celsius:");
celsius = Number(celsius);

let fahrenheit = (celsius * 9/5) + 32;
let kelvin = celsius + 273.15;

alert(
    "EJERCICIO 2\n" +
    "Celsius: " + celsius + "\n" +
    "Fahrenheit: " + fahrenheit + "\n" +
    "Kelvin: " + kelvin
);