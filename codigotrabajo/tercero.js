let valor = parseFloat(prompt("Ingrese la medida de longitud:"));
let unidad = prompt("Ingrese la unidad (KM = Kilómetros, MI = Millas, M = Metros):").toUpperCase();

let metros;

// Convertir todo a metros primero
switch(unidad) {
    case 'KM': metros = valor * 1000; break;
    case 'MI': metros = valor * 1609.34; break;
    case 'M':  metros = valor; break;
    default: alert("Unidad no válida");
}

if (metros !== undefined) {
    let km = metros / 1000;
    let mi = metros / 1609.34;
    
    alert(`Resultados de conversión:
    - En Kilómetros: ${km.toFixed(4)} km
    - En Millas: ${mi.toFixed(4)} mi
    - En Metros: ${metros.toFixed(2)} m`);
}