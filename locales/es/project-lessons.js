"use strict";

/** Concept checks written specifically for the 32 cumulative Star Club stages. */
const STAR_CLUB_QUIZZES = [
  ["¿En qué carpeta continuarás trabajando?", ["En `star-club` durante todas las misiones.", "En una carpeta nueva cada vez.", "En la papelera."], "Todas las misiones mejoran el mismo juego."],
  ["¿Qué hace `print` en la pantalla inicial?", ["Muestra el letrero y el objetivo del club.", "Borra los archivos.", "Cierra Python."], "`print` permite que el juego se comunique con quien juega."],
  ["¿Qué calcula `3 * 4`?", ["Doce estrellas en total.", "Siete estrellas.", "Una palabra."], "La multiplicación cuenta tres cofres con cuatro estrellas cada uno."],
  ["¿Para qué sirve la variable `stars`?", ["Para guardar el puntaje calculado.", "Para instalar Python.", "Para dibujar una carpeta."], "Una variable da nombre a un valor que volverás a usar."],
  ["¿Qué hace `int(input())`?", ["Lee la respuesta y la convierte en número entero.", "Guarda un dibujo.", "Repite siempre el juego."], "La entrada llega como texto y `int` intenta convertirla."],
  ["¿Qué significa `1 <= stars <= 10000`?", ["El puntaje está dentro de los límites.", "Hay diez mil archivos.", "El juego terminó."], "La comparación comprueba los dos extremos."],
  ["¿Para qué sirve el acumulador `total`?", ["Para sumar las recompensas de cada vuelta.", "Para guardar nombres.", "Para abrir internet."], "El total cambia cada vez que se agrega una recompensa."],
  ["¿Por qué cambia el contador dentro del ciclo?", ["Para acercarse al final y terminar.", "Para crear otra carpeta.", "Para borrar el puntaje."], "Cada vuelta reduce lo que falta por contar."],
  ["¿Qué permite una función?", ["Reutilizar una regla del juego.", "Evitar guardar los archivos.", "Cambiar el teclado."], "Una función reúne instrucciones que pueden usarse más de una vez."],
  ["¿Qué hace `append`?", ["Agrega una recompensa a la lista.", "Borra toda la lista.", "Convierte texto en fecha."], "La lista conserva las recompensas aceptadas."],
  ["¿Qué error esperado maneja esta etapa?", ["Una entrada que no puede convertirse o validarse.", "Cualquier problema del equipo.", "Un error de internet."], "El juego explica solamente el fallo que sabe resolver."],
  ["¿Qué compara la ronda del juego?", ["El lugar elegido con el lugar que tiene la estrella.", "Dos carpetas de Windows.", "La fecha del equipo."], "La condición decide si el jugador encuentra la recompensa."],
  ["¿Qué hace `strip()` con el nombre?", ["Quita espacios de los extremos.", "Elimina todas las letras.", "Suma estrellas."], "La limpieza evita nombres distintos por espacios accidentales."],
  ["¿Por qué se divide el proyecto en archivos?", ["Para separar responsabilidades y reutilizar reglas.", "Para duplicar todo el código.", "Para no ejecutar el juego."], "Cada módulo tiene una tarea clara."],
  ["¿Qué significa `except ValueError`?", ["Responder a una entrada con un valor inválido.", "Ignorar todos los errores.", "Cerrar el editor."], "El bloque atiende un error esperado y concreto."],
  ["¿Qué permite `records.json`?", ["Recordar la partida al abrir el juego otra vez.", "Instalar módulos.", "Cambiar el idioma de Windows."], "El archivo conserva los descubrimientos entre partidas."],
  ["¿Qué contiene la primera fila del CSV?", ["Los nombres de las columnas.", "Una contraseña.", "El total oculto."], "El encabezado explica cada columna de la tabla."],
  ["¿Por qué cada respaldo tiene un nombre distinto?", ["Para conservar varias copias de la partida.", "Para ganar estrellas.", "Para ejecutar más rápido."], "La fecha evita reemplazar una copia anterior."],
  ["¿Qué hace `assert`?", ["Comprueba que una regla produzca lo esperado.", "Agrega un premio.", "Abre el navegador."], "Una prueba avisa cuando el resultado cambia."],
  ["¿Qué reúne el resumen?", ["La cantidad de descubrimientos y el total de estrellas.", "Todos los archivos del equipo.", "Solo el nombre del club."], "El marcador muestra dos datos relacionados."],
  ["¿Qué explica `-> Summary`?", ["El tipo de resultado que devuelve la función.", "La dirección de internet.", "Cuántas veces se repite."], "Las anotaciones ayudan a entender el contrato."],
  ["¿Por qué se usa `casefold()` al buscar?", ["Para comparar sin depender de mayúsculas.", "Para convertir texto en fecha.", "Para borrar duplicados."], "La búsqueda reconoce el mismo lugar con distinta capitalización."],
  ["¿Qué guarda la primera línea del informe diario?", ["La fecha en formato año-mes-día.", "La contraseña.", "El código de Python."], "La fecha identifica cuándo se creó el informe."],
  ["¿Qué calculan `//` y `%` en la tienda?", ["Premios completos y estrellas sobrantes.", "Fechas y horas.", "Nombres y carpetas."], "Una operación cuenta premios y la otra el resto."],
  ["¿Para qué sirve SQLite en el juego?", ["Para conservar y consultar la partida en una base de datos.", "Para dibujar a Pipo.", "Para instalar el navegador."], "SQLite viene con Python y organiza los descubrimientos."],
  ["¿Qué garantiza una transacción?", ["Guardar la ronda completa o no guardar nada.", "Que nunca haya errores.", "Que cada estrella use otra base."], "Si una parte falla, el grupo se revierte."],
  ["¿Qué decide el primer argumento de la aplicación?", ["La acción que realizará el juego.", "La versión de Windows.", "El color del editor."], "La terminal permite elegir entre agregar, listar o sumar."],
  ["¿Para qué sirve JSON en el marcador?", ["Para representar datos que otro programa puede leer.", "Para sumar sin números.", "Para crear una imagen."], "JSON intercambia datos con una estructura conocida."],
  ["¿Qué hace la tienda cuando compras un premio?", ["Resta su costo de las estrellas disponibles.", "Borra la base de datos.", "Cambia todos los nombres."], "La compra se guarda para recordar las estrellas gastadas."],
  ["¿Qué debe cambiar una búsqueda?", ["Nada: solo debe consultar la partida.", "El total de estrellas.", "Todas las fechas."], "Buscar es una operación de solo lectura."],
  ["¿Por qué la prueba completa usa datos aislados?", ["Para no mezclar la prueba con la partida real.", "Para ocultar fallos.", "Para evitar ejecutar Python."], "Una prueba aislada puede repetirse con seguridad."],
  ["¿Qué demuestra que el juego está terminado?", ["Que se ejecuta, guarda datos y supera sus pruebas.", "Que tiene muchas líneas.", "Que solo funciona una vez."], "La entrega se apoya en resultados comprobables."]
];

