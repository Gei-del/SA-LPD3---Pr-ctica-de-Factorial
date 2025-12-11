// Mensaje inicial en el DOM
document.getElementById("intro").textContent =
    "Ingresa un número cuando aparezca el mensaje. Verás el cálculo paso a paso.";

// Pedir número al usuario
let entrada = prompt("Ingresa un número entero para calcular su factorial:");

if (entrada === null || entrada.trim() === "") {
    mostrarMensaje("No ingresaste ningún valor. Intenta nuevamente.", true);
} else {

    let numero = Number(entrada);

    if (isNaN(numero)) {
        mostrarMensaje("El valor ingresado no es un número válido.", true);
    } else if (numero < 0) {
        mostrarMensaje("El número debe ser mayor o igual a 0.", true);
    } else if (!Number.isInteger(numero)) {
        mostrarMensaje("Debes ingresar un número entero.", true);
    } else {

        // Cálculo del factorial y registro de pasos
        let factorial = 1;
        let pasos = [];

        for (let i = 1; i <= numero; i++) {
            factorial *= i;
            pasos.push(i); // Guardamos cada número
        }

        // Construimos la explicación
        let explicacion = `${numero}! = ${pasos.join(" × ")} = ${factorial}`;

        // Mostrar en consola y DOM
        console.log(explicacion);
        mostrarMensaje(explicacion);
    }
}

// Función para mostrar mensajes en el DOM
function mostrarMensaje(texto, esError = false) {
    const elemento = document.getElementById("resultado");
    elemento.textContent = texto;

    if (esError) {
        elemento.classList.add("error");
    } else {
        elemento.classList.remove("error");
    }
}
