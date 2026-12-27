let currentPage = 1;
const messagesPerPage = 5;

async function fetchMessages(page = 1) {
  const offset = (page - 1) * messagesPerPage;

  try {
    const response = await fetch("mensajes.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        accion: "cargar_mensajes",
        limit: messagesPerPage,
        offset: offset,
      }),
    });
    const data = await response.json();

    const messagesContainer = document.getElementById("messages-container");
    messagesContainer.innerHTML = "";

    if (data.estado === "ok") {
      data.messages.forEach((message) => {
        const messageDiv = document.createElement("div");
        messageDiv.classList.add("blog-post");
        const randomColor = getRandomColor();
        messageDiv.innerHTML = `
          <h3>${message.titulo}</h3>
          <h4 class="user" style="color: ${randomColor};">${message.user}</h4>
          <p>${message.contenido}</p>
          <p class="fecha">${message.fecha_publicacion}</p>
          <div class="respuestas">
            ${message.respuestas
              .map(
                (respuesta) => `
              <div class="respuesta">
                <h5>${respuesta.user}</h5>
                <p>${respuesta.contenido}</p>
                <p class="fecha">${respuesta.fecha_publicacion}</p>
              </div>
            `
              )
              .join("")}
          </div>
          <button id="boton-desplegar" type="submit">Responder</button>
          <form class="form-nueva-respuesta" data-mensaje-id="${message.id}">          
            <label for="autor">Usuario:</label>
            <input type="text" name="autor" required><br>
            <label for="contenido">Respuesta:</label>
            <textarea name="contenido" rows="2" required></textarea><br>
            <button id="boton-responder" type="submit">Enviar</button>
          </form>
        `;
        messagesContainer.appendChild(messageDiv);
      });

      renderPagination(page, data.total);
    } else {
      messagesContainer.innerHTML = `<p>${data.mensaje}</p>`;
      renderPagination(page, data.total || 0);
    }
  } catch (error) {
    console.error("Error al obtener los mensajes:", error);
  }
}

function renderPagination(currentPage, totalMessages) {
  const paginationContainer = document.getElementById("pagination-container");
  paginationContainer.innerHTML = "";

  const totalPages = Math.ceil(totalMessages / messagesPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const pageItem = document.createElement("li");
    pageItem.classList.add("page-item");
    if (i === currentPage) {
      pageItem.classList.add("active");
    }
    pageItem.innerHTML = `<a class="page-link" href="#" data-page="${i}">${i}</a>`;
    pageItem.addEventListener("click", (event) => {
      event.preventDefault();
      fetchMessages(i);
    });
    paginationContainer.appendChild(pageItem);
  }
}

function getRandomColor() {
  var letters = "0123456789ABCDEF";
  var color = "#";
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

document.addEventListener("click", function(event) {
  if (event.target.id === "boton-desplegar") {
      // Encuentra el formulario asociado al botón
      const formulario = event.target.parentElement.querySelector(".form-nueva-respuesta");
      
      // Alterna la visibilidad del formulario
      formulario.style.display = formulario.style.display === "block" ? "none" : "block";
  }
});

document
  .getElementById("form-nuevo-mensaje")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const autor = document.getElementById("autor").value;
    const titulo = document.getElementById("titulo").value;
    const contenido = document.getElementById("contenido").value;

    try {
      const response = await fetch("mensajes.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accion: "nuevo_mensaje",
          autor: autor,
          titulo: titulo,
          contenido: contenido,
        }),
      });
      const data = await response.json();
      if (data.estado === "ok") {
        // Refresca los mensajes después de agregar uno nuevo
        fetchMessages();
      } else {
        console.error("Error al enviar el mensaje:", data.mensaje);
      }
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
    }
  });

document.addEventListener("DOMContentLoaded", () => {
  fetchMessages();
});

document.addEventListener("submit", async function (event) {
  if (event.target.matches(".form-nueva-respuesta")) {
    event.preventDefault();

    const mensajeId = event.target.dataset.mensajeId;
    const autor = event.target.querySelector("input[name='autor']").value;
    const contenido = event.target.querySelector(
      "textarea[name='contenido']"
    ).value;

    try {
      const response = await fetch("mensajes.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accion: "nueva_respuesta",
          mensaje_id: mensajeId,
          autor: autor,
          contenido: contenido,
        }),
      });
      const data = await response.json();
      if (data.estado === "ok") {
        // Refresca los mensajes después de agregar una nueva respuesta
        fetchMessages();
      } else {
        console.error("Error al enviar la respuesta:", data.mensaje);
      }
    } catch (error) {
      console.error("Error al enviar la respuesta:", error);
    }
  }
});
