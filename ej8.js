//Numeros primos
const numero = parseInt(prompt("Ingrese un numero para encontrar primos:"));
let primos = [];

for (let i = 2; i <= numero; i++) {
    let esPrimo = true;
    
    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            esPrimo = false;
            break;
        }
    }
    
    if (esPrimo) {
        primos.push(i);
    }
}
alert("Ejercicio 8 - Primos del 1 al " + numero + ":\n" + primos.join(", "));