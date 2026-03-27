// let tiempo, hr, mn, sg;

// //Ingreso de datos
// tiempo = prompt("Digite la hora (hh:mm:ss)");

// //Proceso 
// partes = tiempo.split(":");
// hr = parseInt(partes[0]);
// mn = parseInt(partes[1]);
// sg = parseInt(partes[2]);
// if(hr==23 & mn==59 && sg==59){
//     hr=0; mn = 0; sg = 0;
// }
// else{
//     if(mn==59 && sg==59){
//         hr+=1; mn=0; sg=0;
//     }
//     else{
//         if(sg==59){
//             mn++; sg=0;
//         }
//         else{
//             sg = sg + 1;
//         }
//     }
// }

// //SALIDA 
// document.writeln("la hora; un segundo despues, es: " + hr+":"+mn+":"+sg);

// mes = parseInt(prompt("Digite un numero entre 1 y 12"));
// switch(mes){
//     case 2 : 
//         document.writeln('este mes tiene maximo 28 dias');
//         break;
//     case 4||6||9||11:
//         document.writeln('este mes tiene 30 dias');break;
//     default:
//         document.writeln('este mes tiene 31 dias');break;
// }

// Leer un número de mes y determinar si tiene 28, 30 ó 31 días.
// Declaración de variables
// let mes;

// Ingreso de datos
// mes = parseInt(prompt("Digite un número entre 1 y 12"));
// // PROCESO
// if (mes >= 1 && mes <= 12) {
//   switch (mes) {
//     case 2:
//       document.writeln('Este mes tiene 28 días'); break;
//     case 4: case 6: case 9: case 11:
//       document.writeln('Este mes tiene 30 días'); break;
//     default:
//       document.writeln('Este mes tiene 31 días'); break;
//   }
// }
// else {
//   document.writeln('Numero Incorrecto');
// }

// Pedir el número (puedes cambiarlo directamente también)



