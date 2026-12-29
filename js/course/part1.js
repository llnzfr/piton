// Units 1 to 3 of the Pitón Python course (Spanish).
import { mc, fill, order, code, lesson, unit } from './helpers.js';

export const part1 = [
  unit('u1', 'Primeros pasos', 'Tu primer programa, mensajes y errores básicos', '#3b82f6', '🐣', [
    lesson('u1l1', 'Tu primer programa', [
      mc('¿Qué muestra este programa?', ['Hola', '"Hola"', 'print("Hola")', 'Nada'], 0, 'print() muestra el texto sin las comillas.', { code: 'print("Hola")' }),
      mc('¿Qué salida produce?', ['7', '3', '3 + 4', 'Error'], 0, 'print(3 + 4) calcula la suma y muestra 7.', { code: 'print(3 + 4)' }),
      fill('Completa el código para mostrar un saludo.', '___("Hola, mundo")', ['print', 'echo', 'say', 'write'], [['print']], 'La orden para mostrar texto en pantalla es print().'),
      order('Ordena las líneas para que el programa muestre primero «Hola» y después «Adiós».', ['print("Hola")', 'print("Adiós")'], 'Python ejecuta las líneas de arriba abajo.'),
      code('Escribe un programa que muestre exactamente: Hola, mundo', '# Escribe tu código aquí\n', { expect: 'Hola, mundo' }, 'print("Hola, mundo")', 'Usa print() y escribe el texto entre comillas dobles.', 'print("Hola, mundo") muestra el texto en pantalla.'),
      mc('¿Qué hace Python con esta línea?', ['La ignora; es un comentario', 'Muestra el texto', 'Da un error', 'Borra la variable'], 0, 'Todo lo que va después de # en una línea es un comentario y no se ejecuta.', { code: '# Esto es un comentario' }),
    ]),
    lesson('u1l2', 'Mostrar mensajes', 'Varios valores, comillas y saltos de línea', [
      mc('¿Qué muestra este programa?', ['Hola Ana', 'HolaAna', 'Hola, Ana', 'Error'], 0, 'print() separa con un espacio cada valor que le pasas con comas.', { code: 'print("Hola", "Ana")' }),
      mc('¿Qué salida produce?', ['A y B en dos líneas', 'AB', 'A B', 'Error'], 0, 'Cada print() termina con un salto de línea.', { code: 'print("A")\nprint("B")' }),
      fill('Completa el código para que se muestre: Me llamo Luis', 'print("Me llamo", ___)', ['"Luis"', '"Pedro"', '"Hola"'], [['"Luis"']], 'El texto necesita comillas a los dos lados.', {}),
      order('Ordena las líneas para que se muestre «Uno», «Dos» y «Tres», cada uno en su línea.', ['print("Uno")', 'print("Dos")', 'print("Tres")'], 'Cada print() escribe una línea; el orden de arriba abajo es el orden en pantalla.'),
      mc('¿Cuál de estas líneas es correcta para mostrar un texto?', ['print("Hola")', 'print("Hola)', 'print(Hola)', 'print "Hola"'], 0, 'El texto necesita comillas a los dos lados y paréntesis.', {}),
      code('Muestra dos líneas: primero `Pitón` y después `3.12`.', 'print("Pitón")\n', { expect: 'Pitón\n3.12' }, 'print("Pitón")\nprint("3.12")', 'Añade un segundo print() en otra línea.', 'Cada print() escribe en una línea nueva.'),
    ]),
    lesson('u1l3', 'Comentarios y errores', 'Comentarios con # y errores de escritura frecuentes', [
      mc('Si ejecutas este programa, ¿cuál es el problema?', ['print está escrito con mayúscula y Python no lo reconoce', 'Falta un comentario', 'Sobran los paréntesis', 'No hay ningún problema'], 0, 'Python distingue mayúsculas de minúsculas: la orden correcta es print, con minúscula.', { code: 'print("Hola")\nPrint("Hola")' }),
      fill('Completa el comentario que describe el código.', '# Calcula la ___ y la muestra\nprint(2 + 3)', ['suma', 'resta', 'frase', 'multiplicación'], [['suma']], 'El comentario describe lo que hace print(2 + 3).'),
      mc('¿Qué muestra este código?', ['5', 'print("otro texto")', 'Ninguna salida', 'Error'], 0, 'El comentario se ignora y print(2 + 3) muestra 5.', { code: '# print("otro texto")\nprint(2 + 3)' }),
      fill('Falta cerrar el paréntesis. Completa el código para que funcione.', 'print("Hola"___)', [')', '(', '"', ']'], [[')']], 'Cada paréntesis que se abre tiene que cerrarse.'),
      order('Ordena el programa para que tenga el comentario arriba y muestre «Listo».', ['# Mi primer programa', 'print("Listo")'], 'El comentario puede ir arriba para explicar el programa.'),
      code('Escribe un programa con un comentario y que muestre `Depurando`.', '# Escribe tu programa aquí\n', { expect: 'Depurando' }, '# Muestra el resultado\nprint("Depurando")', 'Usa # para el comentario y print() para el texto.', 'Los comentarios ayudan a las personas que leen el código; Python los ignora.'),
    ]),
    lesson('u1l4', 'Repaso: Primeros pasos', 'Mezcla de todo lo aprendido en la unidad', [
      mc('¿Qué salida produce este programa?', ['Hola y Mundo en dos líneas', 'Hola Mundo', 'HolaMundo', 'Error'], 0, 'Dos print() producen dos líneas.', { code: 'print("Hola")\nprint("Mundo")' }),
      fill('Completa para que se muestre: Hola Python', 'print(___, "Python")', ['"Hola"', '"Adiós"', '"Python"'], [['"Hola"']], 'El primer valor es el texto "Hola".'),
      order('Ordena el programa para que muestre «Bienvenida» y «a Pitón» en dos líneas, con un comentario arriba.', ['# Saludo', 'print("Bienvenida")', 'print("a Pitón")'], 'Primero el comentario y después cada print() en orden.'),
      mc('¿Cuál de estas líneas es un comentario?', ['# suma', 'print("suma")', '"# suma"', 'suma()'], 0, 'Los comentarios empiezan por # y no son código ejecutable.'),
      code('Muestra tres líneas: `Python`, `es` y `genial`.', '', { expect: 'Python\nes\ngenial' }, 'print("Python")\nprint("es")\nprint("genial")', 'Necesitas tres print(), uno por línea.', 'Cada print() escribe una línea nueva.'),
      code('Corrige el error para que el programa muestre `Nivel 1`.', 'Print("Nivel 1")', { expect: 'Nivel 1' }, 'print("Nivel 1")', 'La orden print se escribe en minúsculas.', 'Python distingue mayúsculas y minúsculas.'),
    ]),
  ]),

  unit('u2', 'Variables y datos', 'Guarda información y trabaja con texto y números', '#8b5cf6', '📦', [
    lesson('u2l1', 'Variables', 'Guardar valores con = y usarlos por su nombre', [
      mc('¿Qué muestra este programa?', ['20', 'edad', '"20"', 'Error'], 0, 'La variable edad guarda el número 20 y print(edad) lo muestra.', { code: 'edad = 20\nprint(edad)' }),
      mc('¿Qué muestra este programa?', ['7', '3', '10', 'Error'], 0, 'Al reasignar, el valor nuevo sustituye al anterior.', { code: 'x = 3\nx = 7\nprint(x)' }),
      fill('Completa el código para mostrar `Ana` usando la variable.', 'nombre = "Ana"\nprint(___)', ['nombre', '"nombre"', 'Ana'], [['nombre']], 'Sin comillas, Python lee el valor guardado en la variable.'),
      order('Ordena para guardar 10 en `puntos`, sumarle 5 y mostrar el resultado.', ['puntos = 10', 'puntos = puntos + 5', 'print(puntos)'], 'Primero se asigna, después se actualiza y al final se muestra.'),
      mc('¿Qué nombre de variable NO es válido en Python?', ['edad_1', '_total', '2precio', 'nombre'], 2, 'Un nombre de variable no puede empezar por un número.'),
      code('Crea la variable `lenguaje` con el texto "Python" y muéstrala con print().', 'lenguaje = \n', [['lenguaje == "Python"', 'La variable lenguaje debe valer "Python".'], ['"Python" in __stdout', 'Muestra la variable con print(lenguaje).']], 'lenguaje = "Python"\nprint(lenguaje)', 'Asigna con = y escribe el texto entre comillas.', 'Una variable guarda un valor para usarlo después con su nombre.'),
    ]),
    lesson('u2l2', 'Texto (str)', 'Concatenar, medir y dar formato al texto', [
      mc('¿Qué muestra este programa?', ['HolaAna', 'Hola Ana', 'Hola + Ana', 'Error'], 0, 'El operador + une las dos cadenas tal cual, sin añadir espacios.', { code: 'print("Hola" + "Ana")' }),
      mc('¿Qué muestra este programa?', ['6', '5', 'Python', 'Error'], 0, 'len() devuelve cuántos caracteres tiene el texto.', { code: 'print(len("Python"))' }),
      fill('Completa para mostrar PYTHON en mayúsculas.', 'texto = "python"\nprint(texto.___())', ['upper', 'lower', 'len', 'print'], [['upper']], 'upper() convierte todas las letras a mayúsculas.'),
      order('Ordena para crear un saludo con f-string y mostrarlo con el nombre Ana.', ['nombre = "Ana"', 'saludo = f"Hola, {nombre}"', 'print(saludo)'], 'Primero la variable, después la f-string que la usa y al final print().'),
      mc('¿Qué muestra `print(f"Tengo {3 + 4} años")`?', ['Tengo 7 años', 'Tengo 3 + 4 años', 'Tengo {3 + 4} años', 'Error'], 0, 'Las llaves dentro de una f-string evalúan la expresión que contienen.'),
      code('Guarda `"Pitón"` en `lenguaje` y muestra `Me gusta Pitón` usando una f-string.', 'lenguaje = "Pitón"\n', { expect: 'Me gusta Pitón', checks: [['lenguaje == "Pitón"', 'La variable lenguaje debe valer "Pitón".']] }, 'lenguaje = "Pitón"\nprint(f"Me gusta {lenguaje}")', 'Escribe print(f"Me gusta {lenguaje}").', 'Las f-strings empiezan por f y meten variables entre llaves {}.'),
    ]),
    lesson('u2l3', 'Números: int y float', 'Enteros, decimales y conversiones', [
      mc('¿Qué muestra este programa?', ['3.5', '3', '4', 'Error'], 0, 'La división con / siempre da un número decimal (float).', { code: 'print(7 / 2)' }),
      mc('¿Qué muestra este programa?', ['7.0', '7', '9', '5'], 0, 'Al operar un entero con un float, el resultado es float: 5 + 2.0 = 7.0.', { code: 'print(5 + 2.0)' }),
      fill('Completa para convertir 3.9 en el entero 3.', 'print(___(3.9))', ['int', 'str', 'float', 'round'], [['int']], 'int() trunca los decimales y deja la parte entera.'),
      fill('Completa para unir el texto con el número 12.', 'print("Tengo " + ___(12) + " años")', ['str', 'int', 'float', 'len'], [['str']], 'No se puede unir texto y número con +; str() convierte el número a texto.'),
      order('Ordena para dividir 5 entre 2 y mostrar el resultado.', ['a = 5', 'b = 2', 'print(a / b)'], '5 / 2 = 2.5.'),
      code('Crea `precio = 19.99` y `unidades = 3`; muestra el total con print(precio * unidades).', 'precio = 19.99\nunidades = 3\n', { expect: '59.97', checks: [['precio == 19.99', 'precio debe valer 19.99.'], ['unidades == 3', 'unidades debe valer 3.']] }, 'precio = 19.99\nunidades = 3\nprint(precio * unidades)', 'Multiplica las dos variables dentro de print().', 'int es un número entero; float tiene decimales.'),
    ]),
    lesson('u2l4', 'Repaso: Variables y datos', 'Variables, texto, números y conversiones juntos', [
      mc('¿Qué muestra este programa?', ['4', '9', '13', 'Error'], 0, 'b guarda el valor 4; cambiar a después no cambia b.', { code: 'a = 4\nb = a\na = 9\nprint(b)' }),
      fill('Completa la f-string para mostrar la edad.', 'nombre = "Luz"\nedad = 25\nprint(f"{nombre} tiene ___ años")', ['{edad}', 'edad', '"{edad}"', '{nombre}'], [['{edad}']], 'Dentro de una f-string, la variable va entre llaves y sin comillas.'),
      order('Ordena para mostrar `Pitón 3.14` con una f-string.', ['nombre = "Pitón"', 'version = 3.14', 'print(f"{nombre} {version}")'], 'Las dos variables se crean antes de imprimir la f-string.'),
      mc('¿Qué muestra este programa?', ['55', '10', '5 5', 'Error'], 0, 'Con + entre dos textos se concatenan: "5" + "5" produce "55".', { code: 'print("5" + "5")' }),
      code('Guarda tu nombre en `nombre` y tu edad en `edad`. Después muestra `Me llamo ... y tengo ... años` con una f-string.', 'nombre = \nedad = \n', [['isinstance(nombre, str) and nombre.strip() != ""', 'Define nombre como un texto no vacío.'], ['isinstance(edad, int) and edad > 0', 'Define edad como un número entero positivo.'], ['f"Me llamo {nombre} y tengo {edad} años" in __stdout', 'Muestra el saludo con una f-string: Me llamo ... y tengo ... años.']], 'nombre = "Ana"\nedad = 20\nprint(f"Me llamo {nombre} y tengo {edad} años")', 'Usa comillas para el nombre, un número entero para la edad y print(f"...").', 'Las variables pueden ser de distintos tipos y las f-strings las muestran con su valor.'),
      code('Corrige el código para que muestre `Tienes 3 manzanas`.', 'manzanas = 3\nprint("Tienes " + manzanas + " manzanas")', { expect: 'Tienes 3 manzanas' }, 'manzanas = 3\nprint("Tienes " + str(manzanas) + " manzanas")', 'Convierte el número a texto con str().', 'str() convierte números a texto para poder unirlos con +.'),
    ]),
  ]),

  unit('u3', 'Números y operadores', 'Operaciones, divisiones, potencias y comparaciones', '#f59e0b', '🔢', [
    lesson('u3l1', 'Suma, resta y multiplicación', 'Los operadores básicos y su orden', [
      mc('¿Qué muestra este programa?', ['4', '14', '20', 'Error'], 0, 'La multiplicación se hace antes que la resta: 3 * 2 = 6 y 10 - 6 = 4.', { code: 'print(10 - 3 * 2)' }),
      fill('Completa para que se muestre 42.', 'print(6 ___ 7)', ['*', '+', '-', '**'], [['*']], '6 por 7 es 42; el operador de multiplicar es *.'),
      mc('¿Qué muestra este programa?', ['45', '153', '18', 'Error'], 0, 'La variable precio vale 15 y 15 * 3 = 45.', { code: 'precio = 15\nprint(precio * 3)' }),
      order('Ordena para calcular el doble de 12 y restarle 4.', ['doble = 12 * 2', 'resultado = doble - 4', 'print(resultado)'], '12 * 2 = 24 y 24 - 4 = 20.'),
      mc('¿Qué muestra este programa?', ['3', '-3', '13', 'Error'], 0, 'Los números negativos se suman normalmente: -5 + 8 = 3.', { code: 'print(-5 + 8)' }),
      code('Calcula y muestra el área de un rectángulo de 8 por 5.', 'ancho = 8\nalto = 5\n', { expect: '40' }, 'ancho = 8\nalto = 5\nprint(ancho * alto)', 'Multiplica ancho por alto dentro de print().', 'Los operadores funcionan igual con variables que con números.'),
    ]),
    lesson('u3l2', 'División, módulo y potencias', '//, %, ** y la división con decimales', [
      mc('¿Qué muestra este programa?', ['3', '3.5', '4', '2'], 0, 'La división entera // descarta los decimales: 7 // 2 = 3.', { code: 'print(7 // 2)' }),
      mc('¿Qué muestra este programa?', ['1', '3', '3.5', '0'], 0, 'El operador % da el resto de la división: 7 entre 2 da 3 y sobra 1.', { code: 'print(7 % 2)' }),
      fill('Completa para que se muestre 8.', 'print(2 ___ 3)', ['**', '*', '^', '//'], [['**']], 'La potencia se escribe con **: 2 ** 3 = 8. En Python ^ no es potencia.'),
      mc('¿Qué muestra este programa?', ['2.5', '2', '3', '2.0'], 0, 'La división normal / conserva los decimales: 10 / 4 = 2.5.', { code: 'print(10 / 4)' }),
      order('Ordena para repartir 17 caramelos entre 5 amigos y ver cuántos sobran.', ['total = 17', 'por_amigo = total // 5', 'sobran = total % 5', 'print(por_amigo, sobran)'], '17 // 5 = 3 caramelos para cada uno y 17 % 5 = 2 sobran.'),
      code('Convierte 130 segundos: muestra primero los minutos completos y después los segundos que sobran (2 y 10), usando // y %.', 'segundos = 130\nminutos = \nresto = \nprint(minutos)\nprint(resto)', { expect: '2\n10' }, 'segundos = 130\nminutos = segundos // 60\nresto = segundos % 60\nprint(minutos)\nprint(resto)', 'Los minutos son segundos // 60 y lo que sobra es segundos % 60.', '// da el cociente entero y % el resto.'),
    ]),
    lesson('u3l3', 'Comparaciones', 'True, False y los operadores de comparación', [
      mc('¿Qué muestra este programa?', ['True', 'False', '5', 'Error'], 0, '== pregunta si los dos valores son iguales; 5 es igual a 5, así que es True.', { code: 'print(5 == 5)' }),
      mc('¿Qué muestra este programa?', ['False', 'True', '5', 'Error'], 0, '!= significa «distinto de»; 5 no es distinto de 5, así que es False.', { code: 'print(5 != 5)' }),
      fill('Completa para que se muestre True.', 'print(10 ___ 3)', ['>', '<', '==', '>='], [['>']], '10 es mayor que 3, y se escribe con >.'),
      mc('¿Qué tipo de valor es `True`?', ['Booleano (bool)', 'Texto', 'Número entero', 'Lista'], 0, 'True y False son valores booleanos (bool), que solo pueden ser verdadero o falso.'),
      order('Ordena para comprobar si una persona es mayor de edad y mostrar el resultado.', ['edad = 18', 'es_mayor = edad >= 18', 'print(es_mayor)'], '18 >= 18 es True.'),
      mc('¿Qué muestra este programa?', ['False True', 'False False', 'True True', 'Error'], 0, '"a" == "b" es False y 2 <= 2 es True; print los muestra separados por un espacio.', { code: 'print("a" == "b", 2 <= 2)' }),
    ]),
    lesson('u3l4', 'Repaso y retos', 'Paréntesis, operadores y pequeños cálculos', [
      mc('¿Qué muestra este programa?', ['20', '14', '10', '25'], 0, 'Los paréntesis se resuelven primero: 2 + 3 = 5 y 5 * 4 = 20.', { code: 'print((2 + 3) * 4)' }),
      fill('Completa para que se muestre 3.', 'print(17 ___ 5)', ['//', '%', '/', '*'], [['//']], '17 // 5 = 3 (división entera).'),
      mc('¿Qué muestra este programa?', ['0', '3', '1', '9'], 0, '9 entre 3 es exacto, así que el resto es 0.', { code: 'print(9 % 3)' }),
      order('Ordena para calcular el promedio de 8, 6 y 10 y mostrarlo.', ['suma = 8 + 6 + 10', 'promedio = suma / 3', 'print(promedio)'], '24 / 3 = 8.0.'),
      code('Muestra el resultado de 2 elevado a 10 usando el operador de potencia.', 'base = 2\nexponente = 10\n', { expect: '1024' }, 'base = 2\nexponente = 10\nprint(base ** exponente)', 'Usa ** entre base y exponente.', 'La potencia se calcula con **.'),
      code('Muestra el resultado de comprobar si 25 es múltiplo de 5 (debe salir solo `True`).', 'numero = 25\n', { expect: 'True' }, 'numero = 25\nprint(numero % 5 == 0)', 'Comprueba numero % 5 == 0 dentro de print().', 'Una comparación se puede imprimir directamente.'),
    ]),
  ]),
];
