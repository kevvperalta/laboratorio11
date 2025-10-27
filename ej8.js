//numeros primos en un rango
function ejecutarEjercicio8() {
    let n = parseInt(prompt("Ejercicio 8 - Ingrese un numero:"));
    let primos = "";
    
    for (let i = 2; i <= n; i++) {
        let esPrimo = true;
        for (let j = 2; j < i; j++) {
            if (i % j === 0) {
                esPrimo = false;
                break;
            }
        }
        if (esPrimo) {
            primos += i + " ";
        }
    }
    
    alert("Ejercicio 8 - Primos hasta " + n + ":\n" + primos);
}

ejecutarEjercicio8();