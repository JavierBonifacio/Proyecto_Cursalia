<?php
try {
    // Aquí va tu código para conectar a la base de datos
    $conexion = new mysqli('localhost', 'root', '', 'cursalia');

    if ($conexion->connect_error) {
        throw new Exception('Error de conexión: ' . $conexion->connect_error);
    }

    // Aquí va tu código para obtener el nombre de usuario de la URL
    $nombreUsuario = $_GET['usuario'];

    if (!$nombreUsuario) {
        throw new Exception('No se ha especificado un usuario');
    }

    // Aquí va tu código para preparar y ejecutar la consulta SQL
    $consulta = $conexion->prepare('DELETE FROM usuarios WHERE nombre = ?');
    $consulta->bind_param('s', $nombreUsuario);
    $resultado = $consulta->execute();

    if (!$resultado) {
        throw new Exception('Error al ejecutar la consulta: ' . $consulta->error);
    }

    // Si todo va bien, devolver una respuesta en formato JSON
    echo json_encode(array('success' => true));

} catch (Exception $e) {
    // Si ocurre un error, devolver una respuesta en formato JSON con el mensaje de error
    echo json_encode(array('error' => $e->getMessage()));
}
?>
