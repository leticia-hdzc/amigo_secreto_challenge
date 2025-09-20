// Amigo secreto challenge

// Este array guardará todos los nombres que se añadan.
let amigos = []; 

function agregarAmigo() {
  let nombreInput = document.getElementById('amigo');
  let nombre = nombreInput.value.trim(); // .trim() elimina espacios en blanco al inicio y final.

  // Valida si el nombre está vacío.
  if (nombre === '') {
    alert('Por favor, ingresa un nombre válido.');
    return; // Detiene la ejecución si el nombre no es válido.
  }

  // Agrega el nombre al array 'amigos'.
  amigos.push(nombre);

  // Crea un nuevo elemento de lista (`<li>`) para mostrar el nombre.
  let lista = document.getElementById('listaAmigos');
  let nuevoAmigo = document.createElement('li');
  nuevoAmigo.textContent = nombre;
  lista.appendChild(nuevoAmigo);

  // Limpia el campo de entrada para el siguiente nombre.
  nombreInput.value = '';
}

function sortearAmigo() {
  // Verifica que haya al menos dos amigos para el sorteo.
  if (amigos.length < 2) {
    alert('Necesitas al menos 2 amigos para realizar el sorteo.');
    return;
  }

  let indiceAleatorio = Math.floor(Math.random() * amigos.length); // Genera un índice aleatorio.
  let amigoSecreto = amigos[indiceAleatorio]; // Obtiene el nombre usando el índice aleatorio.

  // Muestra el resultado en la pantalla.
  let resultado = document.getElementById('resultado');
  resultado.innerHTML = `<li>¡Tu amigo secreto es: <strong>${amigoSecreto}</strong>!</li>`;
}