//Calcular promedio con validación
let suma = 0;

for (let i = 1; i <= 5; i++) {
 let nota = parseFloat(prompt("Ingrese nota " + i + " (0-20):"));
    
 while (nota < 0 || nota > 20) {
     nota = parseFloat(prompt("la nota que ingreso es invalida, ingrese nota " + i + " (0-20):"));
    }
     suma += nota;
}

const promedio = suma / 5;
alert("Promedio: " + promedio.toFixed(2));