<?php
include "conexion.php";

$curso_id = $_GET['id_curso'];

// Consulta SQL para obtener los videos y los PDFs del curso
$sql = "SELECT GROUP_CONCAT(DISTINCT videos SEPARATOR '-') AS videos, GROUP_CONCAT(DISTINCT lecciones.pdf SEPARATOR '-') AS pdf
        FROM cursos
        LEFT JOIN lecciones ON cursos.id = lecciones.curso_id
        WHERE cursos.id = $curso_id
        GROUP BY cursos.id";

$result = $conn->query($sql);

// Preparar el array de datos
$data = array();

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        // Separar las rutas de los videos por los guiones "-"
        $videos = explode("-", $row['videos']);
        $row['videos'] = $videos;

        // Añadir la ruta del PDF al array de datos
        if (!is_null($row['pdf'])) {
            $row['pdf_ruta'] = $row['pdf'];
        }

        $data[] = $row;
    }
}

// Cerrar la conexión
$conn->close();

// Devolver los datos en formato JSON
header('Content-Type: application/json');
echo json_encode($data);
?>
