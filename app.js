// Array para almacenar los amigos
let amigos = [];

// Función para agregar un amigo
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    // Validación: no permitir campos vacíos
    if (nombre === "") {
        alert("Por favor, escribe un nombre.");
        return;
    }

    // Agregar al array
    amigos.push(nombre);

    // Limpiar el input
    input.value = "";

    // Mostrar lista actualizada
    mostrarLista();
}

function sortearAmigo() {
            const resultado = document.getElementById("resultado");
            resultado.innerHTML = "";

            if (amigos.length < 2) {
                alert("No se puede sortear, debes ingresar mínimo 2 amigos");
                return;
            }

            const indiceAleatorio = Math.floor(Math.random() * amigos.length);
            const amigoSecreto = amigos[indiceAleatorio];

            // Construcción segura del resultado
            const li = document.createElement("li");
            li.textContent = "El amigo secreto es: ";

            const strong = document.createElement("strong");
            strong.textContent = amigoSecreto;

            li.appendChild(strong);
            resultado.appendChild(li);
        }


// Función para mostrar la lista 
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");

    // Limpiar la lista antes de volver a imprimirla
    lista.innerHTML = "";

    // Recorrer el array y crear <li> por cada nombre
    amigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = amigo;

        lista.appendChild(li);
    });
}

// Función para eliminar un amigo
function eliminarAmigo(index) {
    amigos.splice(index, 1); // Elimina 1 elemento en la posición index
    mostrarLista();
}
