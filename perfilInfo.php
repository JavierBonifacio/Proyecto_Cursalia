<?php
header('Content-Type: application/json');

// Incluir el archivo de conexión
require_once "conexion.php";

try {
    // Obtener el nombre de usuario de la consulta GET
    if (!isset($_GET['usuario'])) {
        throw new Exception('Usuario no especificado');
    }

    $nombre_usuario = $_GET['usuario'];

    // Consulta SQL para obtener los datos del usuario por su nombre de usuario
    $sql = "SELECT * FROM usuarios WHERE nombre = '$nombre_usuario'";

    $resultado = $conn->query($sql);

    // Verificar si la consulta devuelve una fila
    if ($resultado->num_rows > 0) {
        // Obtener los datos del usuario
        $usuario = $resultado->fetch_assoc();

        // Almacenar los datos del usuario en un array
        $datos_usuario = array(
            'nombre' => $usuario["nombre"],
            'apellido' => $usuario["apellido"],
            'email' => $usuario["correo"],
            'fecha_nacimiento' => $usuario["fecha_nacimiento"],
            'genero' => $usuario["genero"],
            'telefono' => $usuario["telefono"],
            'direccion' => $usuario["direccion"],
            'ciudad' => $usuario["ciudad"],
            'codigo_postal' => $usuario["codigo_postal"],
            'pais' => $usuario["pais"],
            'biografia' => $usuario["biografia"],
            'suscripcion' => $usuario["suscripcion"],
            'imagen_perfil' => $usuario["foto_perfil"] // Asegúrate de reemplazar 'url_imagen_perfil' con el nombre correcto de la columna en tu tabla de usuarios
        );

        // Convertir el array a JSON y devolverlo como respuesta
        echo json_encode($datos_usuario);
    } else {
        throw new Exception("No se encontraron resultados para el usuario: $nombre_usuario");
    }

    // Cerrar la conexión
    $conn->close();
} catch (Exception $e) {
    // En caso de error, devolver un mensaje de error en formato JSON
    echo json_encode(array("error" => $e->getMessage()));
}
?>
