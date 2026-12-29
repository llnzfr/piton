// Units 7 to 10 of the Pitón Python course (Spanish).
import { mc, fill, order, code, lesson, unit } from './helpers.js';

export const part3 = [
  unit('u7', 'Texto en profundidad', 'Métodos, cortes y formato para dominar las cadenas', '#06b6d4', '✍️', [
    lesson('u7l1', 'Métodos de texto', 'upper, lower, title, strip, replace y count', [
      mc('¿Qué muestra este programa?', ['Hola Mundo', 'hola mundo', 'HOLA MUNDO', 'Error'], 0, 'title() pone en mayúscula la primera letra de cada palabra.', { code: 'texto = "hola mundo"\nprint(texto.title())' }),
      mc('¿Qué muestra este programa?', ['hola', '"  hola  "', 'hola  ', 'Error'], 0, 'strip() quita los espacios del principio y del final.', { code: 'print("  hola  ".strip())' }),
      fill('Completa para mostrar «Me gusta Python».', 'frase = "Me gusta Java"\nprint(frase.replace(___, "Python"))', ['"Java"', 'Java', '"Python"', 'replace'], [['"Java"']], 'replace busca el texto y lo sustituye por el nuevo.'),
      fill('Completa para mostrar 3.', 'frase = "banana"\nprint(frase.___("a"))', ['count', 'find', 'len', 'upper'], [['count']], 'count() cuenta cuántas veces aparece un texto.'),
      order('Ordena para quitar los espacios, pasar a minúsculas y mostrar «hola».', ['texto = "  HOLA  "', 'limpio = texto.strip().lower()', 'print(limpio)'], 'strip quita los espacios y lower pasa a minúsculas: hola.'),
      code('Con `frase = "Aprender Python es divertido"`, muestra la frase en mayúsculas y después cuántos caracteres tiene (28).', 'frase = "Aprender Python es divertido"\n', { expect: 'APRENDER PYTHON ES DIVERTIDO\n28' }, 'frase = "Aprender Python es divertido"\nprint(frase.upper())\nprint(len(frase))', 'Usa frase.upper() y len(frase).', 'upper() pasa a mayúsculas y len() cuenta caracteres, incluidos los espacios.'),
    ]),
    lesson('u7l2', 'Indexación y cortes de texto', 'Acceder a letras y partes de un texto', [
      mc('¿Qué muestra este programa?', ['P', 'i', 'n', 'Pitón'], 0, 'El índice 0 es el primer carácter.', { code: 'palabra = "Pitón"\nprint(palabra[0])' }),
      mc('¿Qué muestra este programa?', ['n', 'P', 'ó', 'Error'], 0, 'El índice -1 es el último carácter.', { code: 'palabra = "Pitón"\nprint(palabra[-1])' }),
      fill('Completa para mostrar «prog».', 'texto = "programación"\nprint(texto[___])', [':4', '4', '0:3', '3:4'], [[':4']], 'El corte [:4] toma los cuatro primeros caracteres.'),
      fill('Completa para mostrar «2026».', 'fecha = "2026-12-29"\nprint(fecha[___])', ['0:4', '4:', ':4', '5:7'], [['0:4']], 'El corte [0:4] toma los caracteres de las posiciones 0 a 3.'),
      mc('¿Qué muestra este programa?', ['aloH', 'Hola', 'olaH', 'Error'], 0, 'El corte [::-1] recorre el texto al revés.', { code: 'print("Hola"[::-1])' }),
      code('Con `palabra = "murciélago"`, muestra sus tres primeras letras y las tres últimas, cada una en una línea (`mur` y `ago`).', 'palabra = "murciélago"\n', { expect: 'mur\nago' }, 'palabra = "murciélago"\nprint(palabra[:3])\nprint(palabra[-3:])', 'Usa palabra[:3] y palabra[-3:].', 'Los cortes funcionan igual en textos que en listas.'),
    ]),
    lesson('u7l3', 'split, join y formato', 'Separar, unir y dar formato a textos', [
      mc('¿Qué muestra este programa?', ["['rojo', 'verde', 'azul']", "['rojo,verde,azul']", 'rojo verde azul', 'Error'], 0, 'split(",") separa el texto por cada coma y devuelve una lista.', { code: 'print("rojo,verde,azul".split(","))' }),
      mc('¿Qué muestra este programa?', ['a-b-c', "['a', 'b', 'c']", 'abc', 'Error'], 0, 'join une los elementos de la lista usando "-" entre ellos.', { code: 'print("-".join(["a", "b", "c"]))' }),
      fill('Completa para mostrar la lista de palabras.', 'texto = "uno dos tres"\npartes = texto.___()\nprint(partes)', ['split', 'join', 'strip', 'upper'], [['split']], 'split() sin argumento separa por espacios.'),
      fill('Completa la f-string para mostrar «Ana tiene 25 años».', 'nombre = "Ana"\nedad = 25\nprint(f"___ tiene {edad} años")', ['{nombre}', 'nombre', '"{nombre}"', '{edad}'], [['{nombre}']], 'La variable va entre llaves y sin comillas.'),
      mc('¿Qué muestra este programa?', ['Precio: 9.50', 'Precio: 9.5', 'Precio: 9.500', 'Error'], 0, 'El formato :.2f muestra el número con dos decimales.', { code: 'precio = 9.5\nprint(f"Precio: {precio:.2f}")' }),
      code('Convierte `"10,20,30"` en una lista con split, suma sus valores convertidos con int y muestra el total (60).', 'texto = "10,20,30"\n', { expect: '60' }, 'texto = "10,20,30"\npartes = texto.split(",")\ntotal = 0\nfor p in partes:\n    total = total + int(p)\nprint(total)', 'Usa texto.split(",") y convierte cada parte con int(p).', 'split separa el texto e int convierte cada trozo en número.'),
    ]),
    lesson('u7l4', 'Repaso y retos', 'Texto: métodos, cortes y formato', [
      mc('¿Qué muestra este programa?', ['hola', 'HOLA', 'Hola', '  hola  '], 0, 'strip quita los espacios y lower pasa a minúsculas.', { code: 'print("  Hola  ".strip().lower())' }),
      fill('Completa para mostrar «l».', 'palabra = "elefante"\nprint(palabra[___])', ['1', '0', ':1', '-1'], [['1']], 'Los índices empiezan en 0: e=0, l=1.'),
      mc('¿Qué muestra este programa?', ["['1', '2', '3']", '[1, 2, 3]', "'1,2,3'", 'Error'], 0, 'split devuelve una lista de textos, no de números.', { code: 'print("1,2,3".split(","))' }),
      order('Ordena para contar las palabras de una frase.', ['frase = "me gusta python"', 'palabras = frase.split()', 'print(len(palabras))'], 'split() separa por espacios y len cuenta las palabras: 3.'),
      code('Con `nombre = "ana"` y `ciudad = "madrid"`, muestra `Ana (MADRID)` usando capitalize() y upper() con una f-string.', 'nombre = "ana"\nciudad = "madrid"\n', { expect: 'Ana (MADRID)' }, 'nombre = "ana"\nciudad = "madrid"\nprint(f"{nombre.capitalize()} ({ciudad.upper()})")', 'f"{nombre.capitalize()} ({ciudad.upper()})".', 'Los métodos de texto se pueden usar dentro de las f-strings.'),
      code('Comprueba si `"Python"` termina en `"on"` y muestra el resultado (`True`), usando endswith().', 'palabra = "Python"\n', { expect: 'True' }, 'palabra = "Python"\nprint(palabra.endswith("on"))', 'print(palabra.endswith("on")).', 'endswith() comprueba el final de un texto.'),
    ]),
  ]),

  unit('u8', 'Funciones', 'Agrupa código reutilizable con parámetros y return', '#a855f7', '🧩', [
    lesson('u8l1', 'Definir y llamar', 'Tu primera función con def', [
      mc('¿Qué muestra este programa?', ['Hola', 'Nada', 'Error', 'saludar'], 0, 'La llamada saludar() ejecuta el print que está dentro de la función.', { code: 'def saludar():\n    print("Hola")\nsaludar()' }),
      mc('¿Cuántas veces se muestra «Hola»?', ['3', '1', '2', '0'], 0, 'Cada llamada ejecuta el cuerpo una vez; hay tres llamadas.', { code: 'def hola():\n    print("Hola")\nhola()\nhola()\nhola()' }),
      fill('Completa para definir la función.', '___ despedir():\n    print("Adiós")\ndespedir()', ['def', 'function', 'func', 'define'], [['def']], 'Las funciones se definen con la palabra def.'),
      fill('Completa la llamada a la función.', 'def aviso():\n    print("Cuidado")\n___', ['aviso()', 'def aviso', 'aviso', 'print(aviso)'], [['aviso()']], 'Para ejecutar la función se escribe su nombre y paréntesis.'),
      order('Ordena para definir una función que muestre «Listo» y llamarla después.', ['def listo():', '    print("Listo")', 'listo()'], 'Primero se define y después se llama.'),
      code('Define una función `saludo` que muestre `Hola, mundo` y llámala.', 'def saludo():\n    \n', { expect: 'Hola, mundo' }, 'def saludo():\n    print("Hola, mundo")\n\nsaludo()', 'Escribe print("Hola, mundo") indentado dentro de la función y llama a saludo() fuera.', 'Una función se define con def y se ejecuta cuando se llama con ().'),
    ]),
    lesson('u8l2', 'Parámetros y return', 'Pasar datos a la función y devolver resultados', [
      mc('¿Qué muestra este programa?', ['10', '5', 'n * 2', 'Error'], 0, 'doble(5) devuelve 5 * 2 = 10, y print lo muestra.', { code: 'def doble(n):\n    return n * 2\nprint(doble(5))' }),
      mc('¿Qué muestra este programa?', ['Hola, Luz', 'Hola, nombre', 'Error', 'Nada'], 0, 'La función recibe "Luz" en el parámetro nombre y devuelve el saludo.', { code: 'def saluda(nombre):\n    return f"Hola, {nombre}"\nprint(saluda("Luz"))' }),
      fill('Completa para que print muestre 12.', 'def area(base, alto):\n    ___ base * alto\nprint(area(3, 4))', ['return', 'print', 'def', 'yield'], [['return']], 'return devuelve el resultado para que print lo muestre.'),
      fill('Completa la llamada con el argumento 7.', 'def cuadrado(n):\n    return n * n\nprint(cuadrado(___))', ['7', 'n', '"7"', 'cuadrado'], [['7']], 'El argumento es el valor que recibe el parámetro n.'),
      mc('¿Qué muestra este programa?', ['None', '10', '0', 'Error'], 0, 'Una función sin return devuelve None.', { code: 'def nada():\n    print("hola")\nprint(nada())' }),
      code('Define `sumar(a, b)` que devuelva la suma y muestra `sumar(4, 5)` (debe salir 9).', 'def sumar(a, b):\n    \n', { expect: '9' }, 'def sumar(a, b):\n    return a + b\n\nprint(sumar(4, 5))', 'Dentro de la función usa return a + b.', 'return devuelve el resultado para poder usarlo fuera.'),
    ]),
    lesson('u8l3', 'Valores por defecto y ámbito', 'Parámetros opcionales y variables locales', [
      mc('¿Qué muestra este programa?', ['Hola, amigo', 'Hola, nombre', 'Error', 'Hola, None'], 0, 'Si no se pasa argumento, el parámetro toma su valor por defecto: "amigo".', { code: 'def saludar(nombre="amigo"):\n    return f"Hola, {nombre}"\nprint(saludar())' }),
      mc('¿Qué muestra este programa?', ['Hola, Ana', 'Hola, amigo', 'Error', 'Hola, nombre'], 0, 'Al pasar "Ana", ese valor sustituye al valor por defecto.', { code: 'def saludar(nombre="amigo"):\n    return f"Hola, {nombre}"\nprint(saludar("Ana"))' }),
      fill('Completa para que se muestre 4.', 'def potencia(base, exponente=___):\n    return base ** exponente\nprint(potencia(2))', ['2', '3', '1', '0'], [['2']], 'Si el exponente por defecto es 2, potencia(2) devuelve 2 ** 2 = 4.'),
      mc('¿Qué ocurre con este programa?', ['NameError: x solo existe dentro de la función', 'Muestra 5', 'Muestra 10', 'No muestra nada'], 0, 'Las variables creadas dentro de una función son locales y no existen fuera.', { code: 'def f():\n    x = 5\nf()\nprint(x)' }),
      order('Ordena para definir una función con valor por defecto y usarla.', ['def saludo(nombre="mundo"):', '    return f"Hola, {nombre}"', 'print(saludo())', 'print(saludo("Pitón"))'], 'Las llamadas van después de la definición.'),
      code('Define `precio_final(precio, descuento=0)` que devuelva `precio - descuento`. Muestra `precio_final(100, 20)` y debajo `precio_final(50)` (80 y 50).', 'def precio_final(precio, descuento=0):\n    \n', { expect: '80\n50' }, 'def precio_final(precio, descuento=0):\n    return precio - descuento\n\nprint(precio_final(100, 20))\nprint(precio_final(50))', 'Devuelve precio - descuento y llama a la función dos veces.', 'El parámetro con valor por defecto es opcional al llamar.'),
    ]),
    lesson('u8l4', 'Repaso y retos', 'Funciones que devuelven y se combinan', [
      mc('¿Qué muestra este programa?', ['7', '8', '4', 'Error'], 0, 'doble(3) es 6 y 6 + 1 = 7.', { code: 'def doble(n):\n    return n * 2\nprint(doble(3) + 1)' }),
      fill('Completa el return para que la función devuelva el mayor de dos números.', 'def mayor(a, b):\n    if a > b:\n        return a\n    return ___', ['b', 'a', 'None', '0'], [['b']], 'Si a no es mayor que b, entonces b es el mayor (o son iguales).'),
      mc('¿Qué muestra este programa?', ['Hola Hola', 'Hola', 'HolaHola', 'Nada'], 0, 'saluda() devuelve "Hola" y se imprime dos veces separado por un espacio.', { code: 'def saluda():\n    return "Hola"\nprint(saluda(), saluda())' }),
      order('Ordena la función que calcula el cuadrado y lo muestra.', ['def cuadrado(n):', '    return n * n', 'print(cuadrado(6))'], '6 * 6 = 36.'),
      code('Define `es_par(n)` que devuelva True si n es par y False si no. Muestra `es_par(4)` y `es_par(7)` (True y False).', 'def es_par(n):\n    \n', { expect: 'True\nFalse' }, 'def es_par(n):\n    return n % 2 == 0\n\nprint(es_par(4))\nprint(es_par(7))', 'Devuelve n % 2 == 0 y llama a la función con 4 y con 7.', 'Una comparación ya es True o False y se puede devolver directamente.'),
      code('Define `saludar(nombre)` que devuelva `Hola, <nombre>!`. Recorre `["Ana", "Luis"]` y muestra cada saludo.', 'nombres = ["Ana", "Luis"]\n', { expect: 'Hola, Ana!\nHola, Luis!' }, 'def saludar(nombre):\n    return f"Hola, {nombre}!"\n\nnombres = ["Ana", "Luis"]\nfor nombre in nombres:\n    print(saludar(nombre))', 'Define saludar arriba y recorre la lista llamándola.', 'Las funciones se pueden llamar dentro de un bucle con cada elemento.'),
    ]),
  ]),

  unit('u9', 'Diccionarios, tuplas y conjuntos', 'Estructuras para pares clave-valor y colecciones especiales', '#eab308', '🗂️', [
    lesson('u9l1', 'Diccionarios', 'Pares clave: valor', [
      mc('¿Qué muestra este programa?', ['Ana', 'nombre', '30', 'Error'], 0, 'Se accede al valor por su clave: persona["nombre"] es "Ana".', { code: 'persona = {"nombre": "Ana", "edad": 30}\nprint(persona["nombre"])' }),
      mc('¿Qué muestra este programa?', ['30', 'edad', 'None', 'Error'], 0, 'Así se añade una clave nueva con su valor.', { code: 'persona = {"nombre": "Ana"}\npersona["edad"] = 30\nprint(persona["edad"])' }),
      fill('Completa para mostrar 6.', 'notas = {"Ana": 8, "Luis": 6}\nprint(notas[___])', ['"Luis"', 'Luis', '1', 'notas'], [['"Luis"']], 'La clave es el texto "Luis", entre comillas.'),
      fill('Completa para mostrar «Ana» de forma segura.', 'persona = {"nombre": "Ana", "edad": 30}\nprint(persona.___("nombre"))', ['get', 'keys', 'values', 'add'], [['get']], 'get() devuelve el valor de la clave.'),
      mc('¿Qué muestra este programa?', ["['nombre', 'edad']", "['Ana', 30]", "['nombre']", 'Error'], 0, 'list(persona.keys()) devuelve las claves como lista.', { code: 'persona = {"nombre": "Ana", "edad": 30}\nprint(list(persona.keys()))' }),
      code('Crea `stock = {"manzanas": 5, "peras": 2}`, actualiza las manzanas a 8 y muestra el valor de `"manzanas"` (8).', 'stock = {"manzanas": 5, "peras": 2}\n', { expect: '8', checks: [['stock == {"manzanas": 8, "peras": 2}', 'El diccionario debe quedar con manzanas: 8 y peras: 2.']] }, 'stock = {"manzanas": 5, "peras": 2}\nstock["manzanas"] = 8\nprint(stock["manzanas"])', 'Asigna stock["manzanas"] = 8 y luego imprímelo.', 'Los diccionarios guardan pares clave: valor y se accede por la clave.'),
    ]),
    lesson('u9l2', 'Recorrer diccionarios', 'Claves, valores e items', [
      mc('¿Qué muestra este programa?', ['Ana y Luis en líneas separadas', '30 y 25 en líneas separadas', 'Ana 30 y Luis 25', 'Error'], 0, 'Un for sobre un diccionario recorre sus claves.', { code: 'edades = {"Ana": 30, "Luis": 25}\nfor nombre in edades:\n    print(nombre)' }),
      mc('¿Qué muestra este programa?', ['Ana 30 y Luis 25 en dos líneas', 'Ana y Luis en dos líneas', '30 y 25 en dos líneas', 'Error'], 0, 'items() permite recorrer clave y valor a la vez.', { code: 'edades = {"Ana": 30, "Luis": 25}\nfor nombre, edad in edades.items():\n    print(nombre, edad)' }),
      fill('Completa para mostrar 55.', 'edades = {"Ana": 30, "Luis": 25}\nprint(sum(edades.___()))', ['values', 'keys', 'items', 'get'], [['values']], 'values() devuelve los valores del diccionario.'),
      fill('Completa para comprobar si existe la clave «tipo».', 'animal = {"tipo": "gato"}\nif "tipo" ___ animal:\n    print("Sí")', ['in', 'not in', '==', 'get'], [['in']], 'El operador in busca una clave dentro de un diccionario.'),
      mc('¿Qué muestra este programa?', ['desconocida', 'gato', 'tipo', 'Error'], 0, 'get(clave, valor_por_defecto) devuelve el valor por defecto si la clave no existe.', { code: 'animal = {"tipo": "gato"}\nprint(animal.get("edad", "desconocida"))' }),
      code('Recorre `precios = {"pan": 1.5, "leche": 2.0}` y muestra cada clave y su valor en líneas como `pan: 1.5` y `leche: 2.0`.', 'precios = {"pan": 1.5, "leche": 2.0}\n', { expect: 'pan: 1.5\nleche: 2.0' }, 'precios = {"pan": 1.5, "leche": 2.0}\nfor producto, precio in precios.items():\n    print(f"{producto}: {precio}")', 'Usa for producto, precio in precios.items(): y una f-string.', 'items() permite recorrer clave y valor a la vez.'),
    ]),
    lesson('u9l3', 'Tuplas y conjuntos', 'Inmutables y sin repetidos', [
      mc('¿Qué muestra este programa?', ['3', '5', '(3, 5)', 'Error'], 0, 'Se accede a los elementos de la tupla por índice, igual que en una lista.', { code: 'punto = (3, 5)\nprint(punto[0])' }),
      mc('¿Qué ocurre al intentar `punto[0] = 9`?', ['TypeError: las tuplas no se pueden modificar', 'Funciona y punto vale (9, 5)', 'Muestra 9', 'Nada'], 0, 'Las tuplas son inmutables: no se pueden cambiar después de crearlas.', { code: 'punto = (3, 5)\npunto[0] = 9' }),
      fill('Completa para mostrar 2.', 'colores = {"rojo", "verde", "rojo"}\nprint(___(colores))', ['len', 'set', 'list', 'sum'], [['len']], 'Un conjunto (set) no guarda repetidos: solo hay 2 colores distintos.'),
      mc('¿Qué muestra este programa?', ['{1, 2, 3}', '[1, 2, 3]', '[1, 2, 2, 3]', 'Error'], 0, 'set() elimina los repetidos y al mostrarlo aparecen llaves.', { code: 'print(set([1, 2, 2, 3]))' }),
      fill('Completa para mostrar los elementos en común: {2}.', 'a = {1, 2}\nb = {2, 3}\nprint(a ___ b)', ['&', '|', '-', '+'], [['&']], 'El operador & da la intersección: los elementos que están en los dos conjuntos.'),
      code('Crea la tupla `coordenadas = (4, 7)` y muestra la suma de sus dos valores (11).', 'coordenadas = \n', { expect: '11', checks: [['coordenadas == (4, 7)', 'coordenadas debe ser la tupla (4, 7).']] }, 'coordenadas = (4, 7)\nprint(coordenadas[0] + coordenadas[1])', 'Crea la tupla con paréntesis y suma coordenadas[0] + coordenadas[1].', 'Una tupla guarda varios valores que no cambian.'),
    ]),
    lesson('u9l4', 'Repaso y retos', 'Diccionarios, tuplas y conjuntos juntos', [
      mc('¿Qué muestra este programa?', ['8', 'Ana', 'nota', 'Error'], 0, 'alumno["nota"] es 8.', { code: 'alumno = {"nombre": "Ana", "nota": 8}\nprint(alumno["nota"])' }),
      fill('Completa para mostrar «555-1234».', 'agenda = {"Luis": "555-1234"}\nprint(agenda.___("Luis", "no existe"))', ['get', 'set', 'add', 'key'], [['get']], 'get() devuelve el valor de la clave; el segundo argumento es por si no existe.'),
      mc('¿Cuál de estas estructuras es inmutable?', ['Una tupla', 'Una lista', 'Un diccionario', 'Un conjunto'], 0, 'Las tuplas no cambian después de crearse; listas, diccionarios y conjuntos sí.'),
      order('Ordena para contar cuántas claves tiene un diccionario.', ['datos = {"a": 1, "b": 2}', 'print(len(datos))'], 'len() sobre un diccionario cuenta sus claves: 2.'),
      code('Con `inventario = {"tornillos": 10, "tuercas": 4}`, recorre los valores y suma todas las cantidades; muestra el total (14).', 'inventario = {"tornillos": 10, "tuercas": 4}\n', { expect: '14' }, 'inventario = {"tornillos": 10, "tuercas": 4}\ntotal = 0\nfor cantidad in inventario.values():\n    total = total + cantidad\nprint(total)', 'Recorre inventario.values() con un acumulador.', 'values() da los valores del diccionario para recorrerlos.'),
      code('Crea dos conjuntos `a = {1, 2, 3}` y `b = {2, 3, 4}` y muestra su intersección (elementos comunes) con el operador &. Debe salir `{2, 3}`.', 'a = {1, 2, 3}\nb = {2, 3, 4}\n', { expect: '{2, 3}' }, 'a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)', 'Usa print(a & b).', 'El operador & devuelve los elementos que están en los dos conjuntos.'),
    ]),
  ]),

  unit('u10', 'Errores, módulos y proyecto', 'Controla errores, usa módulos y construye tu mini proyecto', '#ef4444', '🚀', [
    lesson('u10l1', 'Errores y try/except', 'Capturar fallos sin que el programa se rompa', [
      mc('¿Qué tipo de error produce `int("hola")`?', ['ValueError', 'TypeError', 'NameError', 'SyntaxError'], 0, 'El texto "hola" no se puede convertir a número: ValueError.', { code: 'int("hola")' }),
      mc('¿Qué muestra este programa?', ['No se puede', 'Error', '0', 'Nada'], 0, 'El except captura la división entre cero y muestra el mensaje.', { code: 'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("No se puede")' }),
      fill('Completa para capturar el error de conversión.', 'try:\n    numero = int("abc")\nexcept ___: \n    print("Dato inválido")', ['ValueError', 'ZeroDivisionError', 'NameError', 'Error'], [['ValueError']], 'int("abc") lanza un ValueError porque "abc" no es un número.'),
      mc('¿Qué error produce usar una variable que no existe?', ['NameError', 'ValueError', 'TypeError', 'KeyError'], 0, 'NameError avisa de que el nombre no está definido.', { code: 'print(desconocida)' }),
      mc('¿Qué muestra este programa?', ['0', 'Error', 'Infinito', 'None'], 0, 'El except atrapa la división entre cero y asigna 0; el print final se ejecuta.', { code: 'try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    x = 0\nprint(x)' }),
      code('Usa try/except para convertir `"42"` con int y muestra el resultado (42); si fallara, mostraría `Error`.', 'texto = "42"\ntry:\n    \nexcept ValueError:\n    print("Error")', { expect: '42' }, 'texto = "42"\ntry:\n    print(int(texto))\nexcept ValueError:\n    print("Error")', 'Dentro del try, escribe print(int(texto)).', 'try intenta el código y except captura el error si ocurre.'),
    ]),
    lesson('u10l2', 'Módulos', 'math y random: matemáticas y azar', [
      mc('¿Qué muestra este programa?', ['4.0', '4', '8', 'Error'], 0, 'math.sqrt(16) devuelve la raíz cuadrada como número decimal: 4.0.', { code: 'import math\nprint(math.sqrt(16))' }),
      mc('¿Qué muestra este programa?', ['3', '4', '3.7', 'Error'], 0, 'math.floor(3.7) redondea hacia abajo: 3.', { code: 'import math\nprint(math.floor(3.7))' }),
      fill('Completa para mostrar 3.', 'import ___\nprint(math.ceil(2.1))', ['math', 'random', 'os', 'sys'], [['math']], 'math.ceil(2.1) redondea hacia arriba y da 3.'),
      mc('¿Qué devuelve `random.randint(1, 6)`?', ['Un entero entre 1 y 6, ambos incluidos', 'Un número decimal entre 1 y 6', 'Siempre 6', 'Un texto'], 0, 'randint(inicio, fin) devuelve un entero al azar incluyendo los dos extremos.', { code: 'import random\nprint(random.randint(1, 6))' }),
      fill('Completa para mostrar 5.0.', 'from math import ___\nprint(sqrt(25))', ['sqrt', 'pi', 'math', 'floor'], [['sqrt']], 'from math import sqrt importa solo la función sqrt.'),
      code('Importa `math` y muestra `math.pi` redondeado a 2 decimales con round (3.14).', 'import math\n', { expect: '3.14' }, 'import math\nprint(round(math.pi, 2))', 'Usa print(round(math.pi, 2)).', 'round(valor, decimales) redondea al número de decimales indicado.'),
    ]),
    lesson('u10l3', 'Proyecto: lista de tareas', 'Aplica listas, funciones y bucles en una mini app', [
      mc('¿Qué hace `tareas.append(tarea)`?', ['Añade la tarea al final de la lista', 'Quita la tarea de la lista', 'Muestra la tarea', 'Crea una variable nueva'], 0, 'append añade un elemento al final de la lista.'),
      fill('Completa para añadir la tarea nueva.', 'def agregar(tareas, nueva):\n    tareas.___(nueva)\n\ntareas = []\nagregar(tareas, "estudiar")\nprint(tareas)', ['append', 'remove', 'add', 'pop'], [['append']], 'append añade la tarea al final de la lista.'),
      mc('¿Qué muestra este programa?', ['2', '1', '3', 'Error'], 0, 'La lista tiene dos tareas: "estudiar" y "practicar".', { code: 'tareas = ["estudiar"]\ntareas.append("practicar")\nprint(len(tareas))' }),
      order('Ordena el programa que muestra cada tarea numerada.', ['tareas = ["leer", "correr"]', 'for i, tarea in enumerate(tareas, 1):', '    print(f"{i}. {tarea}")'], 'enumerate(tareas, 1) numera desde 1: 1. leer y 2. correr.'),
      code('Define `agregar(tareas, nueva)` que añada la tarea a la lista. Crea `tareas = []`, agrega `"estudiar"` y `"practicar"`, y muestra la lista.', 'def agregar(tareas, nueva):\n    \n\ntareas = []\n', { expect: "['estudiar', 'practicar']", checks: [['callable(agregar)', 'Debes definir la función agregar.'], ['tareas == ["estudiar", "practicar"]', 'La lista debe contener "estudiar" y "practicar".']] }, 'def agregar(tareas, nueva):\n    tareas.append(nueva)\n\ntareas = []\nagregar(tareas, "estudiar")\nagregar(tareas, "practicar")\nprint(tareas)', 'Dentro de agregar usa tareas.append(nueva); luego llama a agregar dos veces y muestra tareas.', 'Las funciones pueden modificar listas que reciben como parámetro.'),
      code('Crea `completadas = 2` y `total = 5` y muestra el porcentaje completado como entero con `//`: debe salir `40` (sin el símbolo %).', 'completadas = 2\ntotal = 5\n', { expect: '40' }, 'completadas = 2\ntotal = 5\nprint(completadas * 100 // total)', 'Calcula completadas * 100 // total.', '// da el cociente entero, perfecto para porcentajes sin decimales.'),
    ]),
    lesson('u10l4', 'Repaso final', 'Retos que combinan todo el curso', [
      mc('¿Qué muestra este programa?', ['[2, 4, 6]', '[1, 2, 3]', '[2, 3, 4]', 'Error'], 0, 'doble se aplica a 1, 2 y 3: [2, 4, 6].', { code: 'def doble(n):\n    return n * 2\nprint([doble(1), doble(2), doble(3)])' }),
      fill('Completa para que la función devuelva cuántos números pares hay.', 'def contar_pares(numeros):\n    total = 0\n    for n in numeros:\n        if n % 2 == 0:\n            total = total + 1\n    return ___', ['total', '0', 'numeros', 'None'], [['total']], 'El acumulador total guarda la cuenta y se devuelve al final.'),
      mc('¿Cuál de estos errores ocurre al sumar un texto y un número sin convertir?', ['TypeError', 'ValueError', 'NameError', 'KeyError'], 0, 'No se puede sumar un str y un int: TypeError.', { code: 'print("a" + 1)' }),
      order('Ordena para contar las palabras de la frase que empiezan por «p».', ['frase = "pato perro gato pato"', 'palabras = frase.split()', 'contador = 0', 'for p in palabras:', '    if p.startswith("p"):', '        contador = contador + 1', 'print(contador)'], 'Hay tres palabras que empiezan por p: pato, perro y pato.'),
      code('Define `fizzbuzz(n)`: devuelve `"FizzBuzz"` si n es divisible entre 3 y 5, `"Fizz"` si solo entre 3, `"Buzz"` si solo entre 5, y `str(n)` si no. Muestra `fizzbuzz(15)`, `fizzbuzz(9)`, `fizzbuzz(10)` y `fizzbuzz(7)`.', 'def fizzbuzz(n):\n    \n', { expect: 'FizzBuzz\nFizz\nBuzz\n7' }, 'def fizzbuzz(n):\n    if n % 3 == 0 and n % 5 == 0:\n        return "FizzBuzz"\n    if n % 3 == 0:\n        return "Fizz"\n    if n % 5 == 0:\n        return "Buzz"\n    return str(n)\n\nprint(fizzbuzz(15))\nprint(fizzbuzz(9))\nprint(fizzbuzz(10))\nprint(fizzbuzz(7))', 'Comprueba primero el caso de los dos divisores, después cada uno y al final devuelve str(n).', 'El orden de las condiciones importa: lo más específico primero.'),
      code('Reto final: define `resumen(numeros)` que devuelva una tupla con (suma, máximo). Muestra `resumen([3, 9, 4])` (debe salir `(16, 9)`).', 'def resumen(numeros):\n    \n', { expect: '(16, 9)' }, 'def resumen(numeros):\n    return (sum(numeros), max(numeros))\n\nprint(resumen([3, 9, 4]))', 'Devuelve (sum(numeros), max(numeros)).', 'max() devuelve el mayor valor y las tuplas agrupan varios resultados.'),
    ]),
  ]),
];
