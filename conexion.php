<?php
$servidor = "localhost";
$usuario = "root";
$clave = "";
$basedatos = "cursalia";

$conn = new mysqli($servidor, $usuario, $clave, $basedatos);

if ($conn->connect_error) {
    error_log("Fallo de conexión con la base de datos: " . $conn->connect_error);
    die("Fallo de conexión con la base de datos: " . $conn->connect_error);
}
?>