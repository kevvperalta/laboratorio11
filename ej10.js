//menu con opsciones
function ejecutarEjercicio10() {
    let salir = false;
    let resultado = "Ejercicio10 - Areas calculadas:\n";
    
    while (!salir) {
        let opcion = prompt("Menu:\n1. Area circulo\n2. Area rectangulo\n3. Salir");
        
        if (opcion === "1") {
            let radio = parseFloat(prompt("radio del circulo:"));
            let area = 3.1416 * radio * radio;
            resultado += "circulo (radio " + radio + "): " + area.toFixed(2) + "\n";
        } else if (opcion === "2") {
            let base = parseFloat(prompt("base del rectangulo:"));
            let altura = parseFloat(prompt("altura del rectangulo:"));
            let area = base * altura;
            resultado += "rectangulo (" + base + "x" + altura + "): " + area + "\n";
        } else if (opcion === "3") {
            salir = true;
        } else {
            alert("opcion no valida");
        }
    }
    
    alert(resultado);
}

ejecutarEjercicio10();