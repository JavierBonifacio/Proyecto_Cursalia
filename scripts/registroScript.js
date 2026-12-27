function abrirPestana(evento, nombrePestana) {
  var i, contenidoPestanas, enlacesPestanas;
  contenidoPestanas = document.getElementsByClassName("contenido-pestanas");
  for (i = 0; i < contenidoPestanas.length; i++) {
    contenidoPestanas[i].style.display = "none";
  }
  enlacesPestanas = document.getElementsByClassName("pestanas-enlace");
  for (i = 0; i < enlacesPestanas.length; i++) {
    enlacesPestanas[i].className = enlacesPestanas[i].className.replace(
      " activo",
      ""
    );
  }
  document.getElementById(nombrePestana).style.display = "block";
  evento.currentTarget.className += " activo";
}

function avanzarPestana(n) {
  var x = document.getElementsByClassName("contenido-pestanas");
  if (x[pestanaActual]) {
    x[pestanaActual].style.display = "none";
  }
  document
    .getElementsByClassName("pestanas-enlace")
    [pestanaActual].classList.remove("activo");
  pestanaActual += n;

  // Si no estamos en la última pestaña, simplemente mostramos la siguiente pestaña
  x[pestanaActual].style.display = "block";
  document
    .getElementsByClassName("pestanas-enlace")
    [pestanaActual].classList.add("activo");
  mostrarPestana(pestanaActual);

  if (pestanaActual > 1 && pestanaActual <= x.length) {
    // Solo validamos el formulario cuando se alcanza la última pestaña
    if (pestanaActual == 2) {
      if (!validarFormulario()) {
        // Deshabilitar el botón "Enviar" si la validación falla
        document.getElementById("btnSiguiente").disabled = true;
        return false;
      } else {
        // Habilitar el botón "Enviar" si la validación es exitosa
        document.getElementById("btnSiguiente").disabled = false;
        // Agregar el evento de clic al botón "Enviar" solo cuando la validación es exitosa
        document
          .getElementById("btnSiguiente")
          .addEventListener("click", enviarFormulario);
      }
    }
    // Limpiar mensajes de error
    document.getElementById("mensaje").innerHTML = "";
  }
  // Habilitar el botón "Enviar" si no estamos en la segunda pestaña (donde se valida el formulario)
  if (pestanaActual !== 2) {
    document.getElementById("btnSiguiente").disabled = false;
  }
}

var pestanaActual = 0;
mostrarPestana(pestanaActual);
// Comprobación de errores
var errores = [];

function verificarNombreUsuario(nombre) {
  return fetch("verificar_nombre.php", {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nombre: nombre }),
  })
    .then((response) => response.json())
    .then((data) => {
      return data.existe;
    })
    .catch((error) => {
      console.error("Error en la solicitud Fetch: ", error);
    });
}

// Escuchar el evento personalizado y abrir la pestaña correspondiente
document.addEventListener("nombreExistente", function (e) {
  abrirPestana(e, e.detail);
  alert("El nombre de usuario ya existe.");
})

