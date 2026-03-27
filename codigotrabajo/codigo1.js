// ===== EJERCICIO 1 =====
let numero = prompt("Ejercicio 1: Ingresa un número entero de 8 cifras:");

if (numero.length !== 8 || isNaN(numero)) {
    alert("Número inválido. Debe tener 8 cifras.");
} else {
    let d = numero.split("").map(Number);

    alert(
        "EJERCICIO 1\n" +
        "a) Suma del centro: " + (d[3] + d[4]) + "\n" +
        "b) Multiplicación de extremos: " + (d[0] * d[7]) + "\n" +
        "c) Resta 7ª - 2ª: " + (d[6] - d[1]) + "\n" +
        "d) Potencia 3ª ^ 6ª: " + (d[2] ** d[5])
    );
}