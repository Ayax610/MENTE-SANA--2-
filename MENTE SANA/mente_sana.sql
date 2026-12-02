/* Creamos la base de datos mente_sana */
CREATE DATABASE mente_sana
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

/* Seleccionamos la base de datos */
USE mente_sana;

/* Creamos la tabla para guardar las solicitudes de ayuda */
CREATE TABLE solicitudes_ayuda (

    /* @param id: identifica cada solicitud */
    id INT AUTO_INCREMENT PRIMARY KEY,

    /* @param nombre: nombre del estudiante */
    nombre VARCHAR(100) NOT NULL,

    /* @param edad: edad del estudiante */
    edad TINYINT UNSIGNED NOT NULL,

    /* @param carrera: carrera técnica que estudia */
    carrera VARCHAR(100) NOT NULL,

    /* @param correo: correo para poder contactarlo */
    correo VARCHAR(150) NOT NULL,

    /* @param mensaje: motivo por el que solicita ayuda */
    mensaje VARCHAR(1000) NOT NULL,

    /* @param consentimiento: indica si aceptó el uso de sus datos */
    consentimiento TINYINT(1) NOT NULL DEFAULT 0,

    /* @param creado_en: fecha y hora en que se registra la solicitud */
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

/* Consultamos los datos del servidor y del usuario conectado */
SELECT @@hostname, @@port, CURRENT_USER();

/* Mostramos todas las solicitudes que se han registrado */
SELECT * FROM solicitudes_ayuda;
