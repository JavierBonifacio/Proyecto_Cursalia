<?php
session_start();
$response = array('loggedin' => false);

if (isset($_SESSION['usuario_id'])) {
    $user_id = $_SESSION['usuario_id'];
    error_log("Sesión iniciada, usuario_id: " . $user_id); // Añadir mensaje de depuración

    // Incluir el archivo de conexión
    include 'conexion.php';

    // Consultar la información del usuario
    $sql = "SELECT nombre, foto_perfil, suscripcion FROM usuarios WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $row = $result->fetch_assoc();
        $response['loggedin'] = true;
        $response['usuario'] = $row['nombre'];
        $response['foto_perfil'] = $row['foto_perfil'];
        $response['suscripcion'] = $row['suscripcion']==1;
        error_log("Datos del usuario obtenidos: " . json_encode($response)); // Añadir mensaje de depuración
    } else {
        error_log("No se encontró el usuario con ID: " . $user_id); // Añadir mensaje de depuración
    }

    $stmt->close();
} else {
    error_log("No se ha iniciado sesión."); // Añadir mensaje de depuración
}

echo json_encode($response);
?>
