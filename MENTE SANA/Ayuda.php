
<?php
session_start();

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Salud Mental Ayax</title>

    <link rel="stylesheet" href="estilos.css">
</head>

<body>

    <!-- =====================================
         ENCABEZADO Y BARRA DE NAVEGACIÓN
    ====================================== -->

    <header>

        <nav class="navbar">

            <!-- Logo -->
            <a href="index.html" class="logo">
                <img src="logo2.png" alt="Logo de la empresa">
            </a>

            <!-- Nombre de la empresa -->
            <div class="nombreEmpresa">

                <p>
                    <span class="nombrePrincipal">Mente Sana</span>
                    <span class="nombreMarca">AYAX</span>
                    <span class="nombreSubtitulo">Salud Mental</span>
                </p>

            </div>

            <!-- Menú de navegación -->
            <ul class="menu">

                <li>
                    <a href="index.html">Inicio</a>
                </li>

                <li>
                    <a href="Temas.html">Temas</a>
                </li>

                <li>
                    <a href="test.html">Test<br> Emocional</a>
                </li>

                <li>
                    <a href="Salud_Fisica.html">Salud Física</a>
                </li>

                <li>
                    <a href="Consejos.html">Consejos</a>
                </li>

                <li>
                    <a href="Ayuda.php" class="activo">Ayuda</a>
                </li>

                <li>
                    <a href="sobre.html">¿Quiénes Somos?</a>
                </li>

            </ul>

        </nav>

    </header>


    <!-- =====================================
         CONTENIDO PRINCIPAL DE AYUDA
    ====================================== -->

    <main>

        <section class="contenidoAyuda">

            <!-- =================================
                 IMAGEN DE AYUDA
            ================================== -->

            <div class="imagenAyuda">

                <img
                    src="ayuda_imagen.jpg"
                    alt="Imagen de ayuda">

            </div>


            <!-- =================================
                 INFORMACIÓN DE AYUDA
            ================================== -->

            <div class="textoAyuda">

                <h1>No estás solo</h1>

                <h3>
                    Pedir ayuda también es una forma
                    de cuidarte.
                </h3>

                <p>
                    Si te sientes triste, abrumado o con dificultades
                    para manejar tus emociones, puedes registrarte
                    para recibir ayuda y nos pondremos en contacto contigo.
                </p>

            </div>


            <!-- =================================
                 FORMULARIO DE REGISTRO
            ================================== -->

            <div class="formularioAyuda">

                <form action="procesar_formulario.php" method="post">

                    <!-- Token de seguridad CSRF -->
                    <input
                        type="hidden"
                        name="csrf_token"
                        value="<?php echo htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8'); ?>"
                    >


                    <!-- Nombre -->
                    <div class="filaCampo">

                        <label for="nombre">
                            Nombre:
                        </label>

                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            placeholder="Escribe tu nombre"
                            required
                        >

                    </div>


                    <!-- Edad -->
                    <div class="filaCampo">

                        <label for="edad">
                            Edad:
                        </label>

                        <input
                            type="number"
                            id="edad"
                            name="edad"
                            min="14"
                            max="20"
                            value="17"
                            required
                        >

                    </div>


                    <!-- Carrera técnica -->
                    <div class="filaCampo">

                        <label for="carrera">
                            Carrera Técnica:
                        </label>

                        <select
                            id="carrera"
                            name="carrera"
                            required
                        >

                            <option value="Po">
                                Programación 🖥️
                            </option>

                            <option value="Dgd">
                                Diseño Gráfico Digital 🖌️
                            </option>

                            <option value="Do">
                                Desarrollo Organizacional 🗃️
                            </option>

                            <option value="Ec">
                                Electrónica 🔌
                            </option>

                            <option value="Mc">
                                Mecatrónica 🤖
                            </option>

                            <option value="Smec">
                                Soporte y Gestión de Tecnologías de la Información 🧑‍🔧
                            </option>

                        </select>

                    </div>


                    <!-- Correo electrónico -->
                    <div class="filaCampo">

                        <label for="correo">
                            Correo Electrónico:
                        </label>

                        <input
                            type="email"
                            id="correo"
                            name="correo"
                            placeholder="Escribe tu correo electrónico"
                            required
                        >

                    </div>


                    <!-- Mensaje -->
                    <div class="filaCampo">

                        <label for="mensaje">
                            Mensaje:
                        </label>

                        <textarea
                            id="mensaje"
                            name="mensaje"
                            rows="3"
                            placeholder="Cuéntanos cómo podemos ayudarte"
                            required
                        ></textarea>

                    </div>


                    <!-- Consentimiento de datos -->
                    <div class="consentimiento">

                        <input
                            type="checkbox"
                            name="consentimiento"
                            id="consentimiento"
                            value="1"
                            required
                        >

                        <label for="consentimiento">
                            Acepto el uso de mis datos para atender esta solicitud.
                        </label>

                    </div>


                    <!-- Botón de registro -->
                    <div class="filaBoton">

                        <button
                            type="submit"
                            class="botonAyuda"
                        >
                            Registrarse
                        </button>

                    </div>

                </form>

            </div>

        </section>

    </main>


    <!-- =====================================
         PIE DE PÁGINA
    ====================================== -->

    <footer>

        <div class="footerMarca">
            Mente Sana <span>AYAX · LOMS</span>
        </div>

        <p class="footerFrase">
            Cuidar tu mente es parte de tu bienestar.
        </p>

        <div class="footerLinea"></div>

        <p class="footerCopy">
            © 2026 Mente Sana AYAX · LOMS
            · Todos los derechos reservados.
        </p>

    </footer>

</body>

</html>
