<?php
header('Content-Type: application/json');

// Incluir el archivo de conexión
include 'conexion.php';

try {
    $query = "SELECT categorias.id AS categoria_id, categorias.nombre AS categoria_nombre, cursos.id AS curso_id, cursos.nombre AS curso_nombre, cursos.descripcion AS curso_descripcion, cursos.instructor AS curso_instructor, cursos.fecha_publicacion AS curso_fecha_publicacion FROM categorias INNER JOIN cursos ON categorias.id = cursos.categoria_id";

    $result = $conn->query($query);

    if (!$result) {
        throw new Exception("Error en la consulta: " . $conn->error);
    }

    $categorias = array();

    while ($row = $result->fetch_assoc()) {
        $categoria_id = $row['categoria_id'];
        $categoria_nombre = $row['categoria_nombre'];
        $curso_id = $row['curso_id'];
        $curso_nombre = $row['curso_nombre'];
        $curso_descripcion = $row['curso_descripcion'];
        $curso_instructor = $row['curso_instructor'];
        $curso_fecha_publicacion = $row['curso_fecha_publicacion'];

        $categorias[$categoria_id]['nombre'] = $categoria_nombre;
        $categorias[$categoria_id]['cursos'][] = array(
            'id' => $curso_id,
            'nombre' => $curso_nombre,
            'descripcion' => $curso_descripcion,
            'instructor' => $curso_instructor,
            'fecha_publicacion' => $curso_fecha_publicacion
        );
    }

    echo json_encode(array_values($categorias));

    $conn->close();
} catch (Exception $e) {
    echo json_encode(array('error' => $e->getMessage()));
}
?>
