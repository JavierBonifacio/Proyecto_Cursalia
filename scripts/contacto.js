document.addEventListener("DOMContentLoaded", function() {
    // Obtener el formulario y agregar un listener para el evento submit
    const form = document.getElementById("formularioContacto");
    form.addEventListener("submit", function(event) {
        // Detener el envío del formulario predeterminado
        event.preventDefault();
        // Validar los campos del formulario
        if (validateForm()) {
            // Si el formulario es válido, borrar los datos y volver a la parte superior de la página
            form.reset();
            window.scrollTo(0, 0);
        }else{
            form.reset();
            window.scrollTo(0, 0);
        }
    });

    // Función para validar el formulario
    function validateForm() {
        const nombre = document.getElementById("nombre").value.trim();
        const correoElectronico = document.getElementById("correoElectronico").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        // Validar que el nombre no esté vacío
        if (nombre === "") {
            showValidationError("Por favor, introduce tu nombre.");
            return false;
        }

        // Validar el formato del correo electrónico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correoElectronico)) {
            showValidationError("Por favor, introduce una dirección de correo electrónico válida.");
            return false;
        }

        // Si se proporciona un número de teléfono, validar que tenga el formato correcto
        if (telefono !== "" && !/^\d{9}$/.test(telefono)) {
            showValidationError("Por favor, introduce un número de teléfono válido de 9 dígitos.");
            return false;
        }

        // Validar que se haya proporcionado un mensaje
        if (mensaje === "") {
            showValidationError("Por favor, escribe un mensaje.");
            return false;
        }

        // Si todos los campos son válidos, retornar true
        return true;
    }

    // Función para mostrar mensajes de error como bocadillos
    function showValidationError(message) {
        const errorElement = document.createElement("div");
        errorElement.classList.add("validation-error");
        errorElement.textContent = message;
        document.body.appendChild(errorElement);
        setTimeout(() => {
            errorElement.remove();
        }, 3000); // Eliminar el mensaje después de 3 segundos
    }
});