<?php
session_start();
include 'conexion.php';

$json = file_get_contents('php://input');
$data = json_decode($json);

$respuesta = array(
    'mensaje' => 'Por defecto',
    'estado' => 'no definido'
);

try {
    if ($data->accion == 'login') {
        $usuario = $data->usuario;
        $contrasena = $data->contrasena;
        
        $sql = "SELECT * FROM usuarios WHERE nombre='$usuario' AND contrasena='$contrasena';";
        $result = $conn->query($sql);

        if ($result->num_rows > 0) {
            $usuario_data = $result->fetch_assoc();

            $_SESSION['loggedin'] = true;
            $_SESSION['usuario_id'] = $usuario_data['id'];
            $_SESSION['usuario'] = $usuario_data['nombre'];
            $_SESSION['subscription'] = $usuario_data['subscription'];

            $respuesta = array(
                'mensaje' => 'Inicio de sesión exitoso',
                'estado' => 'ok',
                'usuario' => $usuario_data
            );
        } else {
            $respuesta = array(
                'mensaje' => 'Usuario o contraseña incorrecta',
                'estado' => 'errorlogin'
            );
        }
    }
} catch (Exception $e) {
    $respuesta = array(
        'mensaje' => 'Error en el servidor: ' . $e->getMessage(),
        'estado' => 'error'
    );
}

header('Content-Type: application/json');
echo json_encode($respuesta);
$conn->close();
?>
