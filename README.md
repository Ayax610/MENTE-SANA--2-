
# MENTE SANA 
[Mente Sana Ayax]([http://cp1.awardspace.net/file-manager/www/mentesanaayax.atwebpages.com "Mente Sana Ayax](http://mentesanaayax.atwebpages.com/sobre.html)")


Aquí explicaré que es lo que realiza la página de mi equipo.


<img width="1892" height="896" alt="image" src="https://github.com/user-attachments/assets/31d8c507-c1a5-4678-867e-f2f84a2fe8ce" />



</p>


## Index.html
Creamos el index principal que es **Inicio**. 




```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Salud Mental Ayax</title>
    <link rel="stylesheet" href="estilos.css">
</head>

<body>

    <header>
        <nav class="navbar">

            <!-- Logo a la izquierda -->
            <a href="index.html" class="logo">
                <img src="logo2.png" alt="Logo de la empresa">
            </a>
           
            <div class="nombre_empresa">
                <p>
                    <span class="nombre-principal">Mente Sana</span>
                    <span class="nombre-marca">AYAX </span>
                    <span class="nombre-subtitulo">Salud Mental</span>
                </p>
            </div>

            <!-- Enlaces a la derecha -->
            <ul class="menu">
                <li><a href="index.html" class="activo">Inicio</a></li>
                <li><a href="Temas.html">Temas</a></li>
                <li><a href="test.html">Test<br> Emocional</a></li>
                <li><a href="Salud_Fisica.html">Salud Física</a></li>
                <li><a href="Consejos.html">Consejos</a></li>
                <li><a href="Ayuda.php">Ayuda</a></li>
                <li><a href="sobre.html">¿Quiénes Somos?</a></li>

            </ul>

        </nav>
    </header>

   
<main>
  

    <section class="contenido">
        <div class="texto">
              <h1>Cuida tu mente</h1>
    <h3>
        Bienvenido a Mente Sana Ayax<br>
        Tu bienestar emocional también importa.
    </h3><br><br>
            <h2>¿Qué es la salud mental?</h2>

            <p>
                La salud mental es un estado de bienestar en el que una
                persona puede hacer frente a las demandas de la vida diaria,
                trabajar de manera productiva y contribuir a su comunidad.
                Implica el equilibrio emocional, la capacidad de manejar
                el estrés, mantener relaciones saludables y tomar
                decisiones informadas.
            </p>
        </div>

        <img src="imagen_principal.png" alt="Imagen de salud mental">
        
    
    </section>

    <div class="contenedor-boton">
       
        <button class="boton" onclick="window.location.href='Temas.html'">Conocer Temas</button><br><br>
    
    </div>
    
</main>


    
        
  




<footer>
    <div class="footer-marca">
        Mente Sana <span>AYAX · LOMS</span>
    </div>

    <p class="footer-frase">
        Cuidar tu mente es parte de tu bienestar.
    </p>

    <div class="footer-linea"></div>

    <p class="footer-copy">
        © 2026 Mente Sana AYAX · LOMS
        · Todos los derechos reservados.
    </p>
</footer>



</body>
</html>

```

## Temas
Seguimos con la sección de **Temas** que contiene los problemas de la **Salud Mental**.
<img width="1892" height="906" alt="image" src="https://github.com/user-attachments/assets/008149bf-983a-4c0a-93d0-1409d0046b27" />



## Test

Aquí realizamos un **Test** verificado por la **OMS** para realizarlo y examinar aprox. tu estado mental.

<img width="1880" height="907" alt="image" src="https://github.com/user-attachments/assets/b387ecee-3279-4203-9ce6-0fe351e286ac" />


## Salud Física

En esta parte va a venir informacion y como calcular el **IMC(Indice de Masa Corporal) y los rangos del IMC**

**Crear un espacio para el bienestar emocional   ** 
<img width="1884" height="888" alt="image" src="https://github.com/user-attachments/assets/e48d6f76-7023-4ed4-b636-2dc5ddaf4691" />


## Consejos

Acá pusimos **consejos** para sentirte mejor y pequeños habitos para realizar.
<img width="1464" height="906" alt="image" src="https://github.com/user-attachments/assets/fe06954d-79e3-4043-9281-8c45c1878392" />


## Ayuda
Creamos una seccion de **Ayuda** donde te registras.
<img width="1859" height="860" alt="image" src="https://github.com/user-attachments/assets/6874f16b-2d61-425d-ba04-691e076a9b46" />

## Somos 

Acá un apartado de **Quiénes somos**.
<img width="1851" height="928" alt="image" src="https://github.com/user-attachments/assets/c321749f-8d52-4e09-9400-d69d3c301ddf" />


## Calculadora.js 

Utilizamos un archivo **Java Script** para calcular el **IMC**

```JS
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
```
## test.js

Utilizamos un archivo **Java Script** para sacar la **calificación** del **Test**.

```JS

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
```
##Conclusión 
<p>
Como equipo, esperamos que esta página sea de utilidad para los estudiantes y que les ayude a tomar mayor conciencia sobre su bienestar, recordando que cuidar nuestra salud también significa darle importancia a lo que sentimos y pensamos.


</p>


