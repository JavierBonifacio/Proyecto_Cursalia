<?php
include 'conexion.php';

// Habilitar la visualización de todos los errores de PHP
error_reporting(E_ALL);
ini_set('display_errors', 1);

try {
    // Verificar si se recibieron datos en el cuerpo de la solicitud
    $json = file_get_contents('php://input');
    if (!$json) {
        throw new Exception('No se recibieron datos en la solicitud');
    }

    // Decodificar los datos JSON recibidos
    $data = json_decode($json);
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('Los datos recibidos no son un JSON válido');
    }

    // Inicializar la respuesta por defecto
    $respuesta = array(
        'mensaje' => 'Por defecto',
        'estado' => 'no definido'
    );

    // Verificar la acción solicitada
    if ($data->accion == 'insertar_sugerencia') {
        // Verificar si se recibieron todos los campos necesarios
        if (isset($data->nombre, $data->correo_electronico, $data->mensaje)) {
            $nombre = $conn->real_escape_string($data->nombre);
            $correo_electronico = $conn->real_escape_string($data->correo_electronico);
            $mensaje = $conn->real_escape_string($data->mensaje);

            // Crear la consulta SQL dinámica
            $sql = "INSERT INTO sugerencias (nombre, correo_electronico, mensaje) VALUES ('$nombre', '$correo_electronico', '$mensaje')";

            // Ejecutar la consulta SQL
            if ($conn->query($sql) === TRUE) {
                $respuesta = array(
                    'mensaje' => 'Sugerencia enviada correctamente',
                    'estado' => 'ok'
                );
            } else {
                throw new Exception('Error al ejecutar la sentencia SQL: ' . $conn->error);
            }
        } else {
            throw new Exception('Error: Datos incompletos');
        }
    }
} catch (Exception $e) {
    // Capturar y manejar todas las excepciones
    $respuesta = array(
        'mensaje' => 'Error en el servidor: ' . $e->getMessage(),
        'estado' => 'error',
        'pila' => $e->getTraceAsString() // Añade el rastro de la pila a la respuesta
    );
}

// Enviar la respuesta como JSON
header('Content-Type: application/json');
echo json_encode($respuesta);

// Cerrar la conexión a la base de datos
$conn->close();
?>
