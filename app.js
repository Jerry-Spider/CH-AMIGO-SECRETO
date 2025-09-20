// JUEGO DEL AMIGO SECRETO - LÓGICA PROGRAMACIÓN

// Empezare con un ARRAY vacío donde se guardaran los nombres de los amigos
let amigos = []; 

// Función para AGREGAR amigos a la lista
function agregarAmigo() {
    let input = document.getElementById("amigo"); // Obtener el input
    let nombre = input.value.trim(); // Obtener el valor y eliminar espacios en blanco

    if (nombre === "") { // Validar que el campo no esté vacío
        alert("⚠️ Debes ingresar un nombre válido. ⚠️"); // Mostrar un alert cuando el input esté vacío
        return; // Salir de la función
    }

    amigos.push(nombre); // Agregar el nombre al array
    mostrarLista(); // Actualizar la lista en pantalla
    input.value = ""; // Limpiar el campo de texto
}

// Función que MUESTRA en pantalla la lista de amigos
function mostrarLista() { // Mostrar la lista en pantalla
    let lista = document.getElementById("listaAmigos"); // Obtener el elemento UL
    lista.innerHTML = ""; // Limpiar la lista antes de actualizarla

    // Recorrer el array y crear un elemento LI por cada amigo
    for (let i = 0; i < amigos.length; i++) { // Recorrer el array
        let item = document.createElement("li"); // Crear un elemento LI
        item.textContent = amigos[i]; // Asignar el nombre del amigo al LI
        lista.appendChild(item); //
    }
}

// Función para SORTEAR y mostrar el amigo secreto
function sortearAmigo() {
    if (amigos.length < 2) { // Validar que haya al menos 2 amigos
        alert("⚠️ Debes ingresar al menos dos amigos para realizar el sorteo. ⚠️"); // Mostrar un alert
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length); // Generar un índice aleatorio
    let amigoSorteado = amigos[indice]; // Obtener el nombre del amigo sorteado

    let resultado = document.getElementById("resultado"); // Obtener el elemento donde se mostrará el resultado
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;

    // Mostrar botón de nuevo juego
    document.getElementById("nuevoJuego").hidden = false;
}

// Función para REINICIAR el juego
function reiniciarJuego() {
    amigos = []; // Vaciar array
    document.getElementById("listaAmigos").innerHTML = ""; // Limpiar la lista en pantalla
    document.getElementById("resultado").innerHTML = ""; // Limpiar el resultado
    document.getElementById("amigo").value = ""; // Limpiar el campo de texto
    document.getElementById("nuevoJuego").hidden = true; // Ocultar botón de nuevo juego
}