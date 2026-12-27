window.onload = function () {
  var params = new URLSearchParams(window.location.search);
  var usuario = params.get("usuario");

  if (!usuario) {
    console.error("No se ha especificado un usuario");
    alert("No se ha especificado un usuario");
    return;
  }

  console.log("Usuario:", usuario); // Debug: Verificar el usuario recibido

  // Hacer una solicitud AJAX para obtener los datos del usuario
  fetch("perfilInfo.php?usuario=" + usuario)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error al obtener los datos del usuario");
      }
      var contentType = response.headers.get("content-type");
      if (contentType && contentType.indexOf("application/json") !== -1) {
        return response.json();
      } else {
        throw new Error("La respuesta no es JSON válido: " + contentType);
      }
    })
    .then((data) => {
      if (data.error) {
        alert(data.error);
        return;
      }

      console.log("Datos del usuario:", data); // Debug: Verificar los datos recibidos

      // Actualizar los elementos HTML con los datos del usuario
      document.getElementById("nombre").textContent = data.nombre;
      document.getElementById("apellido").textContent = data.apellido;
      document.getElementById("email").textContent = data.email;
      document.getElementById("fecha_nacimiento").textContent =
        data.fecha_nacimiento;
      document.getElementById("genero").textContent = data.genero;
      document.getElementById("telefono").textContent = data.telefono;
      document.getElementById("direccion").textContent = data.direccion;
      document.getElementById("ciudad").textContent = data.ciudad;
      document.getElementById("codigo_postal").textContent = data.codigo_postal;
      document.getElementById("pais").textContent = data.pais;
      document.getElementById("biografia").textContent = data.biografia;
      document.getElementById("nivel_suscripcion").textContent =
        data.nivel_suscripcion;
      document.getElementById("nivel_suscripcion").textContent =
        data.nivel_suscripcion == 1 ? "Inactivo" : "Activo";
      // Control de errores para la imagen de perfil
      var imgPerfil = document.getElementById("imgPerfil");
      imgPerfil.onerror = function () {
        console.error(
          "Error al cargar la imagen de perfil, usando imagen predeterminada"
        );
        imgPerfil.src = "fotos_perfil/logoUser.png";
      };
      imgPerfil.src = data.imagen_perfil || "fotos_perfil/logoUser.png";

      // Ajustar el tamaño de la imagen
      imgPerfil.style.width = "100px";
      imgPerfil.style.height = "100px";

      // Actualizar la imagen en la barra de navegación si existe el contenedor
      var navProfileImage = document.querySelector(
        ".profile-container .profile-image img"
      );
      if (navProfileImage) {
        navProfileImage.onerror = function () {
          console.error(
            "Error al cargar la imagen de perfil en la navegación, usando imagen predeterminada"
          );
          navProfileImage.src = "fotos_perfil/logoUser.png";
        };
        navProfileImage.src = data.imagen_perfil || "fotos_perfil/logoUser.png";
      } else {
        console.warn(
          "No se encontró el contenedor de la imagen de perfil en la navegación"
        );
      }
    })
    .catch((error) => {
      console.error("Error al obtener los datos del usuario:", error);
    });
};

function eliminarUsuario() {
  if (
    confirm(
      "¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer."
    )
  ) {
    var nombreUsuario = document.getElementById("nombre").textContent;

    fetch("borrarCuenta.php?usuario=" + encodeURIComponent(nombreUsuario), {
      method: "GET",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            "Error en la respuesta del servidor: " + response.status
          );
        }
        return response.json();
      })
      .then((data) => {
        if (!data || typeof data !== "object") {
          throw new Error("La respuesta no es un objeto JSON válido");
        }
        if (data.success) {
          alert("Usuario eliminado con éxito");
          // Redireccionar a la página principal
          window.location.href = "index.html";
        } else {
          alert("Hubo un error al eliminar el usuario: " + data.error);
        }
      })
      .catch((error) => {
        console.error("Error al eliminar el usuario:", error);
      });
  }
}

