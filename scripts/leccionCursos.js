// Variables globales para almacenar los videos y la ruta del video actual
var videos = [];
var video_ruta = "";

window.onload = function () {
  var xhr = new XMLHttpRequest();
  xhr.open("POST", "check_session.php", true);
  xhr.onload = function () {
    var response = JSON.parse(this.responseText);
    if (this.status == 200) {
      if (!response.loggedin) {
        window.location.href = "login.html";
      } else if (!response.suscripcion) {
        window.location.href = "precios.html";
      }
    }
  };
  xhr.send();
};

document.addEventListener("DOMContentLoaded", function () {
  var canvas = document.getElementById("myCanvas");
  if (canvas) {
    var ctx = canvas.getContext("2d");
  } else {
    console.error('No se pudo encontrar el elemento con id "myCanvas".');
  }
});

document.addEventListener("DOMContentLoaded", function () {
  // Obtener el ID del curso de la URL
  var params = new URLSearchParams(window.location.search);
  var curso_id = params.get("id");
  console.log("ID del curso: " + curso_id);

  // Realizar una solicitud AJAX para obtener los datos del servidor
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "leccionCurso.php?id_curso=" + curso_id, true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      var data = JSON.parse(xhr.responseText);
      console.log(data);
      // Manejar los datos recibidos
      if (data.length > 0) {
        // Manejar los videos
        var video_container = document.querySelector(".curso-video");
        for (var i = 0; i < data.length; i++) {
          videos = videos.concat(data[i].videos);
        }
        // Mostrar el primer video
        mostrarVideo(0);

        // Manejar los PDFs
        var pdf_container = document.querySelector(".curso-sidebar ul");
        for (var i = 0; i < data.length; i++) {
          var pdf_rutas = data[i].pdf.split("-");
          for (var j = 0; j < pdf_rutas.length; j++) {
            var pdf_ruta = pdf_rutas[j];
            if (pdf_ruta) {
              var li_element = document.createElement("li");
              var a_element = document.createElement("a");
              a_element.setAttribute("href", pdf_ruta);
              a_element.setAttribute("target", "_blank");
              a_element.textContent = "Lección " + (j + 1) + ": PDF " + (j + 1); // Aquí se añade el texto "Lección" y el valor de i
              li_element.appendChild(a_element);
              pdf_container.appendChild(li_element);
            }
          }
        }
      }
    } else {
      console.error("Error al cargar los datos: " + xhr.statusText);
    }
  };
  xhr.send();
});

function mostrarVideo(index) {
  var video_container = document.querySelector(".curso-video");
  // Limpiar el contenedor de video
  video_container.innerHTML = "";
  // Crear y añadir el elemento de video
  video_ruta = videos[index];
  var video_element = document.createElement("video");
  video_element.setAttribute("controls", "controls");
  var source_element = document.createElement("source");
  source_element.setAttribute("src", video_ruta);
  source_element.setAttribute("type", "video/mp4");
  video_element.appendChild(source_element);
  video_container.appendChild(video_element);

  // Actualizar el estado de los botones
  document.getElementById("anterior").disabled = index === 0;
  document.getElementById("siguiente").disabled = index === videos.length - 1;
  document.getElementById("hacer-examen").disabled =
    index !== videos.length - 1;
}

// Función para manejar el botón siguiente
function siguienteVideo() {
  var index = videos.indexOf(video_ruta);
  if (index < videos.length - 1) {
    mostrarVideo(index + 1);
  }
}

// Función para manejar el botón anterior
function anteriorVideo() {
  var index = videos.indexOf(video_ruta);
  if (index > 0) {
    mostrarVideo(index - 1);
  }
}

// Añadir event listeners a los botones "Siguiente" y "Anterior"
document.getElementById("siguiente").addEventListener("click", siguienteVideo);
document.getElementById("anterior").addEventListener("click", anteriorVideo);

var examen_container;
var data;

function descargarDiploma() {
  var doc = new jspdf.jsPDF();
  doc.text("Nombre del profesor: Profesor Ejemplo", 10, 10);
  doc.text("Nombre del usuario: Usuario Ejemplo", 10, 20);
  doc.text("Título del curso: Curso Ejemplo", 10, 30);
  doc.save("diploma.pdf");
}

