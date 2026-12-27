document.addEventListener('DOMContentLoaded', function() {
    const testimonialContainer = document.querySelector('.testimonial-carousel');
    const testimonialWidth = testimonialContainer.offsetWidth; // Ancho de un testimonio
    const testimonialCount = document.querySelectorAll('.testimonial').length; // Cantidad total de testimonios
    let currentIndex = 0;
    const intervalTime = 5000; // Intervalo de tiempo en milisegundos (8 segundos)

    function moveTestimonials() {
        // Calcular el índice del siguiente grupo de testimonios
        currentIndex += 3;
        if (currentIndex >= testimonialCount) {
            currentIndex = 0;
        }

        // Calcular la posición de desplazamiento
        const scrollAmount = currentIndex * testimonialWidth;

        // Desplazar el contenedor del carousel horizontalmente con una animación más lenta
        testimonialContainer.scrollTo({
            left: scrollAmount,
            behavior: 'smooth', // Animación de desplazamiento suave
            duration: 5000 // Duración de la animación en milisegundos (1.5 segundos)
        });
    }

    // Mover automáticamente los testimonios cada cierto intervalo de tiempo
    setInterval(moveTestimonials, intervalTime);
});

// Suponiendo que tienes un formulario con los campos nombre, correo_electronico y mensaje
const formulario = document.getElementById('formularioContacto');

formulario.addEventListener('submit', function(event) {
    event.preventDefault(); // Evitar que el formulario se envíe automáticamente

    // Obtener los valores de los campos del formulario
    const nombre = document.getElementById('nombre').value;
    const correoElectronico = document.getElementById('correoElectronico').value;
    const mensaje = document.getElementById('mensaje').value;

    // Validar el formato del correo electrónico
    if (!validarCorreoElectronico(correoElectronico)) {
        alert('El formato del correo electrónico no es válido');
        return; // Detener el envío del formulario si el correo no es válido
    }

    // Si el correo electrónico es válido, enviar los datos al servidor
    enviarDatosAlServidor(nombre, correoElectronico, mensaje);
});

// Función para validar el formato del correo electrónico usando una expresión regular
function validarCorreoElectronico(correoElectronico) {
    const regexCorreoElectronico = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexCorreoElectronico.test(correoElectronico);
}

// Función para enviar los datos al servidor mediante fetch
function enviarDatosAlServidor(nombre, correoElectronico, mensaje) {
    const datos = {
        accion: 'insertar_sugerencia',
        nombre: nombre,
        correo_electronico: correoElectronico,
        mensaje: mensaje
    };

    fetch('contacto.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
    })
    .then(response => response.json())
    .then(data => {
        // Manejar la respuesta del servidor
        console.log(data);
        // Aquí puedes mostrar un mensaje al usuario indicando si la sugerencia se envió correctamente o no
    })
    .catch(error => {
        console.error('Error al enviar los datos al servidor:', error);
        window.scrollTo(0, 0); // Desplazar la ventana hacia arriba para mostrar el mensaje de error al usuario
    });
}
