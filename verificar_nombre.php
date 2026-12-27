<?php
include 'conexion.php';

// Obtener el nombre de usuario del cuerpo de la solicitud
$nombre = json_decode(file_get_contents('php://input'))->nombre;

$sql = "SELECT * FROM usuarios WHERE nombre = '$nombre'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    // El nombre de usuario ya existe
    $respuesta = array(
        'existe' => true
    );
} else {
    // El nombre de usuario no existe
    $respuesta = array(
        'existe' => false
    );
}

$respuesta_json = json_encode($respuesta);
header('Content-Type: application/json');
echo $respuesta_json;

$conn->close();
?>
