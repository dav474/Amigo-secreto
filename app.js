
const input = document.getElementById("amigo")
input.focus();

const listaAmigos = [];

const ulistaAmigos = document.getElementById("listaAmigos")

const resultado = document.getElementById("resultado");

const botonSortear = document.getElementById("botonSortear");

const botonReiniciar = document.getElementById("botonReiniciar");

const span = document.getElementById("span");


function capitalizar(nombre) {
  nombre = nombre.toLowerCase();
  return nombre.charAt(0).toUpperCase() + nombre.slice(1);

}

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    agregarAmigo();
  }
});


function agregarAmigo() {
  botonSortear.disabled = false;
  let nombre = input.value.trim(); // quitamos espacios al inicio
  if (nombre === "" || !isNaN(nombre)) { // Espacios en blanco o numeros 
    alert("Ingresa un nombre valido");   // Alert 
    botonSortear.disabled = true;
    input.value = ""; // limpio el input
    input.focus(); // Limpia el input
    return; // salgo de la funcion

  }
  nombre = capitalizar(nombre);
  listaAmigos.push(nombre);
  input.focus();

  // Creamos un li nuevo en cada llamada
  const li = document.createElement("li");
  li.textContent = nombre;

  // agrega a html
  ulistaAmigos.appendChild(li);

  // Lipia el campo
  input.value = "";
}



function sortearAmigo() {
  const numeroAleatorio = Math.floor(Math.random() * listaAmigos.length);
  const amigo = listaAmigos[numeroAleatorio]
  loading.style.display = "block";
  listaAmigos.length = 0;
  ulistaAmigos.innerHTML = "";

  setTimeout(() => {
    loading.style.display = "none";
    resultado.innerHTML = "<li>Felicidades, tu amigo secreto es :" + amigo + "</li>";
    loading.style.display = "none";
    botonSortear.disabled = true;
    botonReiniciar.disabled = false;
  }, 2000);
}


function reiniciar() {
  input.value = "";
  ulistaAmigos.innerHTML = "";
  resultado.innerHTML = "";
  listaAmigos.length = 0;
  botonReiniciar.disabled = true;
  botonSortear.disabled = true;
  input.focus();
}