function finalizarExamen() {
  var preguntas = examen_container.querySelectorAll("p");
  var respuestas_correctas = 0;

  for (var i = 0; i < preguntas.length; i++) {
    var respuesta_usuario_element = examen_container.querySelector(
      'input[name="respuesta' + i + '"]:checked'
    );
    if (respuesta_usuario_element) {
      var respuesta_usuario = respuesta_usuario_element.value;
      console.log("Respuesta del usuario: " + respuesta_usuario);
      if (respuesta_usuario === data[i].respuesta_correcta) {
        respuestas_correctas++;
      }
    }
  }

  var porcentaje_correcto = (
    (respuestas_correctas / preguntas.length) *
    100
  ).toFixed(2);

  while (examen_container.firstChild) {
    examen_container.removeChild(examen_container.firstChild);
  }

  var titulo = document.createElement("h1");
  var texto = document.createElement("p");

  if (porcentaje_correcto > 50) {
    titulo.textContent = "¡Felicidades!";
    texto.textContent =
      "Has aprobado el examen. Tu porcentaje de aciertos es: " +
      porcentaje_correcto +
      "%";
      examen_container.appendChild(titulo);
      examen_container.appendChild(texto);
    
  } else {
    titulo.textContent = "Lo siento";
    texto.textContent =
      "No has aprobado el examen. Tu porcentaje de aciertos es: " +
      porcentaje_correcto +
      "%";
      examen_container.appendChild(titulo);
  examen_container.appendChild(texto);
  }  
}

document.getElementById("hacer-examen").addEventListener("click", function () {
  // Obtener el ID del curso de la URL
  var params = new URLSearchParams(window.location.search);
  var curso_id = params.get("id");

  // Realizar una solicitud AJAX para obtener las preguntas del examen
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "examenCurso.php?id_curso=" + curso_id, true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      data = JSON.parse(xhr.responseText);
      console.log(data);
      // Manejar las preguntas del examen
      examen_container = document.getElementById("examen");

      // Crear la barra de progreso y añadirla al contenedor del examen
      var progress_element = document.createElement("progress");
      progress_element.setAttribute("value", "0");
      progress_element.setAttribute("max", data.length);
      progress_element.style.width = "100%";
      examen_container.appendChild(progress_element);

      for (var i = 0; i < data.length; i++) {
        var pregunta = data[i].pregunta;
        var letras = ["A", "B", "C", "D"];
        var respuestas = [
          data[i].respuesta_a,
          data[i].respuesta_b,
          data[i].respuesta_c,
          data[i].respuesta_d,
        ];
        // Crear los elementos HTML para mostrar la pregunta
        var p_element = document.createElement("p");
        p_element.textContent = pregunta; // Aquí se muestra el contenido de la pregunta
        examen_container.appendChild(p_element);

        // Crear los elementos HTML para mostrar las opciones de respuesta
        for (var j = 0; j < letras.length; j++) {
          var label_element = document.createElement("label");
          var input_element = document.createElement("input");
          input_element.setAttribute("type", "radio");
          input_element.setAttribute("name", "respuesta" + i);
          input_element.setAttribute("value", letras[j]);
          label_element.appendChild(input_element);
          label_element.appendChild(
            document.createTextNode(" " + letras[j] + ": " + respuestas[j])
          );
          examen_container.appendChild(label_element);
        }

        // Aquí puedes añadir un salto de línea o algún otro elemento para separar las preguntas
        examen_container.appendChild(document.createElement("br"));
      }

      // Crear el botón de "Finalizar Examen" y añadirlo al contenedor del examen
      var finish_button = document.createElement("button");
      finish_button.textContent = "Finalizar Examen";
      finish_button.addEventListener("click", finalizarExamen);
      examen_container.appendChild(finish_button);

      // Crear el div de instrucciones y añadirlo al contenedor del examen
      var instrucciones_div = document.createElement("div");
      instrucciones_div.setAttribute("id", "instrucciones-examen"); // Añadir un ID para los estilos
      var titulo_instrucciones = document.createElement("p");
      titulo_instrucciones.innerHTML =
        "<strong><u>Instrucciones para el examen</u></strong>";
      instrucciones_div.appendChild(titulo_instrucciones);
      var texto_instrucciones = document.createElement("p");
      texto_instrucciones.innerHTML =
        "1. Lee cada pregunta cuidadosamente antes de responder.<br>\
2. Selecciona la opción que consideres correcta haciendo clic en el círculo junto a la respuesta.<br>\
3. Puedes cambiar tu respuesta en cualquier momento antes de finalizar el examen.<br>\
4. Cuando hayas respondido todas las preguntas, haz clic en el botón 'Finalizar Examen'.<br>\
5. ¡Buena suerte!";
      instrucciones_div.appendChild(texto_instrucciones);

      examen_container.appendChild(instrucciones_div);

      // Eliminar los divs que no pertenecen al examen
      var container = document.querySelector(".container");
      if (container) {
        container.parentNode.removeChild(container);
      }

      // Actualizar la barra de progreso cuando se selecciona una opción de respuesta
      examen_container.addEventListener("change", function (event) {
        if (
          event.target.tagName.toLowerCase() === "input" &&
          event.target.type === "radio"
        ) {
          // Contar el número de preguntas que han sido respondidas
          var respuestas = examen_container.querySelectorAll(
            'input[type="radio"]:checked'
          );
          var total_preguntas = data.length;
          var preguntas_respondidas = respuestas.length;

          // Actualizar la barra de progreso
          progress_element.value = preguntas_respondidas;
        }
      });
    } else {
      console.error(
        "Error al cargar las preguntas del examen: " + xhr.statusText
      );
    }
  };
  xhr.send();
});
