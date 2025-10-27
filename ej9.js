//suma de numeros de 1 a n
function ejecutarEjercicio9() {
    let n = parseInt(prompt("Ejercicio 9 - Ingrese un numero N:"));
    let suma = 0;
    
    for (let i = 1; i <= n; i++) {
        if (i % 5 !== 0) {
            suma += i;
        }
    }
    
    alert("Suma sin multiplos de 5:\nNumero: " + n + "\nResultado: " + suma);
}

ejecutarEjercicio9();