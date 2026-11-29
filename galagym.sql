-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 30-11-2026 a las 00:15:06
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
-- Base de datos: `galagym`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cliente`
--

CREATE TABLE `cliente` (
  `id_cliente` int(11) NOT NULL,
  `cedula` varchar(20) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `apellido` varchar(50) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `correo` varchar(50) DEFAULT NULL,
  `contrasena` varchar(255) NOT NULL,
  `id_membresia` int(11) DEFAULT NULL,
  `estado` int(1) DEFAULT 1,
  `id_rol` int(11) DEFAULT 2,
  `racha_actual` int(11) NOT NULL DEFAULT 0,
  `fecha_ultimo_entrenamiento` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalleRutina`
--

CREATE TABLE `detalleRutina` (
  `id_detalle` int(11) NOT NULL,
  `id_rutina` int(11) NOT NULL,
  `id_ejercicio` int(11) NOT NULL,
  `series` int(11) NOT NULL,
  `repeticiones` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ejercicio`
--

CREATE TABLE `ejercicio` (
  `id_ejercicio` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `descripcion` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `ejercicio`
--

INSERT INTO `ejercicio` (`id_ejercicio`, `nombre`, `imagen`, `descripcion`) VALUES
(1, 'Press de Banca Plano con Barra', 'img/ejercicios/press_banca_plano.jpg', 'Ejercicio compuesto principal para fuerza e hipertrofia del pectoral mayor'),
(2, 'Press Inclinado con Mancuernas', 'img/ejercicios/press_inclinado_mancuernas.jpg', 'Trabajo enfocado en la porcion superior del pectoral con mayor recorrido'),
(3, 'Aperturas con Mancuernas', 'img/ejercicios/aperturas_mancuernas.jpg', 'Aislamiento y estiramiento profundo para las fibras del pectoral'),
(4, 'Cruce de Poleas', 'img/ejercicios/cruce_poleas.jpg', 'Contraccion constante en polea alta para definir la parte interna e inferior del pecho'),
(5, 'Fondos en Paralelas', 'img/ejercicios/fondos_paralelas.jpg', 'Empuje con peso corporal inclinando el torso hacia adelante para pectoral y triceps'),
(6, 'Dominadas', 'img/ejercicios/dominadas.jpg', 'Traccion vertical con peso corporal para amplitud de dorsal ancho'),
(7, 'Jalon al Pecho en Polea', 'img/ejercicios/jalon_pecho.jpg', 'Desarrollo de dorsal ancho y espalda alta con agarre amplio'),
(8, 'Remo con Barra', 'img/ejercicios/remo_barra.jpg', 'Ejercicio basico de traccion horizontal para densidad y grosor de espalda'),
(9, 'Remo Sentado en Polea Baja', 'img/ejercicios/remo_polea_baja.jpg', 'Traccion controlada enfocada en espalda media, romboides y dorsales'),
(10, 'Remo Unilateral con Mancuerna', 'img/ejercicios/remo_unilateral_mancuerna.jpg', 'Trabajo individual de cada dorsal apoyado sobre banco plano'),
(11, 'Press Militar con Barra', 'img/ejercicios/press_militar_barra.jpg', 'Empuje vertical de pie para desarrollo general de hombros y deltoides anterior'),
(12, 'Press de Hombros con Mancuernas', 'img/ejercicios/press_hombros_mancuernas.jpg', 'Empuje vertical sentado con trayectoria natural para deltoides'),
(13, 'Elevaciones Laterales con Mancuernas', 'img/ejercicios/elevaciones_laterales.jpg', 'Aislamiento principal para la cabeza lateral del deltoides'),
(14, 'Elevaciones Frontales con Mancuernas', 'img/ejercicios/elevaciones_frontales.jpg', 'Flexion de hombro enfocada en la porcion anterior del deltoides'),
(15, 'Pajaros con Mancuernas', 'img/ejercicios/pajaros_mancuernas.jpg', 'Aislamiento con torso inclinado para deltoides posterior y espalda alta'),
(16, 'Curl de Biceps con Barra', 'img/ejercicios/curl_biceps_barra.jpg', 'Ejercicio clasico de flexion de codo para masa en el biceps braquial'),
(17, 'Curl Alterno con Mancuernas', 'img/ejercicios/curl_alterno_mancuernas.jpg', 'Flexion unilateral con supinacion controlada de muneca'),
(18, 'Curl Martillo con Mancuernas', 'img/ejercicios/curl_martillo.jpg', 'Agarre neutro enfocado en el braquial anterior y antebrazo'),
(19, 'Extension de Triceps en Polea con Cuerda', 'img/ejercicios/extension_triceps_cuerda.jpg', 'Aislamiento de triceps abriendo la cuerda al final del recorrido'),
(20, 'Press Frances con Barra Z', 'img/ejercicios/press_frances_barra_z.jpg', 'Extension de codos acostado enfocada en la cabeza larga del triceps'),
(21, 'Copa de Triceps con Mancuerna', 'img/ejercicios/copa_triceps_mancuerna.jpg', 'Extension vertical tras nuca para estiramiento completo del triceps'),
(22, 'Sentadilla Libre con Barra', 'img/ejercicios/sentadilla_barra.jpg', 'Ejercicio fundamental de tren inferior para cuadriceps, gluteos y core'),
(23, 'Prensa de Piernas', 'img/ejercicios/prensa_piernas.jpg', 'Empuje guiado de piernas con soporte lumbar para alta carga'),
(24, 'Extension de Cuadriceps', 'img/ejercicios/extension_cuadriceps.jpg', 'Aislamiento directo en maquina para los cuatro vastos del cuadriceps'),
(25, 'Peso Muerto Rumano', 'img/ejercicios/peso_muerto_rumano.jpg', 'Bisagra de cadera enfocada en isquiotibiales y gluteos'),
(26, 'Curl Femoral Acostado', 'img/ejercicios/curl_femoral_acostado.jpg', 'Flexion de rodilla en maquina para aislamiento de isquiotibiales'),
(27, 'Elevacion de Talones de Pie', 'img/ejercicios/elevacion_talones_pie.jpg', 'Flexion plantar con rodilla extendida para desarrollo de pantorrillas'),
(28, 'Crunch Abdominal', 'img/ejercicios/crunch_abdominal.jpg', 'Flexion basica de tronco enfocada en el recto abdominal'),
(29, 'Elevacion de Piernas Colgado', 'img/ejercicios/elevacion_piernas_colgado.jpg', 'Trabajo intenso de abdomen inferior y flexores de cadera en barra'),
(30, 'Plancha Abdominal', 'img/ejercicios/plancha_abdominal.jpg', 'Ejercicio isometrico de estabilizacion profunda para todo el core');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `empleado`
--

CREATE TABLE `empleado` (
  `id_empleado` int(11) NOT NULL,
  `cedula` varchar(15) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `apellido` varchar(50) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `correo` varchar(50) DEFAULT NULL,
  `contrasena` varchar(100) DEFAULT NULL,
  `estado` tinyint(1) DEFAULT 1,
  `id_rol` int(11) DEFAULT 2
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `empleado`
--

INSERT INTO `empleado` (`id_empleado`, `cedula`, `nombre`, `apellido`, `telefono`, `correo`, `contrasena`, `estado`, `id_rol`) VALUES
(1, '31560041', 'Franchesco', 'Ereu', '04128574348', 'ereublade@gmail.com', '$2y$10$gNraKz4t1/YJSEP0iZLkt.aWYmV3jXxLFoH6bhTAIedgOG5ZgQmH2', 1, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `membresia`
--

CREATE TABLE `membresia` (
  `id_membresia` int(11) NOT NULL,
  `tipo` varchar(50) NOT NULL,
  `monto` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `membresia`
--

INSERT INTO `membresia` (`id_membresia`, `tipo`, `monto`) VALUES
(1, 'Mensualidad Estándar', 30.00),
(2, 'Semanal Estándar', 10.00),
(3, 'Diario Estándar', 3.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metodos_pago`
--

CREATE TABLE `metodos_pago` (
  `id_metodo` int(11) NOT NULL,
  `banco` varchar(100) NOT NULL,
  `cedula` varchar(20) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `status` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pago`
--

CREATE TABLE `pago` (
  `id_pago` int(11) NOT NULL,
  `fecha` date NOT NULL,
  `monto` decimal(10,2) NOT NULL,
  `id_cliente` int(11) NOT NULL,
  `id_membresia` int(11) NOT NULL,
  `referencia` varchar(20) NOT NULL,
  `id_metodo` int(11) NOT NULL,
  `cantidad_periodos` int(11) NOT NULL DEFAULT 1,
  `estado_pago` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0: pendiente, 1: aprobado, 2: rechazado'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `rol`
--

CREATE TABLE `rol` (
  `id_rol` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `rol`
--

INSERT INTO `rol` (`id_rol`, `nombre`, `descripcion`) VALUES
(1, 'Administrador', 'Acceso a todo el sistema'),
(2, 'Usuario', 'Solo vista sin acceso a gestiones'),
(4, 'Recepcionista', 'Acceso a reportes y gestion de dinero'),
(5, 'Entrenador', 'Gestiona los ejercicios y rutinas de los clientes');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `rutina`
--

CREATE TABLE `rutina` (
  `id_rutina` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `id_empleado` int(11) DEFAULT NULL,
  `id_cliente` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD PRIMARY KEY (`id_cliente`),
  ADD UNIQUE KEY `cedula` (`cedula`),
  ADD UNIQUE KEY `correo` (`correo`),
  ADD KEY `fk_cliente_membresia` (`id_membresia`),
  ADD KEY `fk_cliente_rol` (`id_rol`);

--
-- Indices de la tabla `detalleRutina`
--
ALTER TABLE `detalleRutina`
  ADD PRIMARY KEY (`id_detalle`),
  ADD KEY `id_rutina` (`id_rutina`),
  ADD KEY `id_ejercicio` (`id_ejercicio`);

--
-- Indices de la tabla `ejercicio`
--
ALTER TABLE `ejercicio`
  ADD PRIMARY KEY (`id_ejercicio`);

--
-- Indices de la tabla `empleado`
--
ALTER TABLE `empleado`
  ADD PRIMARY KEY (`id_empleado`),
  ADD UNIQUE KEY `cedula` (`cedula`),
  ADD UNIQUE KEY `correo` (`correo`),
  ADD KEY `fk_empleado_rol` (`id_rol`);

--
-- Indices de la tabla `membresia`
--
ALTER TABLE `membresia`
  ADD PRIMARY KEY (`id_membresia`);

--
-- Indices de la tabla `metodos_pago`
--
ALTER TABLE `metodos_pago`
  ADD PRIMARY KEY (`id_metodo`);

--
-- Indices de la tabla `pago`
--
ALTER TABLE `pago`
  ADD PRIMARY KEY (`id_pago`),
  ADD KEY `fk_cliente_pago` (`id_cliente`),
  ADD KEY `fk_membresia_pago` (`id_membresia`),
  ADD KEY `fk_pago_metodo` (`id_metodo`);

--
-- Indices de la tabla `rol`
--
ALTER TABLE `rol`
  ADD PRIMARY KEY (`id_rol`);

--
-- Indices de la tabla `rutina`
--
ALTER TABLE `rutina`
  ADD PRIMARY KEY (`id_rutina`),
  ADD KEY `id_empleado_entrenador` (`id_empleado`),
  ADD KEY `fk_rutina_cliente` (`id_cliente`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `cliente`
--
ALTER TABLE `cliente`
  MODIFY `id_cliente` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `detalleRutina`
--
ALTER TABLE `detalleRutina`
  MODIFY `id_detalle` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `ejercicio`
--
ALTER TABLE `ejercicio`
  MODIFY `id_ejercicio` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT de la tabla `empleado`
--
ALTER TABLE `empleado`
  MODIFY `id_empleado` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `membresia`
--
ALTER TABLE `membresia`
  MODIFY `id_membresia` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `metodos_pago`
--
ALTER TABLE `metodos_pago`
  MODIFY `id_metodo` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pago`
--
ALTER TABLE `pago`
  MODIFY `id_pago` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `rol`
--
ALTER TABLE `rol`
  MODIFY `id_rol` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `rutina`
--
ALTER TABLE `rutina`
  MODIFY `id_rutina` int(11) NOT NULL AUTO_INCREMENT;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD CONSTRAINT `fk_cliente_membresia` FOREIGN KEY (`id_membresia`) REFERENCES `membresia` (`id_membresia`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_cliente_rol` FOREIGN KEY (`id_rol`) REFERENCES `rol` (`id_rol`);

--
-- Filtros para la tabla `detalleRutina`
--
ALTER TABLE `detalleRutina`
  ADD CONSTRAINT `detalleRutina_ibfk_1` FOREIGN KEY (`id_rutina`) REFERENCES `rutina` (`id_rutina`) ON DELETE CASCADE,
  ADD CONSTRAINT `detalleRutina_ibfk_2` FOREIGN KEY (`id_ejercicio`) REFERENCES `ejercicio` (`id_ejercicio`) ON DELETE CASCADE;

--
-- Filtros para la tabla `empleado`
--
ALTER TABLE `empleado`
  ADD CONSTRAINT `fk_empleado_rol` FOREIGN KEY (`id_rol`) REFERENCES `rol` (`id_rol`);

--
-- Filtros para la tabla `pago`
--
ALTER TABLE `pago`
  ADD CONSTRAINT `fk_cliente_pago` FOREIGN KEY (`id_cliente`) REFERENCES `cliente` (`id_cliente`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_membresia_pago` FOREIGN KEY (`id_membresia`) REFERENCES `membresia` (`id_membresia`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_pago_metodo` FOREIGN KEY (`id_metodo`) REFERENCES `metodos_pago` (`id_metodo`);

--
-- Filtros para la tabla `rutina`
--
ALTER TABLE `rutina`
  ADD CONSTRAINT `fk_rutina_cliente` FOREIGN KEY (`id_cliente`) REFERENCES `cliente` (`id_cliente`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `rutina_ibfk_1` FOREIGN KEY (`id_empleado`) REFERENCES `empleado` (`id_empleado`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
