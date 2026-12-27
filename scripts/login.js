function iniciar_sesion(usuario, contrasena, accion = "login") {
  if (!usuario || !contrasena) {
    document.getElementById("mensajes").textContent =
      "Debes introducir el usuario y contraseña";
    return;
  }

  console.log("Usuario: ", usuario, "Contraseña: ", contrasena);
  fetch("login.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      usuario,
      contrasena,
      accion,
    }),
  })
  .then((respuesta) => respuesta.json())
  .then((datos_leidos_bd) => {
    console.log(datos_leidos_bd);
    if (datos_leidos_bd.estado == "ok") {
      localStorage.setItem("usuario", usuario);
      console.log(localStorage.getItem("usuario"));
      window.location.href = document.referrer;
    } else if (datos_leidos_bd.estado == "errorlogin") {
      document.getElementById("mensajes").textContent =
        "El usuario o contraseña no coinciden";
    }
  })
  .catch((error) => {
    console.error("Error de los gordos: ", error);
    // Redireccionar al usuario a la página anterior o a una página predeterminada en caso de error
    const paginaAnterior = sessionStorage.getItem(-1);
    if (paginaAnterior) {
      window.location.href = paginaAnterior;
    } else {
      window.location.href = "index.html"; // o cualquier otra página predeterminada
    }
  });     
}

document.addEventListener('DOMContentLoaded', function() {
  console.log("DOM completamente cargado y analizado");
  fetch("check_session.php")
  .then((respuesta) => respuesta.json())
  .then((datos_leidos_bd) => {
    console.log("Datos leídos de la BD:", datos_leidos_bd);
    if (datos_leidos_bd.loggedin) {
      var usuario = datos_leidos_bd.usuario;
      var fotoPerfil = datos_leidos_bd.foto_perfil;
      var loginButton = document.querySelector('.login-button');
      var registroButton = document.querySelector('.registro-button');

      console.log("Login Button:", loginButton);
      console.log("Registro Button:", registroButton);

      if (loginButton && registroButton) {
        var userButton = document.createElement('button');
        userButton.className = 'usuario-button';
        userButton.style.background = `url('${fotoPerfil}') no-repeat center`;
        userButton.style.backgroundSize = 'cover';
        userButton.style.width = '50px';
        userButton.style.height = '50px';
        userButton.style.borderRadius = '50%';

        var dropdownContent = document.createElement('div');
        dropdownContent.className = 'dropdown-content';
        dropdownContent.style.display = 'none';

        var perfilLink = document.createElement('a');
        perfilLink.href = 'perfil.html?usuario=' + encodeURIComponent(usuario);
        perfilLink.textContent = 'Perfil';
        perfilLink.onclick = function(event) {
          event.stopPropagation();
        };
        dropdownContent.appendChild(perfilLink);

        var cerrarSesionLink = document.createElement('a');
        cerrarSesionLink.href = '#';
        cerrarSesionLink.textContent = 'Cerrar sesión';
        cerrarSesionLink.onclick = function(event) {
          event.stopPropagation();
          cerrar_sesion();
        };
        dropdownContent.appendChild(cerrarSesionLink);

        userButton.appendChild(dropdownContent);

        userButton.addEventListener('click', function(event) {
          event.stopPropagation();
          event.preventDefault();
          if (dropdownContent.style.display === 'none') {
            dropdownContent.style.display = 'block';
          } else {
            dropdownContent.style.display = 'none';
          }
        });

        loginButton.parentNode.replaceChild(userButton, loginButton);
        registroButton.style.display = 'none';
      } else {
        console.error("No se encontraron los elementos de botón de login o registro.");
      }
    }
  })
  .catch((error) => console.error("Error al verificar la sesión: ", error));
});


function cerrar_sesion() {
  fetch('logout.php')  // Ajusta la ruta para que apunte al archivo en la carpeta raíz
    .then(response => response.json())
    .then(data => {
      if (data.estado === 'ok') {
        localStorage.removeItem('usuario');
        location.reload();
      }
    });
}
