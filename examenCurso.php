<?php
include "conexion.php";

$curso_id = $_GET['id_curso'];

// Consulta SQL para obtener las preguntas, respuestas y soluciones del examen para el curso
$sql = "SELECT pregunta, respuesta_a, respuesta_b, respuesta_c, respuesta_d, respuesta_correcta FROM examenes WHERE curso_id = $curso_id";

$result = $conn->query($sql);

// Preparar el array de datos
$data = array();

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

// Cerrar la conexión
$conn->close();

// Devolver los datos en formato JSON
header('Content-Type: application/json');
echo json_encode($data);
?>
