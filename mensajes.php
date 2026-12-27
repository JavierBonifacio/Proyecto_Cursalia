<?php
include 'conexion.php'; // Incluye tu archivo de conexión

// Obtén los datos enviados por la solicitud
$json = file_get_contents('php://input');
$data = json_decode($json);

// Respuesta por defecto
$respuesta = array(
    'mensaje' => 'Acción no válida',
    'estado' => 'error_accion'
);

try {
    if ($data->accion == 'cargar_mensajes') {
        $limit = isset($data->limit) ? intval($data->limit) : 5;
        $offset = isset($data->offset) ? intval($data->offset) : 0;

        // Obtener el número total de mensajes
        $sql_total = "SELECT COUNT(*) as total FROM mensajes";
        $result_total = $conn->query($sql_total);
        $total_messages = $result_total->fetch_assoc()['total'];

        // Consulta para obtener mensajes ordenados por fecha de publicación en orden descendente
        $sql = "SELECT id, user, titulo, contenido, fecha_publicacion FROM mensajes ORDER BY fecha_publicacion DESC LIMIT $limit OFFSET $offset";
        if ($result = $conn->query($sql)) {
            if ($result->num_rows > 0) {
                $messages = array();
                while ($row = $result->fetch_assoc()) {
                    // Obtener respuestas para cada mensaje
                    $mensaje_id = $row['id'];
                    $sql_respuestas = "SELECT user, contenido, fecha_publicacion FROM respuestas WHERE mensaje_id = $mensaje_id ORDER BY fecha_publicacion ASC";
                    $result_respuestas = $conn->query($sql_respuestas);
                    $respuestas = array();
                    if ($result_respuestas->num_rows > 0) {
                        while ($respuesta = $result_respuestas->fetch_assoc()) {
                            $respuestas[] = $respuesta;
                        }
                    }
                    $row['respuestas'] = $respuestas;
                    $messages[] = $row;
                }
                $respuesta = array(
                    'mensaje' => 'Mensajes obtenidos exitosamente',
                    'estado' => 'ok',
                    'messages' => $messages,
                    'total' => $total_messages
                );
            } else {
                $respuesta = array(
                    'mensaje' => 'No hay mensajes disponibles',
                    'estado' => 'no_messages',
                    'total' => $total_messages
                );
            }
        } else {
            $respuesta = array(
                'mensaje' => 'Error al obtener los mensajes',
                'estado' => 'error_query'
            );
        }
    } elseif ($data->accion == 'nuevo_mensaje') {
        $autor = $conn->real_escape_string($data->autor);
        $titulo = $conn->real_escape_string($data->titulo);
        $contenido = $conn->real_escape_string($data->contenido);

        $sql = "INSERT INTO mensajes (user, titulo, contenido, fecha_publicacion) VALUES ('$autor', '$titulo', '$contenido', NOW())";
        if ($conn->query($sql) === TRUE) {
            $respuesta = array(
                'mensaje' => 'Mensaje guardado exitosamente',
                'estado' => 'ok'
            );
        } else {
            $respuesta = array(
                'mensaje' => 'Error al guardar el mensaje: ' . $conn->error,
                'estado' => 'error_query'
            );
        }
    } elseif ($data->accion == 'nueva_respuesta') {
        $mensaje_id = intval($data->mensaje_id);
        $autor = $conn->real_escape_string($data->autor);
        $contenido = $conn->real_escape_string($data->contenido);

        $sql = "INSERT INTO respuestas (mensaje_id, user, contenido, fecha_publicacion) VALUES ('$mensaje_id', '$autor', '$contenido', NOW())";
        if ($conn->query($sql) === TRUE) {
            $respuesta = array(
                'mensaje' => 'Respuesta guardada exitosamente',
                'estado' => 'ok'
            );
        } else {
            $respuesta = array(
                'mensaje' => 'Error al guardar la respuesta: ' . $conn->error,
                'estado' => 'error_query'
            );
        }
    }
} catch (Exception $e) {
    $respuesta = array(
        'mensaje' => 'Error en el servidor: ' . $e->getMessage(),
        'estado' => 'error'
    );
}
$respuesta_json = json_encode($respuesta);
header('Content-Type: application/json');
echo $respuesta_json;
$conn->close();
?>
