// Obtener referencia al input de fecha de expiración
var expiryInput = document.getElementById("expiry-date");

// Agregar un listener para el evento focus
expiryInput.addEventListener("focus", function () {
  // Crear un nuevo DatePicker
  var datePicker = new DatePicker({
    dateFormat: "MM/YYYY",
    onSelect: function (date) {
      expiryInput.value = date.toLocaleDateString("en-US", {
        month: "2-digit",
        year: "numeric",
      });
      // Ocultar el DatePicker después de seleccionar una fecha
      datePicker.hide();
    },
  });

  // Obtener la posición del input de fecha de expiración
  var rect = expiryInput.getBoundingClientRect();

  // Mostrar el DatePicker en la posición del input
  datePicker.show(rect.left, rect.bottom);
});
// Obtener referencia al input de fecha de expiración
var expiryInput = document.getElementById("expiry-date");

// Agregar un listener para el evento input
expiryInput.addEventListener("input", function () {
  // Obtener el valor actual del input
  var value = this.value;

  // Eliminar caracteres que no sean números
  value = value.replace(/\D/g, "");

  // Formatear el valor como MM/YYYY
  if (value.length > 2) {
    value = value.substring(0, 2) + "/" + value.substring(2);
  }

  // Limitar la longitud del valor a 7 caracteres
  value = value.substring(0, 7);

  // Asignar el valor formateado de vuelta al input
  this.value = value;
});
document.addEventListener("DOMContentLoaded", function () {
    var precio = getParameterByName("price");
    document.getElementById("precio").innerText ="El plan elegido cuesta " + precio + "€";
});

function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, "\\$&");
    var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, " "));
}

document.getElementById("confirmar-pago").addEventListener("click", function () {
  fetch('comprar.php', {
    method: 'POST',
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      window.location.href = "cursos.html";     
    } else {
      alert("Hubo un error al actualizar la suscripción.");
    }
  })
  .catch((error) => {
    console.error('Error:', error);
  });
});
