//cajero automático
const monto = parseInt(prompt("Ingrese monto a retirar:"));
let resto = monto;

const billetes100 = Math.floor(resto / 100);
resto = resto % 100;

const billetes50 = Math.floor(resto / 50);
resto = resto % 50;

const billetes20 = Math.floor(resto / 20);
resto = resto % 20;

const billetes10 = Math.floor(resto / 10);

let resultado = "Ejercicio 7 - Cajero Automático\n";
resultado += "monto: " + monto + "\n";
resultado += "billetes de 100: " + billetes100 + "\n";
resultado += "billetes de 50: " + billetes50 + "\n";
resultado += "billetes de 20: " + billetes20 + "\n";
resultado += "billetes de 10: " + billetes10;

alert(resultado);