function enviarFormulario() {
  var nombre = document.getElementById("nombre").value;
  var apellidos = document.getElementById("apellidos").value;
  var contrasena = document.getElementById("contrasena").value;
  var correo = document.getElementById("correo").value;
  var fechaNacimiento = document.getElementById("fecha_nacimiento").value;
  var genero = document.getElementById("genero").value;
  var telefono = document.getElementById("telefono").value;
  var direccion = document.getElementById("direccion").value;
  var ciudad = document.getElementById("ciudad").value;
  var codigoPostal = document.getElementById("codigo_postal").value;
  var pais = document.getElementById("pais").value;
  var biografia = document.getElementById("biografia").value;
  var foto = document.getElementById("foto").files[0];

  verificarNombreUsuario(nombre)
    .then((existe) => {
      if (existe) {
        console.log("El nombre de usuario ya existe.");
        alert("El nombre de usuario ya existe. Por favor, elija otro nombre de usuario.");
        abrirPestana(event, "personal");        
      } else {
        var formData = new FormData();
        formData.append("nombre", nombre);
        formData.append("apellidos", apellidos);
        formData.append("contrasena", contrasena);
        formData.append("correo", correo);
        formData.append("fechaNacimiento", fechaNacimiento);
        formData.append("genero", genero);
        formData.append("telefono", telefono);
        formData.append("direccion", direccion);
        formData.append("ciudad", ciudad);
        formData.append("codigoPostal", codigoPostal);
        formData.append("pais", pais);
        formData.append("biografia", biografia);
        formData.append("foto", foto);

        fetch("registro.php", {
          method: "POST",
          body: formData,
        })
          .then((response) => {
            if (response.ok) {
              console.log("Usuario registrado correctamente");
              window.location.href = "login.html";
            } else {
              console.error("Error al registrar usuario");
            }
          })
          .catch((error) => {
            console.error("Error en la solicitud Fetch: ", error);
          });
      }
    });
}

function mostrarPestana(n) {
  var x = document.getElementsByClassName("contenido-pestanas");
  x[n].style.display = "block";
  if (n == 0) {
    document.getElementById("btnAnterior").style.display = "none";
  } else {
    document.getElementById("btnAnterior").style.display = "inline";
  }
  if (n == x.length - 1) {
    document.getElementById("btnSiguiente").innerHTML = "Enviar";
  } else {
    document.getElementById("btnSiguiente").innerHTML = "Siguiente";
  }
}

function validarFormulario() {
  var nombre = document.getElementById("nombre").value.trim();
  var apellidos = document.getElementById("apellidos").value.trim();
  var contrasena = document.getElementById("contrasena").value;
  var correo = document.getElementById("correo").value.trim();
  var fechaNacimiento = document.getElementById("fecha_nacimiento").value;
  var telefono = document.getElementById("telefono").value.trim();
  var direccion = document.getElementById("direccion").value.trim();
  var ciudad = document.getElementById("ciudad").value.trim();
  var codigoPostal = document.getElementById("codigo_postal").value.trim();
  var pais = document.getElementById("pais").value.trim();

  if (nombre === "") {
    errores.push("El campo Nombre es obligatorio.");
  }

  if (apellidos === "") {
    errores.push("El campo Apellidos es obligatorio.");
  }

  // Validación de contraseña con al menos una mayúscula y un carácter especial
  var contrasenaRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  if (!contrasenaRegex.test(contrasena)) {
    errores.push(
      "La contraseña debe tener al menos una letra mayúscula, un carácter especial y 8 caracteres de longitud."
    );
  }

  // Validación básica de correo electrónico
  var correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!correoRegex.test(correo)) {
    errores.push("El correo electrónico no es válido.");
  }

  if (fechaNacimiento === "") {
    errores.push("El campo Fecha de Nacimiento es obligatorio.");
  }

  // Validación de teléfono como número
  if (isNaN(telefono)) {
    errores.push("El teléfono debe ser numérico.");
  }

  if (direccion === "") {
    errores.push("El campo Dirección es obligatorio.");
  }

  if (ciudad === "") {
    errores.push("El campo Ciudad es obligatorio.");
  }

  // Validación de código postal como número
  if (isNaN(codigoPostal)) {
    errores.push("El código postal debe ser numérico.");
  }

  if (pais === "") {
    errores.push("El campo País es obligatorio.");
  }

  // Mostrar errores si los hay
  if (errores.length > 0) {
    var mensajeError = "";
    for (var i = 0; i < errores.length; i++) {
      mensajeError += "- " + errores[i] + "<br>";
    }
    document.getElementById("mensaje").innerHTML = mensajeError;
    return false; // Evita que el formulario se envíe
  }

  // Si no hay errores, el formulario se puede enviar
  return true;
}
