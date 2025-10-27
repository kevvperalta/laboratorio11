//verificacion de numero armstrong
function ejecutarEjercicio11() {
    let num = prompt("Ejercicio11 - Ingrese un numero:");
    let n = num.length;
    let suma = 0;
    
    for (let i = 0; i < n; i++) {
        let digito = parseInt(num[i]);
        suma += Math.pow(digito, n);
    }
    
    let esArmstrong = suma === parseInt(num);
    alert("numero armstrong:\nNumero: " + num + "\nResultado: " + (esArmstrong ? "SI" : "NO"));
}

ejecutarEjercicio11();