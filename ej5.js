//Contador de pares e impares
let pares = 0;
let impares = 0;

for (let i = 1; i <= 10; i++) {
 const numero = parseInt(prompt("Ingrese número " + i + ":"));
    
 if (numero % 2 === 0) {
     pares++;
 } else {
     impares++;
 }
}

alert("Pares: " + pares + "\nImpares: " + impares);