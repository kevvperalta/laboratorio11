//menu con multiples opciones 
function ejecutarEjercicio12() {
    let salir = false;
    let resultado = "Ejercicio 12 - Resultados:\n";
    
    while (!salir) {
        let opcion = prompt("Menu:\n1. Estadisticas notas\n2. Contar pares/impares\n3. Tabla multiplicar\n4. Salir");
        
        if (opcion === "1") {
            let n = parseInt(prompt("cuantas notas:"));
            let notas = [];
            let suma = 0;
            
            for (let i = 0; i < n; i++) {
                let nota = parseFloat(prompt("nota " + (i+1) + ":"));
                notas.push(nota);
                suma += nota;
            }
            
            let promedio = suma / n;
            let maximo = Math.max(...notas);
            let minimo = Math.min(...notas);
            let arribaPromedio = 0;
            
            for (let nota of notas) {
                if (nota > promedio) arribaPromedio++;
            }
            
            resultado += "notas - Promedio: " + promedio.toFixed(2) + ", Max: " + maximo + ", Min: " + minimo + ", Arriba promedio: " + arribaPromedio + "\n";
            
        } else if (opcion === "2") {
            let inicio = parseInt(prompt("inicio del rango:"));
            let fin = parseInt(prompt("fin del rango:"));
            let pares = 0;
            let impares = 0;
            
            for (let i = inicio; i <= fin; i++) {
                if (i % 2 === 0) pares++;
                else impares++;
            }
            
            resultado += "Rango " + inicio + "-" + fin + " - Pares: " + pares + ", Impares: " + impares + "\n";
            
        } else if (opcion === "3") {
            let num = parseInt(prompt("Numero para tabla:"));
            let tabla = "";
            for (let i = 1; i <= 12; i++) {
                tabla += num + " x " + i + " = " + (num * i) + "\n";
            }
            resultado += "Tabla del " + num + ":\n" + tabla + "\n";
            
        } else if (opcion === "4") {
            salir = true;
        } else {
            alert("opcion no valida");
        }
    }
    
    alert(resultado);
}

ejecutarEjercicio12();