<?php
include 'conexion.php';

// Obtener los datos del formulario
$nombre = $_POST['nombre'];
$apellidos = $_POST['apellidos'];
$contrasena = $_POST['contrasena'];
$correo = $_POST['correo'];
$fechaNacimiento = $_POST['fechaNacimiento'];
$genero = $_POST['genero'];
$telefono = $_POST['telefono'];
$direccion = $_POST['direccion'];
$ciudad = $_POST['ciudad'];
$codigoPostal = $_POST['codigoPostal'];
$pais = $_POST['pais'];
$biografia = $_POST['biografia'];

// Procesar la foto de perfil
if (isset($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
    $nombreArchivo = $_FILES['foto']['name'];
    $archivoTemp = $_FILES['foto']['tmp_name'];

    // Guardar la foto en una carpeta del servidor
    $directorioDestino = 'fotos_perfil/';
    $rutaArchivo = $directorioDestino . $nombreArchivo;
    echo $rutaArchivo;

    if (move_uploaded_file($archivoTemp, $rutaArchivo)) {
        // La foto se ha subido correctamente, guardar la ruta en la base de datos
        $sql = "INSERT INTO usuarios (nombre, correo, contrasena, apellido, fecha_nacimiento, genero, telefono,
         direccion, ciudad, codigo_postal, pais, foto_perfil, biografia) VALUES ('$nombre', '$correo', '$contrasena', 
         '$apellidos', '$fechaNacimiento', '$genero', '$telefono', '$direccion', '$ciudad', '$codigoPostal', '$pais', '$rutaArchivo', '$biografia')";
    
        if ($conn->query($sql) === TRUE) {
            // Inserción exitosa
            $respuesta = array(
                'mensaje' => 'Usuario registrado correctamente',
                'estado' => 'ok'
            );
        } else {
            // Error en la inserción
            $respuesta = array(
                'mensaje' => 'Error al registrar el usuario: ' . $conn->error,
                'estado' => 'error'
            );
        }
    } else {
        // Error al mover el archivo
        $respuesta = array(
            'mensaje' => 'Error al subir la foto de perfil',
            'estado' => 'error'
        );
    }
} else {
    // No se subió ninguna foto
    $respuesta = array(
        'mensaje' => 'No se subió ninguna foto de perfil',
        'estado' => 'error'
    );
}

// Convertir el array de respuesta a JSON y enviarlo de vuelta al cliente
$respuesta_json = json_encode($respuesta);
header('Content-Type: application/json');
echo $respuesta_json;

$conn->close();
?>
