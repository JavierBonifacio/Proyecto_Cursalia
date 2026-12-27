<?php
include 'conexion.php';

session_start();

// Verificar si el usuario ha iniciado sesión
if (!isset($_SESSION['loggedin'])) {
    header('Location: login.php');
    exit;
}

// Comprobar si se enviaron datos
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || empty($_POST)) {
    echo json_encode(['success' => false, 'error' => 'No se recibieron datos válidos.']);
    exit;
}

$usuario_id = $_SESSION['usuario_id'];
$nombre = $_POST['nombre'];
$apellido = $_POST['apellido'];
$email = $_POST['email'];
$fecha_nacimiento = $_POST['fecha_nacimiento'];
$genero = $_POST['genero'];
$telefono = $_POST['telefono'];
$direccion = $_POST['direccion'];
$ciudad = $_POST['ciudad'];
$codigo_postal = $_POST['codigo_postal'];
$pais = $_POST['pais'];
$biografia = $_POST['biografia'];
$rutaArchivo = '';

// Procesar la foto de perfil
if (isset($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
    $nombreArchivo = $_FILES['foto']['name'];
    $archivoTemp = $_FILES['foto']['tmp_name'];

    // Guardar la foto en una carpeta del servidor
    $directorioDestino = 'fotos_perfil/';
    $rutaArchivo = $directorioDestino . $nombreArchivo;

    if (!move_uploaded_file($archivoTemp, $rutaArchivo)) {
        echo json_encode(['success' => false, 'error' => 'Error al subir la foto de perfil.']);
        exit;
    }
}

// Construir la consulta SQL para actualizar los datos
$sql = "UPDATE usuarios SET 
        nombre='$nombre',
        apellido='$apellido', 
        correo='$email', 
        fecha_nacimiento='$fecha_nacimiento', 
        genero='$genero', 
        telefono='$telefono', 
        direccion='$direccion', 
        ciudad='$ciudad', 
        codigo_postal='$codigo_postal', 
        pais='$pais', 
        biografia='$biografia'";

if ($rutaArchivo) {
    $sql .= ", foto_perfil='$rutaArchivo'";
}

$sql .= " WHERE id='$usuario_id'";

try {
    if ($conn->connect_error) {
        throw new Exception("Error de conexión a la base de datos: " . $conn->connect_error);
    }

    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'error' => 'Error al actualizar los datos en la base de datos: ' . $conn->error]);
    }
} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => 'Error inesperado: ' . $e->getMessage()]);
}

$conn->close();
?>
