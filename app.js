const input = document.querySelector(".input-chat");
const chatbox = document.querySelector(".chat");
const btn = document.querySelector(".btn");

// Función para enviar mensaje
function sendMessage() {
  // El .trim() se asegura de eliminar espacios al inicio y al final.
  const message = input.value.trim();
  if (message === "") return;

  // Mostrar mensaje del usuario en el chat
  displayMessage(message, "user");

  // Limpiar input
  input.value = "";

  // Responder con el bot despues de un tiempo
  setTimeout(() => {
    const reply = getBotResponse(message);
    displayMessage(reply, "bot");
  }, 500);
}

// Función para mostrar mensajes
function displayMessage(message, sender) {
  const div = document.createElement("div");
  div.className =
    sender === "user" ? "d-flex justify-content-end mb-2" : "d-flex mb-2";

  const innerDiv = document.createElement("div");
  innerDiv.className =
    sender === "user"
      ? "bg-primary p-1 rounded msg-user"
      : "bg-light p-1 rounded msg-bot";

  innerDiv.textContent = message;
  div.appendChild(innerDiv);
  chatbox.appendChild(div);
  //   Hace que el chat se desplace automáticamente hacia abajo cada vez que llega un nuevo mensaje.
  chatbox.scrollTop = chatbox.scrollHeight;
}

// Función simple de respuesta del bot
function getBotResponse(input) {
  input = input.toLowerCase();

  if (input.includes("hola")) return "¡Hola! ¿Cómo estás?";
  if (input.includes("adiós")) return "¡Hasta luego! Que tengas un buen día.";
  if (input.includes("quien")) return "Soy un chatbot";

  return "Lo siento, no entiendo eso 😅";
}

// Eventos
btn.addEventListener("click", sendMessage);
// Permite enviar el mensaje presionando Enter en el campo de texto.
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") sendMessage();
});
