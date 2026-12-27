<?php
session_start();
$response = array('success' => false);
if (isset($_SESSION['usuario_id'])) {
    $user_id = $_SESSION['usuario_id'];
    // Incluir el archivo de conexión
    include 'conexion.php';
    // Actualizar la suscripción del usuario
    $sql = "UPDATE usuarios SET suscripcion = 1 WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $user_id);
    if ($stmt->execute()) {
        $response['success'] = true;
    }
    $stmt->close();
}
echo json_encode($response);
?>