/** Align every visible mission explanation and quiz with its cumulative project stage. */
function alignChildLessonsWithProject() {
  const lessons = [...window.CHILD_LESSONS, ...window.ADVANCED_CHILD_LESSONS];
  const guides = [...window.CHILD_GUIDE_BASICS, ...window.CHILD_GUIDE_ADVANCED];
  window.PROJECT_PATH.steps[0].guide = "Crea una carpeta llamada `star-club` y ábrela en tu editor. Dentro crea exactamente `labels.py` y `app.py` con el contenido mostrado. Esta será la única carpeta de trabajo durante las 32 misiones.";
  guides[0].words[3][1] = "Pedirle a la computadora que siga las instrucciones guardadas en tu programa.";
  for (let index = 0; index < lessons.length; index += 1) {
    const lesson = lessons[index];
    const stage = window.PROJECT_PATH.steps[index];
    const quiz = STAR_CLUB_QUIZZES[index];
    lesson.title = stage.title;
    lesson.story = stage.guide;
    lesson.idea = window.PROJECT_PATH.notes[index];
    lesson.question = quiz[0];
    lesson.options = quiz[1];
    lesson.answer = 0;
    lesson.why = quiz[2];
    guides[index].oops = "Si el resultado no coincide, guarda todos los archivos, revisa sus nombres y compara la primera línea diferente con el código de esta misión.";
  }
}

alignChildLessonsWithProject();
