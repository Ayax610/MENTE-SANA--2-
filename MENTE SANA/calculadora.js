/* ==========================================
   FUNCIÓN PARA CALCULAR EL ÍNDICE DE MASA CORPORAL
========================================== */

/**
 * @function calculaIMC
 * @description Obtiene el peso y la estatura del usuario,
 * calcula su IMC, determina su clasificación y muestra
 * un consejo de salud.
 * @returns {void}
 */
function calculaIMC() {

    // Obtiene el peso ingresado y lo convierte a número decimal
    // @type {number}
    const peso = parseFloat(document.getElementById('peso').value);

    // Obtiene la estatura ingresada y la convierte a número decimal
    // @type {number}
    const estatura = parseFloat(document.getElementById('estatura').value);

    // Obtiene el elemento HTML donde se mostrará el resultado
    // @type {HTMLElement}
    const contenedorResultado = document.getElementById('resultado-texto');


    /* ==========================================
       VALIDACIÓN DE LOS DATOS INGRESADOS
    ========================================== */

    // Comprueba que el peso y la estatura sean números válidos
    // y que sus valores sean mayores que cero.
    if (isNaN(peso) || isNaN(estatura) || peso <= 0 || estatura <= 0) {

        // Muestra un mensaje si los datos son incorrectos
        contenedorResultado.innerHTML =
            "Por favor, ingresa un peso y una estatura válidos.";

        // Elimina cualquier clase de clasificación anterior
        contenedorResultado.className = "";

        // Finaliza la función para evitar realizar el cálculo
        return;
    }


    /* ==========================================
       CÁLCULO DEL ÍNDICE DE MASA CORPORAL
    ========================================== */

    // Aplica la fórmula: peso / (estatura * estatura)
    // @type {number}
    const imc = peso / (estatura * estatura);


    /* ==========================================
       VARIABLES PARA LA CLASIFICACIÓN
    ========================================== */

    // Almacena la categoría correspondiente al IMC
    // @type {string}
    let clasificacion = "";

    // Almacena el consejo de salud que se mostrará al usuario
    // @type {string}
    let consejo = "";


    /* ==========================================
       IDENTIFICACIÓN DE LA CATEGORÍA DEL IMC
    ========================================== */

    // Comprueba si el IMC es menor que 18.5
    if (imc < 18.5) {

        // Asigna la categoría de bajo peso
        clasificacion = "Bajo peso";

        // Asigna una recomendación relacionada con la alimentación
        consejo = "¡Come bien y cuida de ti! Procura tener una alimentación completa y suficiente para que tu cuerpo tenga la energía que necesita.";

        // Aplica la clase CSS correspondiente
        contenedorResultado.className = "bajo-peso";

        // Comprueba si el IMC es menor que 25
    } else if (imc < 25) {

        // Asigna la categoría de peso saludable
        clasificacion = "Peso saludable";

        // Asigna una recomendación para mantener hábitos saludables
        consejo = "¡Vas muy bien! Sigue comiendo variado, mantente activo y descansa lo suficiente.";

        // Aplica la clase CSS correspondiente
        contenedorResultado.className = "peso-saludable";

        // Comprueba si el IMC es menor que 30
    } else if (imc < 30) {

        // Asigna la categoría de sobrepeso
        clasificacion = "Sobrepeso";

        // Asigna una recomendación para cuidar la salud
        consejo = "¡Cuida tu salud! Procura comer de forma equilibrada, moderar los alimentos con mucha azúcar y mantenerte activo.";

        // Aplica la clase CSS correspondiente
        contenedorResultado.className = "sobrepeso";

        // Si no cumple ninguna condición anterior
    } else {

        // Asigna la categoría de obesidad
        clasificacion = "Obesidad";

        // Asigna una recomendación para buscar orientación profesional
        consejo = "Tu salud es importante. Intenta mantener hábitos saludables y busca orientación de un profesional de salud que pueda ayudarte.";

        // Aplica la clase CSS correspondiente
        contenedorResultado.className = "obesidad";
    }


    /* ==========================================
       MOSTRAR EL RESULTADO DEL IMC
    ========================================== */

    // Inserta el IMC calculado y su clasificación en el HTML
    // toFixed(1) permite mostrar solamente un decimal.
    contenedorResultado.innerHTML = `
        Tu IMC es: <strong>${imc.toFixed(1)}</strong><br>
        Categoría: <strong>${clasificacion}</strong>
    `;


    /* ==========================================
       MOSTRAR CONSEJO DE SALUD
    ========================================== */

    // Muestra una ventana emergente con el consejo correspondiente
    // @param {string} consejo - Recomendación según la clasificación
    alert("Consejo de salud\n\n" + consejo);

}
