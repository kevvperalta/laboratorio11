//Clasificación por edad
const edad = parseInt(prompt("Ingrese su edad:"));

if (edad < 12) {
    alert("Con " + edad + " años: Niño");
} else if (edad >= 12 && edad <= 17) {
    alert("Con " + edad + " años: Adolescente");
} else if (edad >= 18 && edad <= 59) {
    alert("Con " + edad + " años: Adulto");
} else {
    alert("Con " + edad + " años: Adulto mayor");
}