
/**
 * ==========================================
 * TEST DE BIENESTAR EMOCIONAL
 * ==========================================
 *
 * @file test.js
 * @description Calcula el puntaje del cuestionario
 * de bienestar emocional WHO-5 y muestra el resultado.
 * @author Mente Sana AYAX
 * @version 1.0
 */


// ==========================================
// SELECCIÓN DE ELEMENTOS HTML
// ==========================================

/**
 * @const formulario
 * @description Obtiene el formulario que contiene
 * las cinco preguntas del test emocional.
 */
const formulario = document.getElementById("formTest");

/**
 * @const resultado
 * @description Obtiene la sección donde se mostrarán
 * los resultados del cuestionario.
 */
const resultado = document.getElementById("resultadoTest");


// ==========================================
// EVENTO PARA ENVIAR EL FORMULARIO
// ==========================================

/**
 * @event submit
 * @description Se ejecuta cuando el usuario presiona
 * el botón para ver su resultado.
 *
 * @param {Event} event - Evento de envío del formulario.
 */
formulario.addEventListener("submit", function (event) {

    // Evita que la página se recargue al enviar el formulario.
    event.preventDefault();


    // ==========================================
    // CÁLCULO DEL PUNTAJE
    // ==========================================

    /**
     * @var suma
     * @type {number}
     * @description Almacena la suma de los puntos
     * obtenidos en las cinco preguntas.
     *
     * El valor inicial es 0.
     */
    let suma = 0;


    /**
     * @loop for
     * @description Recorre las cinco preguntas
     * del cuestionario para obtener las respuestas.
     *
     * @param {number} i - Número de pregunta.
     */
    for (let i = 1; i <= 5; i++) {

        /**
         * @const respuesta
         * @description Busca la opción seleccionada
         * por el usuario en cada pregunta.
         */
        const respuesta = document.querySelector(
            `input[name="p${i}"]:checked`
        );

        // Convierte la respuesta a número y la suma al puntaje total.
        suma += Number(respuesta.value);
    }


    // ==========================================
    // CONVERSIÓN DEL PUNTAJE A PORCENTAJE
    // ==========================================

    /**
     * @var suma
     * @description Puntaje bruto obtenido.
     * Rango: de 0 a 25 puntos.
     *
     * @var porcentaje
     * @description Convierte el puntaje bruto
     * a una escala de 0 a 100.
     */
    const porcentaje = suma * 4;


    // ==========================================
    // MOSTRAR EL PUNTAJE OBTENIDO
    // ==========================================

    // Inserta el porcentaje calculado en el elemento HTML.
    document.getElementById("puntaje").textContent = porcentaje;


    // ==========================================
    // SELECCIÓN DE ELEMENTOS DEL RESULTADO
    // ==========================================

    /**
     * @const titulo
     * @description Elemento que muestra la clasificación
     * del bienestar emocional.
     */
    const titulo = document.getElementById("tituloResultado");

    /**
     * @const mensaje
     * @description Elemento que muestra la explicación
     * del resultado obtenido.
     */
    const mensaje = document.getElementById("mensajeResultado");

    /**
     * @const recomendacion
     * @description Elemento que muestra consejos
     * relacionados con el resultado.
     */
    const recomendacion = document.getElementById("recomendacion");


    // ==========================================
    // CLASIFICACIÓN DEL RESULTADO
    // ==========================================

    /**
     * @condition if
     * @description Comprueba si el puntaje bruto
     * es menor que 13.
     *
     * @param {number} suma - Puntaje total obtenido.
     *
     * Si se cumple la condición, muestra un mensaje
     * indicando que el bienestar podría necesitar atención.
     */

    if (suma < 13) {

        // Título para un resultado menor a 13 puntos.
        titulo.textContent = "Tu bienestar podría necesitar atención";


        // Mensaje explicativo del resultado.
        mensaje.textContent =
            "Tus respuestas indican un nivel de bienestar bajo durante " +
            "las últimas dos semanas. Esto no significa que tengas un " +
            "trastorno, pero sí puede ser útil hablar con alguien de confianza " +
            "o con un profesional de salud mental.";


        // Recomendación para buscar apoyo emocional.
        recomendacion.textContent =
            "Busca apoyo si te has sentido así, especialmente si esto " +
            "afecta tus actividades diarias. No tienes que afrontarlo solo.";

    } else {

        /**
         * @condition else
         * @description Se ejecuta cuando el puntaje
         * es igual o mayor a 13 puntos.
         *
         * Muestra un mensaje de bienestar favorable.
         */

        // Título del resultado favorable.
        titulo.textContent = "Tu bienestar se encuentra en un rango favorable";


        // Mensaje explicativo del resultado.
        mensaje.textContent =
            "Tus respuestas reflejan un nivel de bienestar favorable " +
            "en este cuestionario. Aun así, tus emociones pueden cambiar " +
            "y siempre merecen atención.";


        // Recomendaciones para mantener el bienestar emocional.
        recomendacion.textContent =
            "Continúa cuidando tu descanso, tus relaciones, tus actividades " +
            "favoritas y tu salud emocional.";
    }


    // ==========================================
    // MOSTRAR LA SECCIÓN DE RESULTADOS
    // ==========================================

    /**
     * @property hidden
     * @description Cambia el estado de visibilidad
     * de la sección de resultados.
     *
     * false permite mostrar el contenido.
     */
    resultado.hidden = false;


    // ==========================================
    // DESPLAZAMIENTO HACIA LOS RESULTADOS
    // ==========================================

    /**
     * @method scrollIntoView
     * @description Desplaza automáticamente la página
     * hasta la sección de resultados.
     *
     * @param {Object} options - Opciones de desplazamiento.
     * @property {string} behavior - Movimiento suave.
     * @property {string} block - Alineación al inicio.
     */
    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// ==========================================
// EVENTO PARA REINICIAR EL TEST
// ==========================================

/**
 * @event click
 * @description Se ejecuta cuando el usuario presiona
 * el botón para volver a realizar el cuestionario.
 */
document.getElementById("reiniciarTest").addEventListener("click", function () {

    // Restablece todas las respuestas del formulario.
    formulario.reset();


    // Oculta nuevamente la sección de resultados.
    resultado.hidden = true;


    // Desplaza la página hacia el inicio del formulario.
    formulario.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
