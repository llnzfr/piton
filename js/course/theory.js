// Theory cards for the original 40 lessons (units 1 to 10).
// Each card is a short, clear explanation shown before the exercises of its lesson.

export const legacyTheory = {
  u1l1: [
    '`print()` muestra un valor en la pantalla. El texto (una cadena) va entre comillas, por ejemplo `"Hola"`.',
    'Python ejecuta el programa línea por línea, de arriba abajo. Las mayúsculas importan: `print` funciona y `Print` da error.',
    { code: 'print("Hola")\nprint(3 + 4)' },
    { tip: 'Escribe `print` siempre en minúsculas y cierra el paréntesis.' },
  ],
  u1l2: [
    'Puedes pasar varios valores a `print()` separados por comas. Python pone un espacio entre ellos y añade un salto de línea al final.',
    'Para mostrar dos líneas distintas necesitas dos `print()`.',
    { code: 'print("Hola", "Ana")\nprint("Segunda línea")' },
    { tip: 'Las comillas dobles `"..."` y las simples `\'...\'` sirven para lo mismo.' },
  ],
  u1l3: [
    'Un comentario empieza por `#`. Python lo ignora: sirve para que las personas entiendan el código.',
    'Los errores más comunes al empezar son escribir mal una orden, olvidar cerrar comillas o paréntesis, o usar mayúsculas donde no toca.',
    { code: '# Muestra la suma\nprint(2 + 3)' },
    { tip: 'Lee siempre la última línea del error: dice el tipo de fallo y qué línea lo causó.' },
  ],
  u1l4: [
    'En esta unidad aprendiste a mostrar texto y números con `print()`, a escribir comentarios y a detectar errores de escritura.',
    'Repasa: cada `print()` escribe una línea; el texto va entre comillas; las órdenes van en minúsculas.',
    { code: '# Mi primer programa\nprint("Python")\nprint(2 + 2)' },
  ],
  u2l1: [
    'Una variable es un nombre que guarda un valor. Se crea con el signo `=`, que significa «guarda esto en».',
    'Los nombres pueden tener letras, números y guion bajo, pero no pueden empezar por un número. Distinguen mayúsculas de minúsculas.',
    { code: 'edad = 20\nnombre = "Ana"\nprint(nombre, edad)' },
    { tip: 'Si reasignas una variable, el valor nuevo sustituye al anterior.' },
  ],
  u2l2: [
    'El texto se llama `str` (cadena). Se puede unir con `+`, medir con `len()` y transformar con métodos como `.upper()` o `.lower()`.',
    'Las f-strings empiezan por `f` y permiten meter variables o expresiones entre llaves: `f"Hola, {nombre}"`.',
    { code: 'nombre = "Ana"\nprint(f"Hola, {nombre}. Tienes {len(nombre)} letras.")' },
    { tip: 'No puedes sumar un texto y un número directamente: convierte antes con `str()`.' },
  ],
  u2l3: [
    'Hay dos tipos numéricos principales: `int` (enteros) y `float` (con decimales). La división con `/` siempre devuelve `float`.',
    '`int()` corta los decimales, `float()` convierte a decimal y `str()` pasa un número a texto.',
    { code: 'print(7 / 2)\nprint(int(3.9))\nprint("Tengo " + str(12) + " años")' },
  ],
  u2l4: [
    'Repaso de la unidad: variables con `=`, textos con `+` y `len()`, números `int` y `float`, conversiones y f-strings.',
    'Un error típico es sumar texto y número sin convertir. Usa `str()` o una f-string.',
    { code: 'precio = 19.99\nunidades = 3\nprint(f"Total: {precio * unidades}")' },
  ],
  u3l1: [
    'Los operadores básicos son `+` (suma), `-` (resta) y `*` (multiplicación). Funcionan igual con números escritos directamente o con variables.',
    'La multiplicación se calcula antes que la suma y la resta. Los paréntesis cambian el orden.',
    { code: 'print(10 - 3 * 2)\nprint((10 - 3) * 2)' },
    { tip: 'Si dudas del orden, usa paréntesis: el código queda más claro.' },
  ],
  u3l2: [
    '`/` divide con decimales, `//` hace la división entera (descarta los decimales), `%` da el resto y `**` calcula potencias.',
    '`//` y `%` son muy útiles para repartir y saber cuánto sobra.',
    { code: 'print(17 // 5)\nprint(17 % 5)\nprint(2 ** 3)' },
    { tip: 'En Python la potencia es `**`; el símbolo `^` no sirve para potencias.' },
  ],
  u3l3: [
    'Las comparaciones devuelven `True` (verdadero) o `False` (falso). Son valores de tipo `bool`.',
    'Operadores: `==` igual, `!=` distinto, `>` mayor, `<` menor, `>=` mayor o igual, `<=` menor o igual.',
    { code: 'print(5 == 5)\nprint(10 >= 3)\nprint("a" != "b")' },
    { tip: '`=` asigna un valor; `==` compara. No los confundas.' },
  ],
  u3l4: [
    'Repaso: operadores aritméticos, paréntesis, `//`, `%`, potencias y comparaciones.',
    'Un programa puede calcular un resultado y mostrarlo directamente con `print(...)`.',
    { code: 'suma = 8 + 6 + 10\nprint(suma / 3)\nprint(25 % 5 == 0)' },
  ],
  u4l1: [
    'Con `if` ejecutas código solo si una condición es verdadera. La condición va seguida de `:` y el bloque interior se indenta con 4 espacios.',
    'Si la condición es falsa, Python salta el bloque y sigue con la línea siguiente.',
    { code: 'edad = 20\nif edad >= 18:\n    print("Mayor de edad")' },
    { tip: 'La indentación es obligatoria en Python: marca qué líneas van dentro del `if`.' },
  ],
  u4l2: [
    '`else` se ejecuta cuando ninguna condición anterior se cumplió. `elif` añade una condición nueva entre medias.',
    'Python prueba `if`, luego cada `elif` en orden y, si nada se cumple, entra en `else`.',
    { code: 'nota = 7\nif nota >= 9:\n    print("Excelente")\nelif nota >= 5:\n    print("Aprobado")\nelse:\n    print("Suspenso")' },
  ],
  u4l3: [
    '`and` exige que las dos condiciones sean verdaderas. `or` se cumple si al menos una lo es. `not` invierte el valor.',
    'Puedes combinar condiciones con paréntesis y comparaciones encadenadas como `10 <= n <= 20`.',
    { code: 'edad = 20\ntiene_entrada = True\nif edad >= 18 and tiene_entrada:\n    print("Entra")' },
    { tip: 'En Python hay valores que se consideran falsos: `0`, `""`, `[]`, `None` y `False`.' },
  ],
  u4l4: [
    'Repaso: decisiones con `if`, `elif` y `else`, condiciones compuestas y valores verdaderos o falsos.',
    'Ordena las condiciones de la más específica a la más general.',
    { code: 'n = -3\nif n > 0:\n    print("Positivo")\nelif n < 0:\n    print("Negativo")\nelse:\n    print("Cero")' },
  ],
  u5l1: [
    '`while` repite un bloque mientras la condición sea verdadera. Antes de entrar comprueba la condición.',
    'Dentro del bucle algo debe cambiar para que la condición acabe siendo falsa. Si no, el bucle es infinito.',
    { code: 'n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1' },
    { tip: 'Si tu programa se queda colgado, suele haber un `while` que nunca termina.' },
  ],
  u5l2: [
    '`for` recorre una secuencia. Con `range(inicio, fin, paso)` genera números: incluye el inicio y excluye el fin.',
    '`range(3)` da 0, 1 y 2. También puedes recorrer directamente un texto o una lista.',
    { code: 'for i in range(1, 6):\n    print(i)\nfor letra in "sol":\n    print(letra)' },
  ],
  u5l3: [
    'Un acumulador es una variable que empieza en 0 (o en otro valor) y se actualiza en cada vuelta del bucle.',
    '`break` corta el bucle antes de tiempo. `continue` salta al siguiente valor sin ejecutar el resto del cuerpo.',
    { code: 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)' },
  ],
  u5l4: [
    'Repaso: `while`, `for`, `range`, acumuladores, contadores, `break` y `continue`.',
    'Elige `for` cuando sabes cuántas vueltas dar y `while` cuando dependes de una condición.',
    { code: 'for i in range(10):\n    if i % 2 == 0:\n        continue\n    print(i)' },
  ],
  u6l1: [
    'Una lista guarda varios valores en orden. Se crea con corchetes: `[1, 2, 3]`.',
    'Los índices empiezan en 0. El índice `-1` es el último elemento. `len()` dice cuántos elementos tiene.',
    { code: 'frutas = ["manzana", "pera", "uva"]\nprint(frutas[0])\nprint(frutas[-1])\nprint(len(frutas))' },
  ],
  u6l2: [
    'Las listas se pueden modificar: `append()` añade al final, `remove()` quita por valor, `pop()` quita y devuelve el último y `sort()` ordena.',
    'Estos métodos cambian la lista original.',
    { code: 'tareas = ["leer"]\ntareas.append("correr")\ntareas.remove("leer")\nprint(tareas)' },
  ],
  u6l3: [
    'Puedes recorrer una lista con `for`. `sum()`, `max()` y `min()` resumen sus números.',
    'Un corte `lista[inicio:fin]` devuelve una lista nueva desde el índice inicio hasta el anterior al fin.',
    { code: 'numeros = [5, 10, 15]\nprint(sum(numeros))\nprint(numeros[1:3])' },
  ],
  u6l4: [
    'Repaso: crear listas, acceder por índice, modificarlas, recorrerlas y cortarlas.',
    'Cuando necesites guardar varios elementos del mismo tipo, una lista suele ser la primera opción.',
    { code: 'numeros = [4, 1, 9, 2]\nnumeros.sort()\nprint(numeros[0], numeros[-1])' },
  ],
  u7l1: [
    'Los textos tienen métodos muy útiles: `upper()`, `lower()`, `title()`, `strip()`, `replace()`, `count()`, `startswith()` y `endswith()`.',
    'Los métodos devuelven un texto nuevo; no cambian el original.',
    { code: 'frase = "  hola mundo  "\nprint(frase.strip().title())\nprint("banana".count("a"))' },
  ],
  u7l2: [
    'Los textos también se indexan y se cortan como las listas: `texto[0]`, `texto[-1]`, `texto[:4]`.',
    'El corte `[::-1]` invierte el texto.',
    { code: 'palabra = "Pitón"\nprint(palabra[0], palabra[-1])\nprint(palabra[::-1])' },
  ],
  u7l3: [
    '`split()` separa un texto en una lista y `join()` une una lista en un texto con el separador que elijas.',
    'Las f-strings permiten formatear números: `{precio:.2f}` muestra dos decimales.',
    { code: 'partes = "10,20,30".split(",")\nprint("-".join(partes))\nprint(f"{9.5:.2f}")' },
  ],
  u7l4: [
    'Repaso: métodos de texto, índices, cortes, `split`, `join` y formato con f-strings.',
    '`split()` siempre devuelve una lista de textos, aunque el contenido sean números.',
    { code: 'palabras = "me gusta python".split()\nprint(len(palabras), palabras[0])' },
  ],
  u8l1: [
    'Una función es un bloque de código con nombre que puedes ejecutar cuando quieras. Se define con `def` y se llama con `nombre()`.',
    'El cuerpo de la función va indentado. Definir no ejecuta: hay que llamar a la función.',
    { code: 'def saludar():\n    print("Hola")\n\nsaludar()' },
    { tip: 'Define la función antes de llamarla.' },
  ],
  u8l2: [
    'Los parámetros son variables que recibe la función. Los valores que pasas al llamarla se llaman argumentos.',
    '`return` devuelve un resultado y termina la función. Una función sin `return` devuelve `None`.',
    { code: 'def sumar(a, b):\n    return a + b\n\nprint(sumar(4, 5))' },
    { tip: '`print` muestra en pantalla; `return` entrega el valor para seguir usándolo.' },
  ],
  u8l3: [
    'Puedes dar valores por defecto a los parámetros: si no pasas ese argumento, se usa el valor por defecto.',
    'Las variables creadas dentro de una función son locales: solo existen dentro de ella.',
    { code: 'def saludar(nombre="amigo"):\n    return f"Hola, {nombre}"\n\nprint(saludar())\nprint(saludar("Ana"))' },
  ],
  u8l4: [
    'Repaso: definir y llamar funciones, parámetros, valores por defecto, ámbito y `return`.',
    'Las funciones que devuelven un valor se pueden combinar con expresiones y con otras funciones.',
    { code: 'def doble(n):\n    return n * 2\n\ndef es_par(n):\n    return n % 2 == 0\n\nprint(doble(4), es_par(4))' },
  ],
  u9l1: [
    'Un diccionario guarda pares clave: valor. Se crea con llaves: `{"nombre": "Ana", "edad": 30}`.',
    'Se accede por la clave con `diccionario[clave]`. Para añadir una clave nueva basta con asignarle un valor.',
    { code: 'persona = {"nombre": "Ana", "edad": 30}\nprint(persona["nombre"])\npersona["ciudad"] = "Madrid"\nprint(persona.get("telefono", "sin teléfono"))' },
  ],
  u9l2: [
    'Recorrer un diccionario directamente da sus claves. `.values()` da los valores y `.items()` da pares `(clave, valor)`.',
    'El operador `in` comprueba si una clave existe. `.get(clave, defecto)` evita errores con claves que no existen.',
    { code: 'edades = {"Ana": 30, "Luis": 25}\nfor nombre, edad in edades.items():\n    print(f"{nombre}: {edad}")' },
  ],
  u9l3: [
    'Una tupla es como una lista que no se puede modificar: `(3, 5)`. Un conjunto (set) no guarda repetidos: `{1, 2, 3}`.',
    'Los conjuntos permiten `&` (intersección), `|` (unión) y `-` (diferencia).',
    { code: 'punto = (3, 5)\nprint(punto[0])\nprint(set([1, 2, 2, 3]))\nprint({1, 2} & {2, 3})' },
  ],
  u9l4: [
    'Repaso: diccionarios, tuplas y conjuntos. Elige la estructura según lo que necesites: pares clave-valor, datos fijos o elementos sin repetir.',
    'Con `len()` cuentas claves en un diccionario, elementos en una tupla o valores únicos en un conjunto.',
    { code: 'inventario = {"tornillos": 10, "tuercas": 4}\nprint(sum(inventario.values()))\nprint(list(inventario.keys()))' },
  ],
  u10l1: [
    'Cuando un programa falla, Python lanza una excepción. Con `try` intentas código y con `except` capturas el error para actuar.',
    'Captura errores concretos (`ValueError`, `ZeroDivisionError`, `KeyError`, `FileNotFoundError`...) en vez de todos a ciegas.',
    { code: 'try:\n    numero = int("abc")\nexcept ValueError:\n    print("Dato inválido")' },
    { tip: 'Errores habituales: `ValueError` (valor inválido), `TypeError` (tipo equivocado), `NameError` (nombre inexistente).' },
  ],
  u10l2: [
    'Un módulo es un archivo de Python con funciones y valores. Se usa con `import`. Python trae muchos módulos listos para usar.',
    '`math` tiene matemáticas (`sqrt`, `pi`, `floor`, `ceil`); `random` genera azar (`randint`, `choice`).',
    { code: 'import math\nimport random\nprint(math.sqrt(16))\nprint(random.randint(1, 6))' },
    { tip: '`from math import sqrt` importa solo una función; `import math as m` le da un alias corto.' },
  ],
  u10l3: [
    'Un proyecto se construye por partes. Piensa qué datos necesitas (una lista de tareas), qué operaciones (agregar, contar) y cómo mostrarlos.',
    'Las funciones te ayudan a separar cada operación y a reutilizarla.',
    { code: 'def agregar(tareas, nueva):\n    tareas.append(nueva)\n\ntareas = []\nagregar(tareas, "estudiar")\nfor i, tarea in enumerate(tareas, 1):\n    print(f"{i}. {tarea}")' },
  ],
  u10l4: [
    'Repaso final de lo básico: funciones, listas, diccionarios, errores y módulos.',
    'En las siguientes unidades aprenderás funciones avanzadas, archivos, programación orientada a objetos, APIs, bases de datos, pruebas y un proyecto completo.',
    { code: 'def fizzbuzz(n):\n    if n % 15 == 0:\n        return "FizzBuzz"\n    if n % 3 == 0:\n        return "Fizz"\n    if n % 5 == 0:\n        return "Buzz"\n    return str(n)\n\nprint(fizzbuzz(15))' },
  ],
};