document.querySelector(".edit-profile").addEventListener("click", function () {
  // Mostrar el formulario
  document.getElementById("edit-form").style.display = "block";

  // Rellenar los campos del formulario con los datos actuales del usuario
  document.getElementById("edit-nombre").value =
    document.getElementById("nombre").textContent;
  document.getElementById("edit-apellido").value =
    document.getElementById("apellido").textContent;
  document.getElementById("edit-email").value =
    document.getElementById("email").textContent;
  document.getElementById("edit-fecha_nacimiento").value =
    document.getElementById("fecha_nacimiento").textContent;
  document.getElementById("edit-genero").value =
    document.getElementById("genero").textContent;
  document.getElementById("edit-telefono").value =
    document.getElementById("telefono").textContent;
  document.getElementById("edit-direccion").value =
    document.getElementById("direccion").textContent;
  document.getElementById("edit-ciudad").value =
    document.getElementById("ciudad").textContent;
  document.getElementById("edit-codigo_postal").value =
    document.getElementById("codigo_postal").textContent;
  document.getElementById("edit-pais").value =
    document.getElementById("pais").textContent;
  document.getElementById("edit-biografia").value =
    document.getElementById("biografia").textContent;
});

document
  .getElementById("form-usuario")
  .addEventListener("submit", guardarCambios);

function guardarCambios(event) {
  // Crear un objeto FormData
  var formData = new FormData();

  // Recoger los datos del formulario
  formData.append("nombre", document.getElementById("edit-nombre").value);
  formData.append("apellido", document.getElementById("edit-apellido").value);
  formData.append("email", document.getElementById("edit-email").value);
  formData.append(
    "fecha_nacimiento",
    document.getElementById("edit-fecha_nacimiento").value
  );
  formData.append("genero", document.getElementById("edit-genero").value);
  formData.append("telefono", document.getElementById("edit-telefono").value);
  formData.append("direccion", document.getElementById("edit-direccion").value);
  formData.append("ciudad", document.getElementById("edit-ciudad").value);
  formData.append(
    "codigo_postal",
    document.getElementById("edit-codigo_postal").value
  );
  formData.append("pais", document.getElementById("edit-pais").value);
  formData.append("biografia", document.getElementById("edit-biografia").value);

  // Añadir la foto de perfil si se ha seleccionado
  var fotoInput = document.getElementById("edit-foto");
  if (fotoInput.files.length > 0) {
    formData.append("foto", fotoInput.files[0]);
  }

  // Realizar la solicitud Fetch
  fetch("actualizarUser.php", {
    method: "POST",
    body: formData,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error al actualizar el usuario");
      }
      return response.json();
    })
    .then((data) => {
      if (data.error) {
        alert(data.error);
        return;
      }

      console.log("Usuario actualizado:", data);
      window.location.reload();
    })
    .catch((error) => {
      console.error("Error al actualizar el usuario:", error);
    });
}

function cancelarSuscripcion() {
  var nombreUsuario = document.getElementById("nombre").textContent;

  // Mostrar una ventana de confirmación antes de iniciar la actualización de la suscripción
  var confirmacion = confirm("¿Estás seguro de que quieres cancelar tu suscripción?");
  if (!confirmacion) {
    return; // Si el usuario no confirma, terminamos la función aquí
  }

  fetch("cancelarSus.php?usuario=" + encodeURIComponent(nombreUsuario), {
    method: "GET",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          "Error en la respuesta del servidor: " + response.status
        );
      }
      return response.json();
    })
    .then((data) => {
      if (!data || typeof data !== "object") {
        throw new Error("La respuesta no es un objeto JSON válido");
      }
      if (data.success) {
        alert("Suscripción cancelada con éxito");
        // Actualizar la interfaz de usuario para reflejar la cancelación de la suscripción
        document.getElementById("nivel_suscripcion").textContent = "Inactivo";
        window.location.reload();
      } else {
        alert("Hubo un error al cancelar la suscripción: " + data.error);
      }
    })
    .catch((error) => {
      console.error("Error al cancelar la suscripción:", error);
    });
}
