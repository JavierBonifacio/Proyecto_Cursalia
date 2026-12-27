-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 04-06-2024 a las 20:39:08
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `cursalia`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id`, `nombre`) VALUES
(6, 'Arte'),
(5, 'Ciencias'),
(2, 'Diseño'),
(3, 'Idiomas'),
(4, 'Negocios'),
(1, 'Programación');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cursos`
--

CREATE TABLE `cursos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `descripcion` text DEFAULT NULL,
  `instructor` varchar(100) DEFAULT NULL,
  `categoria_id` int(11) DEFAULT NULL,
  `fecha_publicacion` timestamp NOT NULL DEFAULT current_timestamp(),
  `videos` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `cursos`
--

INSERT INTO `cursos` (`id`, `nombre`, `descripcion`, `instructor`, `categoria_id`, `fecha_publicacion`, `videos`) VALUES
(1, 'Curso de PHP', 'Aprende PHP desde cero.', 'Juan Pérez', 1, '2023-03-01 08:00:00', 'videos/javascript/javascript1.mp4-videos/javascript/javascript2.mp4'),
(2, 'Curso de Photoshop', 'Domina Photoshop en 30 días.', 'María Gómez', 2, '2023-03-05 09:00:00', 'videos/javascript/javascript1.mp4-videos/javascript/javascript2.mp4'),
(3, 'Inglés para Principiantes', 'Aprende inglés básico.', 'Carlos Martínez', 3, '2023-03-10 10:00:00', 'videos/javascript/javascript1.mp4-videos/javascript/javascript2.mp4'),
(4, 'Curso de JavaScript principiantes', 'Aprende a programar en javascript', 'Carlos González', 1, '2023-03-15 09:00:00', 'videos/javascript/javascript1.mp4-videos/javascript/javascript2.mp4'),
(5, 'Introducción a la Biología', 'Descubre los fundamentos de la biología.', 'Ana Martínez', 2, '2023-03-20 10:00:00', 'videos/javascript/javascript1.mp4-videos/javascript/javascript2.mp4'),
(6, 'Pintura al Óleo para Principiantes', 'Explora técnicas básicas de pintura al óleo.', 'Juan Pérez', 2, '2023-03-25 11:00:00', 'videos/javascript/javascript1.mp4-videos/javascript/javascript2.mp4');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `examenes`
--

CREATE TABLE `examenes` (
  `id` int(11) NOT NULL,
  `curso_id` int(11) NOT NULL,
  `pregunta` text NOT NULL,
  `respuesta_a` text NOT NULL,
  `respuesta_b` text NOT NULL,
  `respuesta_c` text NOT NULL,
  `respuesta_d` text NOT NULL,
  `respuesta_correcta` char(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `examenes`
--

INSERT INTO `examenes` (`id`, `curso_id`, `pregunta`, `respuesta_a`, `respuesta_b`, `respuesta_c`, `respuesta_d`, `respuesta_correcta`) VALUES
(1, 1, '¿Qué es PHP?', 'Un lenguaje de programación', 'Una base de datos', 'Un sistema operativo', 'Un editor de texto', 'A'),
(2, 1, '¿Qué significa PHP?', 'Preprocessor HyperText', 'PHP: Hypertext Preprocessor', 'Personal Home Page', 'Private Home Page', 'B'),
(3, 1, '¿Cuál es el archivo de configuración principal en PHP?', 'config.php', 'index.php', 'php.ini', 'main.php', 'C'),
(4, 2, '¿Cuál es la herramienta principal en Photoshop?', 'Pincel', 'Goma de borrar', 'Lazo', 'Todas las anteriores', 'D'),
(5, 2, '¿Qué significa RGB en Photoshop?', 'Rojo, Verde, Azul', 'Real Green Blue', 'Red Gray Blue', 'Red Green Brown', 'A'),
(6, 2, '¿Cuál es la función del filtro de desenfoque en Photoshop?', 'Aumentar la claridad', 'Reducir el ruido', 'Suavizar los bordes', 'Agregar nitidez', 'C'),
(7, 3, '¿Cómo se dice \"Hola\" en inglés?', 'Hello', 'Hola', 'Bonjour', 'Ciao', 'A'),
(8, 3, '¿Qué significa \"Goodbye\" en inglés?', 'Hola', 'Adiós', 'Gracias', 'Por favor', 'B'),
(9, 3, '¿Qué es un \"número\" en inglés?', 'Letter', 'Word', 'Sentence', 'Number', 'D'),
(10, 4, '¿Cuál es el método correcto para declarar una variable en JavaScript?', 'var variableName;', 'variable variableName;', 'v variableName;', 'None of the above', 'A'),
(11, 4, '¿Qué significa DOM en JavaScript?', 'Document Object Model', 'Data Object Model', 'Document Oriented Model', 'Data Oriented Model', 'A'),
(12, 4, '¿Cuál es el operador utilizado para concatenar cadenas en JavaScript?', '+', '&', '#', '||', 'A'),
(13, 5, '¿Qué estudia la biología?', 'La materia', 'Los números', 'Los seres vivos', 'El universo', 'C'),
(14, 5, '¿Cuál es la unidad básica de la vida?', 'Átomo', 'Célula', 'Tejido', 'Órgano', 'B'),
(15, 5, '¿Qué tipo de célula tiene núcleo definido?', 'Procariota', 'Eucariota', 'Virus', 'Bacteria', 'B'),
(16, 6, '¿Qué tipo de pintura se utiliza en la pintura al óleo?', 'Acrílico', 'Acuarela', 'Óleo', 'Tempera', 'C'),
(17, 6, '¿Qué es un lienzo en pintura al óleo?', 'Un tipo de pincel', 'Una superficie para pintar', 'Un tipo de pintura', 'Una técnica de mezcla', 'B'),
(18, 6, '¿Qué técnica se utiliza para diluir la pintura al óleo?', 'Uso de agua', 'Uso de trementina', 'Uso de alcohol', 'Uso de cera', 'B');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `lecciones`
--

CREATE TABLE `lecciones` (
  `id` int(11) NOT NULL,
  `curso_id` int(11) DEFAULT NULL,
  `titulo` varchar(100) DEFAULT NULL,
  `pdf` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `lecciones`
--

INSERT INTO `lecciones` (`id`, `curso_id`, `titulo`, `pdf`) VALUES
(1, 1, 'Introducción a PHP', 'pdfs/cursophp.pdf-pdfs/cursophp2.pdf'),
(2, 4, 'Variables y Tipos de Datos', 'pdfs/js.pdf-pdfs/js2.pdf'),
(3, 2, 'Herramientas Básicas de Photoshop', 'pdfs/cursophotoshop.pdf-pdfs/cursophotoshop2.pdf'),
(4, 5, 'Biologia', 'pdfs/biologia.pdf-pdfs/biologia2.pdf'),
(6, 3, 'Vocabulario Básico', 'pdfs/ingles.pdf-pdfs/ingles2.pdf'),
(7, 6, 'pintura', 'pdfs/pintura.pdf-pdfs/pintura2.pdf');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mensajes`
--

