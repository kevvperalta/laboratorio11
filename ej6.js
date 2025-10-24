//Tabla de multiplicar
const numero = parseInt(prompt("Ingrese un numero para la tabla:"));
let tabla = "Tabla del " + numero + "\n";

for (let i = 1; i <= 12; i++) {
    tabla += numero + " x " + i + " = " + (numero * i) + "\n";
}

alert(tabla);