CREATE TABLE `mensajes` (
  `id` int(11) NOT NULL,
  `user` varchar(255) DEFAULT NULL,
  `titulo` varchar(255) DEFAULT NULL,
  `contenido` text DEFAULT NULL,
  `fecha_publicacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `mensajes`
--

INSERT INTO `mensajes` (`id`, `user`, `titulo`, `contenido`, `fecha_publicacion`) VALUES
(12, 'Estudiante1', 'Excelente curso de Python', 'Acabo de terminar el curso de Python y aprendí mucho. ¡Lo recomiendo a todos los que estén interesados en la programación!', '2024-05-14 11:27:50'),
(13, 'Profesor2', 'Nuevos materiales para el curso de Matemáticas', 'He añadido nuevos ejercicios y soluciones al curso de Matemáticas. ¡Espero que os sean útiles!', '2024-05-14 11:27:50'),
(14, 'Estudiante3', 'Dudas sobre el curso de Física', 'Tengo algunas dudas sobre el último tema del curso de Física. ¿Alguien podría ayudarme?', '2024-05-14 11:27:50'),
(15, 'Estudiante4', 'Curso de Inglés', 'El curso de Inglés es muy completo y las explicaciones son claras. ¡Mi nivel de Inglés ha mejorado mucho!', '2024-05-14 11:27:50'),
(16, 'Profesor5', 'Actualización del curso de Historia', 'He actualizado el curso de Historia con nuevos contenidos y recursos. ¡Espero que os gusten!', '2024-05-14 11:27:50'),
(17, 'Estudiante6', 'Curso de Programación en Java', 'El curso de Programación en Java es muy práctico y los ejercicios son muy útiles para entender los conceptos.', '2024-05-14 11:27:50'),
(18, 'Profesor7', 'Examen del curso de Biología', 'El examen del curso de Biología será el próximo viernes. ¡Buena suerte a todos!', '2024-05-14 11:27:50'),
(19, 'Estudiante8', 'Curso de Diseño Gráfico', 'El curso de Diseño Gráfico es muy interesante y he aprendido muchas técnicas nuevas.', '2024-05-14 11:27:50'),
(20, 'Profesor9', 'Feedback del curso de Economía', 'Me gustaría recibir vuestro feedback sobre el curso de Economía para poder mejorarlo.', '2024-05-14 11:27:50'),
(21, 'Estudiante10', 'Curso de Español', 'El curso de Español es muy bueno. Las lecciones son interesantes y he aprendido mucho.', '2024-05-14 11:27:50'),
(39, 'Pene-lope', 'Ahora mis hijos comen.', 'Desde que hice el curso de cocina con Cursalia, ahora mis hijos se comen las lentejas que da gusto.  Ahora dicen que soy su Sanji de la casa.', '2024-05-15 15:08:53');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `respuestas`
--

CREATE TABLE `respuestas` (
  `id` int(11) NOT NULL,
  `mensaje_id` int(11) DEFAULT NULL,
  `user` varchar(255) DEFAULT NULL,
  `contenido` text DEFAULT NULL,
  `fecha_publicacion` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `respuestas`
--

INSERT INTO `respuestas` (`id`, `mensaje_id`, `user`, `contenido`, `fecha_publicacion`) VALUES
(3, 39, 'userprueba', 'cvbnn', '2024-05-15 18:03:14');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sugerencias`
--

CREATE TABLE `sugerencias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `correo_electronico` varchar(100) DEFAULT NULL,
  `mensaje` text DEFAULT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `sugerencias`
--

INSERT INTO `sugerencias` (`id`, `nombre`, `correo_electronico`, `mensaje`, `fecha`) VALUES
(1, 'dfgh', 'javibono17@gmail.com', 'sdfgsdf', '2024-05-16 19:31:36');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `correo` varchar(100) DEFAULT NULL,
  `contrasena` varchar(100) DEFAULT NULL,
  `fecha_registro` timestamp NOT NULL DEFAULT current_timestamp(),
  `apellido` varchar(100) DEFAULT NULL,
  `fecha_nacimiento` date DEFAULT NULL,
  `genero` enum('Masculino','Femenino','Otro') DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `ciudad` varchar(100) DEFAULT NULL,
  `codigo_postal` varchar(20) DEFAULT NULL,
  `pais` varchar(100) DEFAULT NULL,
  `foto_perfil` varchar(255) DEFAULT NULL,
  `biografia` text DEFAULT NULL,
  `suscripcion` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_spanish2_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `correo`, `contrasena`, `fecha_registro`, `apellido`, `fecha_nacimiento`, `genero`, `telefono`, `direccion`, `ciudad`, `codigo_postal`, `pais`, `foto_perfil`, `biografia`, `suscripcion`) VALUES
(1, 'Juan', 'juan@example.com', '1234', '2023-01-15 06:00:00', 'Pérez', '1990-05-20', 'Masculino', '123456789', 'Calle Principal 123', 'Ciudad A', '12345', 'País A', 'fotos_perfil/foto_juan.jpg', 'Hola, soy Juan. Me encanta la programación.', 1),
(3, 'Carlos', 'carlos@example.com', '1234', '2023-03-01 05:00:00', 'González', '1995-07-12', 'Masculino', '555123456', 'Calle Secundaria 456', 'Ciudad C', '67890', 'País C', 'fotos_perfil/logoUser.png', 'Hola, soy Carlos. Me encanta aprender idiomas.', 1),
(4, 'Maria', 'correo@example.com', '1234', '2023-03-10 07:30:00', 'Mena', '2024-06-26', 'Masculino', '123456789', 'Calle Nueva, 123', 'Ciudad D', '12345', 'País', 'fotos_perfil/maria.png', 'Texto de biografía', 1);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `cursos`
--
ALTER TABLE `cursos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `categoria_id` (`categoria_id`);

--
-- Indices de la tabla `examenes`
--
ALTER TABLE `examenes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `curso_id` (`curso_id`);

--
-- Indices de la tabla `lecciones`
--
ALTER TABLE `lecciones`
  ADD PRIMARY KEY (`id`),
  ADD KEY `curso_id` (`curso_id`);

--
-- Indices de la tabla `mensajes`
--
ALTER TABLE `mensajes`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `respuestas`
--
ALTER TABLE `respuestas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `mensaje_id` (`mensaje_id`);

--
-- Indices de la tabla `sugerencias`
--
ALTER TABLE `sugerencias`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `cursos`
--
ALTER TABLE `cursos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `examenes`
--
ALTER TABLE `examenes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT de la tabla `lecciones`
--
ALTER TABLE `lecciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `mensajes`
--
ALTER TABLE `mensajes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT de la tabla `respuestas`
--
ALTER TABLE `respuestas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `sugerencias`
--
ALTER TABLE `sugerencias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `cursos`
--
ALTER TABLE `cursos`
  ADD CONSTRAINT `cursos_ibfk_1` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`);

--
-- Filtros para la tabla `examenes`
--
ALTER TABLE `examenes`
  ADD CONSTRAINT `examenes_ibfk_1` FOREIGN KEY (`curso_id`) REFERENCES `cursos` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `lecciones`
--
ALTER TABLE `lecciones`
  ADD CONSTRAINT `lecciones_ibfk_1` FOREIGN KEY (`curso_id`) REFERENCES `cursos` (`id`);

--
-- Filtros para la tabla `respuestas`
--
ALTER TABLE `respuestas`
  ADD CONSTRAINT `respuestas_ibfk_1` FOREIGN KEY (`mensaje_id`) REFERENCES `mensajes` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
