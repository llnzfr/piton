// Units 11 to 14 of the Pitón Python course (Spanish).
import { mc, fill, order, code, lesson, unit } from './helpers.js';

export const part4 = [
  unit('u11', 'Funciones avanzadas', 'Argumentos flexibles, funciones como valores, recursión y closures', '#e879f9', '🛠️', [
    lesson('u11l1', 'Argumentos flexibles: *args y **kwargs', { blocks: [
      'A veces una función necesita recibir un número variable de argumentos. `*args` recoge todos los argumentos posicionales extra en una tupla.',
      '`**kwargs` recoge los argumentos que se pasan con nombre (por ejemplo `edad=30`) en un diccionario. El nombre `args` o `kwargs` es una convención: lo que importa son los asteriscos.',
      { code: 'def mostrar(*args, **kwargs):\n    print(args)\n    print(kwargs)\n\nmostrar(1, 2, nombre="Ana")' },
      { tip: 'Orden de parámetros: primero los normales, después `*args`, luego los que tienen valor por defecto y al final `**kwargs`.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['6', '123', '(1, 2, 3)', 'Error'], 0, 'nums es la tupla (1, 2, 3) y sum(nums) devuelve 6.', { code: 'def suma(*nums):\n    return sum(nums)\nprint(suma(1, 2, 3))' }),
      mc('Dentro de `def f(*args):`, ¿qué tipo tiene `args`?', ['Una tupla', 'Una lista', 'Un diccionario', 'Un número'], 0, '`*args` agrupa los argumentos posicionales en una tupla, que no se puede modificar.'),
      fill('Completa para recorrer los pares clave-valor de `datos`.', 'def mostrar(**datos):\n    for clave, valor in datos.___():\n        print(clave, valor)\n\nmostrar(nombre="Ana", edad=30)', ['items', 'keys', 'values', 'get'], [['items']], '`items()` devuelve pares (clave, valor) para recorrerlos con un for.'),
      mc('¿Qué muestra este programa?', ['6', '8', '5', 'Error'], 0, 'a vale 1, b vale 3 y args tiene dos valores (4 y 5): 1 + 3 + 2 = 6.', { code: 'def f(a, b=2, *args):\n    return a + b + len(args)\nprint(f(1, 3, 4, 5))' }),
      order('Ordena la función que calcula la media de cualquier cantidad de números.', ['def media(*nums):', '    return sum(nums) / len(nums)', 'print(media(2, 4, 6))'], '`*nums` recibe los tres valores como una tupla y la función devuelve 4.0.'),
      code('Define `total(*precios)` que devuelva la suma de todos los precios. Muestra `total(10, 20, 30)` (debe salir 60).', 'def total(*precios):\n    \n', { expect: '60', checks: [['callable(total)', 'Debes definir la función total.']] }, 'def total(*precios):\n    return sum(precios)\n\nprint(total(10, 20, 30))', 'Dentro de la función devuelve sum(precios) y llama a total con los tres números.', '`*precios` recibe todos los argumentos en una tupla y `sum()` la suma.'),
    ]),
    lesson('u11l2', 'Funciones como valores: lambda, map y sorted', { blocks: [
      'En Python las funciones son valores: puedes guardarlas en una variable y pasarlas como argumento a otra función.',
      'Una función `lambda` es una función anónima corta: `lambda x: x * 2`. `map()` aplica una función a cada elemento, `filter()` deja solo los que cumplen una condición y `sorted(..., key=...)` ordena usando una función.',
      { code: 'numeros = [1, 2, 3, 4]\ncuadrados = list(map(lambda n: n * n, numeros))\npares = list(filter(lambda n: n % 2 == 0, numeros))\nprint(cuadrados, pares)' },
      { tip: '`map` y `filter` devuelven iteradores perezosos: envuélvelos en `list()` si quieres ver una lista.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['10', '5', '25', 'Error'], 0, 'La lambda multiplica por 2 el valor que recibe: doble(5) devuelve 10.', { code: 'doble = lambda x: x * 2\nprint(doble(5))' }),
      mc('¿Qué muestra este programa?', ["['a', 'bb', 'ccc']", "['ccc', 'bb', 'a']", "['a', 'bb', 'ccc'] ordenados por letra", 'Error'], 0, '`key=len` ordena por longitud: primero la palabra más corta.', { code: 'print(sorted(["bb", "a", "ccc"], key=len))' }),
      fill('Completa para quedarte solo con los números pares.', 'numeros = [1, 2, 3, 4]\npares = list(filter(lambda n: n % 2 == ___, numeros))\nprint(pares)', ['0', '1', '2', '4'], [['0']], 'Un número es par cuando el resto de dividirlo entre 2 es 0.'),
      mc('¿Qué muestra este programa?', ["['1', '2', '3']", '[1, 2, 3]', "'123'", 'Error'], 0, '`map(str, ...)` convierte cada número en texto y `list()` devuelve la lista resultante.', { code: 'print(list(map(str, [1, 2, 3])))' }),
      order('Ordena el programa que eleva al cuadrado cada número con map.', ['numeros = [1, 2, 3]', 'cuadrados = list(map(lambda n: n * n, numeros))', 'print(cuadrados)'], 'map aplica la lambda a cada elemento; el resultado es [1, 4, 9].'),
      code('Con `palabras = ["sol", "montaña", "mar"]`, usa `sorted(..., key=len)` y muestra la lista ordenada de más corta a más larga.', 'palabras = ["sol", "montaña", "mar"]\n', { expect: "['sol', 'mar', 'montaña']" }, 'palabras = ["sol", "montaña", "mar"]\nprint(sorted(palabras, key=len))', 'Escribe print(sorted(palabras, key=len)).', '`sorted` con `key=len` ordena las palabras por su número de letras.'),
    ]),
    lesson('u11l3', 'Recursión y closures', { blocks: [
      'Una función recursiva se llama a sí misma. Siempre necesita un caso base que detenga la llamada y un caso recursivo que avance hacia él.',
      'Un closure es una función que recuerda variables de la función donde se creó, aunque esa función ya haya terminado. Es como una función con memoria propia.',
      { code: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))' },
      { warn: 'Si olvidas el caso base, la recursión no termina y el programa lanza `RecursionError`.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['24', '120', '6', 'Error'], 0, 'fact(4) = 4 * 3 * 2 * 1 = 24.', { code: 'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))' }),
      mc('¿Qué necesita siempre una función recursiva?', ['Un caso base que detenga la recursión', 'Un bucle while', 'Una lista', 'Un print'], 0, 'Sin caso base la función se llama para siempre y termina en RecursionError.'),
      fill('Completa el caso base para que la cuenta atrás termine.', 'def cuenta(n):\n    if n == ___: \n        return\n    print(n)\n    cuenta(n - 1)\n\ncuenta(3)', ['0', '1', '3', '-1'], [['0']], 'Cuando n llega a 0, la función termina sin volver a llamarse.'),
      mc('¿Qué muestra este programa?', ['15', '10', '5', 'Error'], 0, 'La función interior recuerda el valor x = 10 y devuelve 10 + 5 = 15.', { code: 'def exterior():\n    x = 10\n    def interior():\n        return x + 5\n    return interior()\nprint(exterior())' }),
      fill('Completa la función que crea un multiplicador.', 'def multiplicador(n):\n    def multiplicar(x):\n        return x ___ n\n    return multiplicar\n\ndoble = multiplicador(2)\nprint(doble(7))', ['*', '+', '-', '//'], [['*']], 'El closure recuerda n = 2 y multiplica x por n: 7 * 2 = 14.'),
      code('Define `suma_digitos(n)` de forma recursiva: si n es menor que 10 devuelve n; si no, devuelve `n % 10 + suma_digitos(n // 10)`. Muestra `suma_digitos(1234)` (debe salir 10).', 'def suma_digitos(n):\n    \n', { expect: '10', checks: [['callable(suma_digitos)', 'Debes definir la función suma_digitos.']] }, 'def suma_digitos(n):\n    if n < 10:\n        return n\n    return n % 10 + suma_digitos(n // 10)\n\nprint(suma_digitos(1234))', 'El último dígito es n % 10 y el resto del número es n // 10.', 'La recursión separa el número dígito a dígito hasta llegar al caso base.'),
    ]),
    lesson('u11l4', 'Repaso y retos', { blocks: [
      'Repaso de la unidad: `*args` y `**kwargs`, lambdas, `map`, `filter`, `sorted` con `key`, recursión y closures.',
      'Antes de escribir una lambda muy larga, pregúntate si una función `def` con nombre sería más clara.',
      { code: 'personas = [{"nombre": "Ana", "edad": 30}, {"nombre": "Luis", "edad": 25}]\npor_edad = sorted(personas, key=lambda p: p["edad"])\nprint(por_edad[0]["nombre"])' },
    ] }, [
      mc('¿Qué muestra este programa?', ['7', '34', '12', 'Error'], 0, 'La lambda se define y se llama en la misma expresión: 3 + 4 = 7.', { code: 'print((lambda a, b: a + b)(3, 4))' }),
      mc('¿Qué muestra este programa?', ['3', '2', '1', 'Error'], 0, 'args tiene dos valores (1, 2) y kwargs tiene uno (x=3): 2 + 1 = 3.', { code: 'def f(*args, **kwargs):\n    return len(args) + len(kwargs)\nprint(f(1, 2, x=3))' }),
      fill('Completa para multiplicar cada número por 10.', 'numeros = [1, 2, 3]\nprint(list(___(lambda x: x * 10, numeros)))', ['map', 'filter', 'sorted', 'sum'], [['map']], '`map` aplica la función lambda a cada elemento de la lista.'),
      fill('Completa el caso base de la potencia recursiva.', 'def potencia(base, exp):\n    if exp == 0:\n        return ___\n    return base * potencia(base, exp - 1)\n\nprint(potencia(2, 3))', ['1', '0', 'base', 'exp'], [['1']], 'Cualquier número elevado a 0 es 1. Con eso, potencia(2, 3) devuelve 8.'),
      code('Con `personas = [{"nombre": "Ana", "edad": 30}, {"nombre": "Luis", "edad": 25}]`, ordena por edad con `sorted(..., key=lambda p: p["edad"])` y muestra el nombre de la primera persona (debe salir `Luis`).', 'personas = [{"nombre": "Ana", "edad": 30}, {"nombre": "Luis", "edad": 25}]\n', { expect: 'Luis' }, 'personas = [{"nombre": "Ana", "edad": 30}, {"nombre": "Luis", "edad": 25}]\nordenadas = sorted(personas, key=lambda p: p["edad"])\nprint(ordenadas[0]["nombre"])', 'Guarda el resultado de sorted en una variable y muestra el nombre de la primera persona.', '`key` recibe una función que extrae el valor por el que quieres ordenar.'),
      code('Define `aplicar(funcion, valor)` que devuelva `funcion(valor)`. Muestra `aplicar(lambda x: x * 3, 7)` (debe salir 21).', 'def aplicar(funcion, valor):\n    \n', { expect: '21' }, 'def aplicar(funcion, valor):\n    return funcion(valor)\n\nprint(aplicar(lambda x: x * 3, 7))', 'Devuelve funcion(valor) y pásale una lambda que multiplica por 3.', 'Las funciones pueden recibir otras funciones como argumento.'),
    ]),
  ]),

  unit('u12', 'Comprensiones y generadores', 'Código corto y eficiente para transformar y recorrer datos', '#22c55e', '✨', [
    lesson('u12l1', 'Listas por comprensión', { blocks: [
      'Una lista por comprensión crea una lista en una sola línea: `[expresion for elemento in iterable if condicion]`. La parte del `if` es opcional.',
      'Es equivalente a un bucle `for` que hace `append()`, pero más corta y a menudo más fácil de leer cuando la expresión es sencilla.',
      { code: 'numeros = [1, 2, 3, 4, 5]\ncuadrados = [n * n for n in numeros]\npares = [n for n in numeros if n % 2 == 0]\nprint(cuadrados, pares)' },
      { tip: 'Si la comprensión ocupa demasiado o tiene varias condiciones, un bucle normal puede ser más claro.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['[2, 4, 6]', '[1, 2, 3]', '[1, 2, 3, 4, 5, 6]', 'Error'], 0, 'range(1, 4) da 1, 2 y 3; cada uno se multiplica por 2.', { code: 'print([n * 2 for n in range(1, 4)])' }),
      mc('¿Qué muestra este programa?', ['[0, 2, 4, 6, 8]', '[2, 4, 6, 8]', '[0, 1, 2, 3, 4]', 'Error'], 0, 'Recorre del 0 al 9 y conserva solo los que tienen resto 0 al dividir entre 2.', { code: 'print([n for n in range(10) if n % 2 == 0])' }),
      fill('Completa para pasar cada letra a mayúsculas.', 'letras = [c.___() for c in "hola"]\nprint(letras)', ['upper', 'lower', 'title', 'len'], [['upper']], '`upper()` convierte cada letra en mayúscula: [\'H\', \'O\', \'L\', \'A\'].'),
      mc('¿Qué muestra este programa?', ['[9, 16]', '[1, 4, 9, 16]', '[9, 16, 25]', 'Error'], 0, 'Solo pasa el filtro x > 2, así que se elevan al cuadrado 3 y 4.', { code: 'print([x * x for x in [1, 2, 3, 4] if x > 2])' }),
      order('Ordena el programa que calcula la longitud de cada palabra.', ['palabras = ["sol", "cielo"]', 'largos = [len(p) for p in palabras]', 'print(largos)'], 'La comprensión transforma cada palabra en su longitud: [3, 5].'),
      code('Crea `cuadrados` con una lista por comprensión de los números del 1 al 5 y muestra la lista (`[1, 4, 9, 16, 25]`).', '', { expect: '[1, 4, 9, 16, 25]', checks: [['cuadrados == [1, 4, 9, 16, 25]', 'La variable cuadrados debe ser la lista [1, 4, 9, 16, 25].']] }, 'cuadrados = [n * n for n in range(1, 6)]\nprint(cuadrados)', 'Usa [n * n for n in range(1, 6)] y muéstralo con print.', 'La expresión n * n se calcula para cada valor que toma n.'),
    ]),
    lesson('u12l2', 'Diccionarios y conjuntos por comprensión', { blocks: [
      'Con la misma idea puedes crear diccionarios: `{clave: valor for elemento in iterable}`. Por ejemplo, asociar cada palabra con su longitud.',
      'Los conjuntos por comprensión usan llaves sin dos puntos: `{expresion for elemento in iterable}`. Eliminan duplicados automáticamente.',
      { code: 'palabras = ["sol", "mar", "cielo"]\nlargos = {p: len(p) for p in palabras}\nletras = {c for c in "banana"}\nprint(largos, len(letras))' },
    ] }, [
      mc('¿Qué muestra este programa?', ['{1: 1, 2: 4, 3: 9}', '{1: 2, 2: 4, 3: 6}', '[1, 4, 9]', 'Error'], 0, 'Cada clave n se asocia con n * n: {1: 1, 2: 4, 3: 9}.', { code: 'print({n: n * n for n in range(1, 4)})' }),
      mc('¿Qué muestra este programa?', ['3', '6', '1', 'Error'], 0, 'El conjunto elimina las letras repetidas: solo quedan b, a y n, es decir, 3 elementos.', { code: 'print(len({c for c in "banana"}))' }),
      fill('Completa el diccionario por comprensión que suma 1 a cada edad.', 'edades = {"Ana": 30, "Luis": 25}\nprint({nombre: edad + 1 for nombre, edad ___ edades.items()})', ['in', 'of', 'for', 'from'], [['in']], 'La sintaxis es `for clave, valor in diccionario.items()`.'),
      mc('¿Qué muestra este programa?', ['{1: 2, 3: 6}', '{1: 1, 2: 2, 3: 3}', '{2: 4, 6: 12}', 'Error'], 0, 'Solo los impares pasan el filtro y cada uno se asocia con su doble.', { code: 'print({n: n * 2 for n in range(4) if n % 2 == 1})' }),
      fill('Completa el diccionario que guarda la longitud de cada palabra.', 'palabras = ["sol", "mar"]\nprint({p: ___(p) for p in palabras})', ['len', 'str', 'sum', 'max'], [['len']], '`len(p)` mide la longitud de cada palabra: {sol: 3, mar: 3}.'),
      code('Crea `largos` como diccionario por comprensión que asocie cada palabra de `["sol", "planeta", "mar"]` con su longitud, y muestra `largos`. Debe salir `{\'sol\': 3, \'planeta\': 7, \'mar\': 3}`.', 'palabras = ["sol", "planeta", "mar"]\n', { expect: "{'sol': 3, 'planeta': 7, 'mar': 3}", checks: [['largos == {"sol": 3, "planeta": 7, "mar": 3}', 'largos debe asociar cada palabra con su longitud.']] }, 'palabras = ["sol", "planeta", "mar"]\nlargos = {p: len(p) for p in palabras}\nprint(largos)', 'Usa {p: len(p) for p in palabras} y muestra largos.', 'Un diccionario por comprensión usa llaves y dos puntos entre clave y valor.'),
    ]),
    lesson('u12l3', 'Generadores y yield', { blocks: [
      'Un generador produce valores uno a uno cuando se los pides, en lugar de guardarlos todos en memoria. Se crea con una función que usa `yield` o con una expresión entre paréntesis: `(n * 2 for n in range(3))`.',
      'Cada vez que llamas a `next()` sobre un generador, la función se ejecuta hasta el siguiente `yield`, devuelve el valor y se pausa. Al agotarse lanza `StopIteration`.',
      { code: 'def contar_hasta(n):\n    for i in range(n):\n        yield i\n\ngen = contar_hasta(3)\nprint(next(gen))\nprint(next(gen))\nprint(list(gen))' },
      { tip: '`yield` devuelve un valor y pausa la función; `return` termina la función para siempre.' },
    ] }, [
      mc('¿Qué hace exactamente `yield`?', ['Devuelve un valor y pausa la función hasta que se pide el siguiente', 'Termina la función', 'Imprime el valor en pantalla', 'Convierte el valor en lista'], 0, 'Con `yield` la función se pausa y conserva su estado; se reanuda al pedir el siguiente valor.'),
      mc('¿Qué muestra este programa?', ['0 y después 2', '2 y después 4', '0 y después 1', 'Error'], 0, 'La expresión generadora produce 0, 2 y 4. Cada `next` devuelve el siguiente valor.', { code: 'gen = (n * 2 for n in range(3))\nprint(next(gen))\nprint(next(gen))' }),
      mc('¿Qué muestra este programa?', ['[1, 2]', '1', '2', 'Error'], 0, '`list()` consume el generador y reúne todos los valores que produce: [1, 2].', { code: 'def contar():\n    yield 1\n    yield 2\nprint(list(contar()))' }),
      fill('Completa el generador de números pares.', 'def pares(n):\n    for i in range(n):\n        if i % 2 == 0:\n            ___ i\n\nprint(list(pares(6)))', ['yield', 'return', 'print', 'append'], [['yield']], '`yield i` entrega cada número par y pausa el generador.', { }),
      mc('¿Qué muestra este programa?', ['6', '3', '10', 'Error'], 0, 'La expresión generadora produce 0, 1, 2 y 3; sum() los suma: 6.', { code: 'print(sum(x for x in range(4)))' }),
      code('Define un generador `impares(n)` con `yield` que produzca los números impares del 0 al n-1. Muestra `list(impares(7))` (`[1, 3, 5]`).', 'def impares(n):\n    \n', { expect: '[1, 3, 5]', checks: [['callable(impares)', 'Debes definir la función impares.']] }, 'def impares(n):\n    for i in range(n):\n        if i % 2 == 1:\n            yield i\n\nprint(list(impares(7)))', 'Recorre range(n), comprueba si i % 2 == 1 y haz yield i.', 'Un generador con yield se puede convertir en lista con list().'),
    ]),
    lesson('u12l4', 'Repaso y retos', { blocks: [
      'Repaso: listas, diccionarios y conjuntos por comprensión, expresiones generadoras y funciones generadoras con `yield`.',
      'Las comprensiones y generadores transforman datos de forma expresiva. Úsalos cuando la intención quede clara.',
      { code: 'palabras = ["hola", "  ", "mundo", ""]\nlimpias = [p.strip() for p in palabras if p.strip()]\nprint(limpias)' },
    ] }, [
      mc('¿Qué muestra este programa?', ['[1, 2, 3]', '[0, 1, 2]', '[2, 3, 4]', 'Error'], 0, 'Recorre 0, 1 y 2 y suma 1 a cada uno.', { code: 'print([x + 1 for x in range(3)])' }),
      fill('Completa el rango para obtener `{1: 10, 2: 20, 3: 30}`.', 'print({n: n * 10 for n in range(1, ___)} )', ['3', '4', '5', '2'], [['4']], 'range(1, 4) genera 1, 2 y 3.'),
      mc('¿Qué devuelve una expresión generadora como `(x * 2 for x in [1, 2])`?', ['Un generador perezoso que produce valores bajo demanda', 'Una lista con todos los valores', 'Un número', 'Un diccionario'], 0, 'Los paréntesis crean un generador perezoso; para obtener una lista se usa list(...).'),
      order('Ordena el generador que produce números pares y lo muestra como lista.', ['def evens(n):', '    for i in range(n):', '        if i % 2 == 0:', '            yield i', 'print(list(evens(5)))'], 'El generador produce 0, 2 y 4; list() los reúne en [0, 2, 4].'),
      code('Con `palabras = ["hola", "  ", "mundo", ""]`, crea `limpias` con una lista por comprensión que aplique `strip()` y excluya las vacías. Muestra `limpias` (`[\'hola\', \'mundo\']`).', 'palabras = ["hola", "  ", "mundo", ""]\n', { expect: "['hola', 'mundo']", checks: [['limpias == ["hola", "mundo"]', 'limpias debe contener solo las palabras no vacías, sin espacios.'], ['isinstance(limpias, list)', 'limpias debe ser una lista.']] }, 'palabras = ["hola", "  ", "mundo", ""]\nlimpias = [p.strip() for p in palabras if p.strip()]\nprint(limpias)', 'Usa [p.strip() for p in palabras if p.strip()].', 'La condición del if se evalúa para cada elemento antes de incluir su transformación.'),
      code('Define `fibonacci(n)` como generador que produzca los n primeros números de Fibonacci (0, 1, 1, 2, 3, 5...). Muestra `list(fibonacci(6))` (`[0, 1, 1, 2, 3, 5]`).', 'def fibonacci(n):\n    \n', { expect: '[0, 1, 1, 2, 3, 5]' }, 'def fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nprint(list(fibonacci(6)))', 'Empieza con a, b = 0, 1; en cada vuelta haz yield a y actualiza a, b = b, a + b.', 'El generador recuerda el estado entre un yield y el siguiente.'),
    ]),
  ]),

  unit('u13', 'Archivos, JSON y CSV', 'Guarda y carga información que dura más que el programa', '#38bdf8', '📁', [
    lesson('u13l1', 'Leer y escribir archivos', { blocks: [
      'La función `open(ruta, modo, encoding="utf-8")` abre un archivo. Modos: `"r"` leer (por defecto), `"w"` escribir (vacía el archivo si existía), `"a"` añadir al final y `"x"` crear solo si no existe.',
      'Usa siempre `with open(...) as f:`: al salir del bloque, Python cierra el archivo automáticamente aunque ocurra un error. `f.read()` lee todo el contenido, `f.readline()` una línea y `f.readlines()` una lista de líneas.',
      { code: 'with open("notas.txt", "w", encoding="utf-8") as f:\n    f.write("Hola\\nMundo\\n")\n\nwith open("notas.txt", encoding="utf-8") as f:\n    print(f.read())' },
      { warn: 'El modo `"w"` borra el contenido anterior del archivo. Usa `"a"` si quieres añadir sin perder lo que ya había.' },
    ] }, [
      mc('¿Qué modo de `open` crea el archivo o vacía su contenido si ya existía?', ['"w"', '"r"', '"a"', '"x"'], 0, 'El modo "w" abre para escribir y sobrescribe el contenido anterior.'),
      mc('¿Qué ventaja tiene usar `with open(...) as f:`?', ['Cierra el archivo automáticamente al terminar el bloque', 'Hace el archivo más pequeño', 'Ejecuta el código dos veces', 'Evita escribir con encoding'], 0, 'El bloque with garantiza que el archivo se cierre aunque haya errores.'),
      fill('Completa para escribir texto en el archivo.', 'with open("notas.txt", "w", encoding="utf-8") as f:\n    f.___("Hola")', ['write', 'read', 'append', 'close'], [['write']], '`write()` escribe el texto indicado en el archivo abierto.'),
      mc('¿Qué devuelve `f.read()`?', ['Un texto con todo el contenido del archivo', 'Una lista de líneas', 'Un número', 'Nada'], 0, '`read()` devuelve una cadena (str) con todo el contenido. Para una lista de líneas usa `readlines()`.'),
      order('Ordena el programa que escribe «Pitón» en un archivo y después lo muestra.', ['with open("datos.txt", "w", encoding="utf-8") as f:', '    f.write("Pitón")', 'with open("datos.txt", encoding="utf-8") as f:', '    print(f.read())'], 'Primero se escribe en modo "w" y después se lee en modo "r" para mostrarlo.'),
      code('Escribe `"Hola, archivo"` en `prueba.txt` y después léelo y muéstralo con print. Debe salir `Hola, archivo`.', 'with open("prueba.txt", "w", encoding="utf-8") as f:\n    \n', { expect: 'Hola, archivo', checks: [['open("prueba.txt", encoding="utf-8").read() == "Hola, archivo"', 'El archivo prueba.txt debe contener exactamente Hola, archivo.']] }, 'with open("prueba.txt", "w", encoding="utf-8") as f:\n    f.write("Hola, archivo")\n\nwith open("prueba.txt", encoding="utf-8") as f:\n    print(f.read())', 'Escribe con f.write en el primer bloque y lee con f.read en el segundo.', 'Cada bloque with abre y cierra el archivo automáticamente.'),
    ]),
    lesson('u13l2', 'JSON: guardar y cargar datos', { blocks: [
      'JSON es un formato de texto para guardar datos estructurados (listas, diccionarios, textos, números, booleanos y null). Es el idioma común de las APIs y de muchos archivos de configuración.',
      '`json.dumps(objeto)` convierte un objeto de Python en texto; `json.loads(texto)` hace lo contrario. `json.dump(objeto, archivo)` y `json.load(archivo)` trabajan directamente con archivos.',
      { code: 'import json\ndatos = {"nombre": "Ana", "activo": True, "frutas": ["pan", "leche"]}\ntexto = json.dumps(datos, ensure_ascii=False, indent=2)\nprint(texto)\nprint(json.loads(texto)["nombre"])' },
      { tip: 'En JSON los booleanos se escriben `true` y `false`, y los textos siempre con comillas dobles.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['{"nombre": "Ana"}', "{'nombre': 'Ana'}", 'nombre: Ana', 'Error'], 0, '`json.dumps` genera texto JSON, que siempre usa comillas dobles.', { code: 'import json\nprint(json.dumps({"nombre": "Ana"}))' }),
      mc('¿Qué muestra este programa?', ['30', '"30"', 'Error', 'None'], 0, '`json.loads` convierte el texto JSON en un diccionario de Python y `["edad"]` devuelve 30.', { code: 'import json\ndatos = json.loads(\'{"edad": 30}\')\nprint(datos["edad"])' }),
      fill('Completa para convertir texto JSON en un diccionario.', 'import json\ntexto = json.___(\'{"a": 1}\')\nprint(texto["a"])', ['loads', 'dumps', 'load', 'dump'], [['loads']], '`json.loads` (load string) lee un texto JSON y devuelve objetos de Python.'),
      mc('¿Cómo se escribe `True` de Python en JSON?', ['true', 'True', 'TRUE', '1'], 0, 'JSON usa `true` y `false` en minúsculas.'),
      fill('Completa para convertir el diccionario en texto JSON.', 'import json\ndatos = {"frutas": ["manzana"]}\nprint(json.___(datos, ensure_ascii=False))', ['dumps', 'loads', 'load', 'dump'], [['dumps']], '`json.dumps` (dump string) convierte un objeto de Python en texto JSON.'),
      code('Convierte el texto `\'{"nombre": "Luz", "edad": 22}\'` a diccionario con `json.loads` y muestra `Luz tiene 22` usando una f-string y las claves.', 'import json\ntexto = \'{"nombre": "Luz", "edad": 22}\'\n', { expect: 'Luz tiene 22', checks: [['isinstance(datos, dict)', 'Guarda el resultado de json.loads en la variable datos.']] }, 'import json\ntexto = \'{"nombre": "Luz", "edad": 22}\'\ndatos = json.loads(texto)\nprint(f"{datos[\'nombre\']} tiene {datos[\'edad\']}")', 'Crea datos = json.loads(texto) y usa f"{datos[\'nombre\']} tiene {datos[\'edad\']}".', 'Tras json.loads puedes acceder a las claves como en cualquier diccionario.'),
    ]),
    lesson('u13l3', 'CSV y pathlib', { blocks: [
      'Un archivo CSV guarda una tabla en texto: cada línea es una fila y las columnas se separan por comas (u otro delimitador). El módulo `csv` sabe leer y escribir estas tablas respetando comillas y comas dentro de los campos.',
      '`csv.reader` devuelve cada fila como una lista de textos; `csv.DictReader` devuelve cada fila como un diccionario usando la primera fila como cabecera. `pathlib.Path` representa rutas de archivos de forma cómoda: `Path("datos") / "notas.txt"`.',
      { code: 'import csv, io\ntexto = "nombre,edad\\nAna,30\\nLuis,25"\nfilas = list(csv.reader(io.StringIO(texto)))\nprint(filas[0])\nprint(filas[1][0])' },
      { tip: '`io.StringIO(texto)` convierte un texto en algo que se comporta como un archivo, ideal para practicar sin tocar el disco.' },
    ] }, [
      mc('¿Qué devuelve `csv.reader` por cada fila?', ['Una lista de textos', 'Un diccionario', 'Un número', 'Un texto con toda la fila'], 0, '`csv.reader` devuelve cada fila como una lista de cadenas.'),
      mc('¿Qué devuelve `Path("datos/notas.txt").suffix`?', ["'.txt'", "'notas'", "'datos'", "'/notas.txt'"], 0, '`suffix` devuelve la extensión del archivo, incluido el punto: ".txt".'),
      fill('Completa para mostrar el nombre del archivo.', 'from pathlib import Path\np = Path("datos") / "notas.txt"\nprint(p.___)', ['name', 'suffix', 'stem', 'parent'], [['name']], '`name` devuelve el nombre del archivo con su extensión: notas.txt.'),
      mc('¿Qué representa `Path("datos") / "notas.txt"`?', ['La ruta datos/notas.txt', 'Una división matemática', 'El contenido del archivo', 'Una carpeta llamada notas.txt'], 0, 'El operador / une partes de una ruta de forma segura en cualquier sistema operativo.'),
      fill('Completa para contar las filas del CSV.', 'import csv, io\ntexto = "nombre,edad\\nAna,30\\nLuis,25"\nfilas = list(csv.___(io.StringIO(texto)))\nprint(len(filas))', ['reader', 'writer', 'DictReader', 'load'], [['reader']], '`csv.reader` lee las filas como listas; hay 3 filas contando la cabecera.'),
      code('Usa `csv.reader` sobre `io.StringIO("a,b\\n1,2")` y muestra la segunda fila (`[\'1\', \'2\']`).', 'import csv, io\ntexto = "a,b\\n1,2"\n', { expect: "['1', '2']" }, 'import csv, io\ntexto = "a,b\\n1,2"\nfilas = list(csv.reader(io.StringIO(texto)))\nprint(filas[1])', 'Convierte el resultado de csv.reader en lista y muestra el índice 1.', 'csv.reader devuelve textos, por eso los números también son cadenas.'),
    ]),
    lesson('u13l4', 'Repaso y retos', { blocks: [
      'Repaso: abrir archivos con `with`, modos `r`/`w`/`a`, `read()`/`write()`, JSON con `dumps`/`loads`/`dump`/`load`, CSV con `csv.reader` y rutas con `pathlib`.',
      'Antes de guardar datos, elige el formato: JSON para estructuras, CSV para tablas, texto plano para líneas simples.',
      { code: 'import json\ndatos = {"usuario": "Ana", "tareas": ["estudiar", "correr"]}\nwith open("datos.json", "w", encoding="utf-8") as f:\n    json.dump(datos, f, ensure_ascii=False, indent=2)\nwith open("datos.json", encoding="utf-8") as f:\n    print(json.load(f)["tareas"])' },
    ] }, [
      mc('¿Qué hace `open("log.txt", "a")`?', ['Abre el archivo para añadir texto al final sin borrar lo anterior', 'Borra el archivo', 'Solo permite leer', 'Crea una carpeta'], 0, 'El modo "a" (append) añade contenido al final del archivo.'),
      mc('¿Qué devuelve `json.loads`?', ['Listas, diccionarios y valores de Python', 'Siempre un texto', 'Un archivo abierto', 'Siempre un número'], 0, '`json.loads` convierte texto JSON en objetos de Python: dict, list, str, int, bool, None.'),
      fill('Completa para acceder al segundo número de la lista.', 'import json\ndatos = json.loads(\'{"a": [1, 2]}\')\nprint(datos[___][1])', ['"a"', '"b"', '0', '1'], [['"a"']], 'La clave "a" guarda la lista [1, 2]; el índice 1 devuelve 2.'),
      order('Ordena el programa que añade una línea al final de un archivo.', ['with open("log.txt", "a", encoding="utf-8") as f:', '    f.write("nueva línea\\n")'], 'El modo "a" añade la línea al final sin borrar el contenido anterior.'),
      code('Crea `usuario = {"nombre": "Ana", "activo": True}` y usa `json.dumps` para mostrar su texto JSON (`{"nombre": "Ana", "activo": true}`).', 'import json\nusuario = {"nombre": "Ana", "activo": True}\n', { expect: '{"nombre": "Ana", "activo": true}' }, 'import json\nusuario = {"nombre": "Ana", "activo": True}\nprint(json.dumps(usuario))', 'Escribe print(json.dumps(usuario)).', '`json.dumps` escribe true en minúsculas para los booleanos.'),
      code('Escribe `"uno\\ndos\\n"` en `lineas.txt`, léelo con `readlines()` y muestra cuántas líneas tiene (`2`).', 'with open("lineas.txt", "w", encoding="utf-8") as f:\n    \n', { expect: '2' }, 'with open("lineas.txt", "w", encoding="utf-8") as f:\n    f.write("uno\\ndos\\n")\n\nwith open("lineas.txt", encoding="utf-8") as f:\n    print(len(f.readlines()))', 'Escribe el texto con dos saltos de línea y cuenta el resultado de readlines().', 'Cada salto de línea separa una línea en readlines().'),
    ]),
  ]),

  unit('u14', 'Programación orientada a objetos I', 'Clases, objetos, atributos y métodos', '#f472b6', '🏗️', [
    lesson('u14l1', 'Clases y objetos', { blocks: [
      'Una clase es una plantilla que define qué datos (atributos) y qué acciones (métodos) tendrán sus objetos. Un objeto es una instancia concreta creada a partir de la clase.',
      '`__init__` se ejecuta al crear el objeto y sirve para inicializar sus atributos. `self` es el propio objeto: dentro de un método se usa `self.atributo` para acceder a sus datos.',
      { code: 'class Perro:\n    def __init__(self, nombre, edad):\n        self.nombre = nombre\n        self.edad = edad\n\n    def ladrar(self):\n        return f"{self.nombre} dice guau"\n\nperro = Perro("Toby", 3)\nprint(perro.nombre, perro.edad)\nprint(perro.ladrar())' },
      { tip: 'Los nombres de clase empiezan con mayúscula por convención: `Perro`, `Cuenta`, `Libro`.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['Perro', 'object', 'p', 'Error'], 0, '`type(p).__name__` devuelve el nombre de la clase del objeto.', { code: 'class Perro:\n    pass\np = Perro()\nprint(type(p).__name__)' }),
      mc('¿Qué es `self` dentro de un método?', ['Una referencia al objeto actual', 'Una variable global', 'El nombre de la clase', 'Un número'], 0, '`self` permite acceder y modificar los atributos del objeto que ejecuta el método.'),
      fill('Completa el constructor de la clase.', 'class Gato:\n    def ___(self, nombre):\n        self.nombre = nombre\ng = Gato("Michi")\nprint(g.nombre)', ['__init__', 'init', '__new__', 'class'], [['__init__']], '`__init__` se ejecuta automáticamente al crear el objeto y guarda el nombre.'),
      mc('¿Qué muestra este programa?', ['7', '34', '12', 'Error'], 0, 'El objeto guarda x = 3 e y = 4; p.x + p.y es 7.', { code: 'class Punto:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\np = Punto(3, 4)\nprint(p.x + p.y)' }),
      order('Ordena el programa que define una clase con un método y lo usa.', ['class Saludo:', '    def saludar(self):', '        return "Hola"', 's = Saludo()', 'print(s.saludar())'], 'Primero la clase y su método; después se crea el objeto y se llama al método.'),
      code('Define la clase `Libro` con `__init__(self, titulo, paginas)` que guarde ambos atributos. Crea `libro = Libro("Pitón", 300)` y muestra `libro.titulo` (`Pitón`).', 'class Libro:\n    \n', { expect: 'Pitón', checks: [['isinstance(libro, Libro)', 'Debes crear libro como una instancia de Libro.'], ['libro.paginas == 300', 'libro.paginas debe valer 300.']] }, 'class Libro:\n    def __init__(self, titulo, paginas):\n        self.titulo = titulo\n        self.paginas = paginas\n\nlibro = Libro("Pitón", 300)\nprint(libro.titulo)', 'Define __init__ con self.titulo = titulo y self.paginas = paginas; crea el objeto y muestra su título.', 'Cada objeto guarda sus propios atributos: dos libros pueden tener títulos distintos.'),
    ]),
    lesson('u14l2', 'Métodos y estado', { blocks: [
      'Los métodos pueden leer y modificar los atributos del objeto. Así un objeto guarda un estado que cambia con las llamadas: por ejemplo, el saldo de una cuenta.',
      'Un método puede llamar a otros métodos y devolver resultados. Si un método no modifica nada, simplemente calcula y devuelve un valor.',
      { code: 'class Cuenta:\n    def __init__(self):\n        self.saldo = 0\n\n    def depositar(self, cantidad):\n        self.saldo += cantidad\n\n    def retirar(self, cantidad):\n        if cantidad <= self.saldo:\n            self.saldo -= cantidad\n\ncuenta = Cuenta()\ncuenta.depositar(100)\ncuenta.retirar(30)\nprint(cuenta.saldo)' },
      { tip: 'El estado del objeto vive en `self`. Si una variable se crea sin `self.` dentro de un método, solo existe mientras se ejecuta ese método.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['70', '50', '20', 'Error'], 0, 'Se depositan 50 y después 20: el saldo acumulado es 70.', { code: 'class Cuenta:\n    def __init__(self):\n        self.saldo = 0\n    def depositar(self, m):\n        self.saldo += m\nc = Cuenta()\nc.depositar(50)\nc.depositar(20)\nprint(c.saldo)' }),
      fill('Completa el método que resta dinero al saldo.', 'class Cuenta:\n    def __init__(self):\n        self.saldo = 100\n    def retirar(self, m):\n        self.saldo ___ m\nc = Cuenta()\nc.retirar(30)\nprint(c.saldo)', ['-=', '+=', '=', '-'], [['-=']], '`-=` resta el valor de m al saldo actual.'),
      mc('¿Qué muestra este programa?', ['30', '20', '25', 'Error'], 0, 'El termómetro empieza en 20 y sube 5 dos veces: 30.', { code: 'class Termometro:\n    def __init__(self):\n        self.grados = 20\n    def subir(self):\n        self.grados += 5\nt = Termometro()\nt.subir()\nt.subir()\nprint(t.grados)' }),
      mc('¿Para qué sirve `self` en `def saludar(self):`?', ['Para acceder a los atributos y otros métodos del objeto', 'Para imprimir automáticamente', 'Para crear una lista', 'Para cerrar el programa'], 0, 'Sin `self` el método no puede saber en qué objeto está ni leer sus atributos.'),
      order('Ordena la clase Contador con su método incrementar.', ['class Contador:', '    def __init__(self):', '        self.total = 0', '    def incrementar(self):', '        self.total += 1', 'c = Contador()', 'c.incrementar()', 'print(c.total)'], 'El atributo total empieza en 0 y el método lo incrementa en 1.'),
      code('Define `Rectangulo` con `__init__(self, ancho, alto)` y un método `area(self)` que devuelva `self.ancho * self.alto`. Crea `r = Rectangulo(4, 5)` y muestra `r.area()` (20).', 'class Rectangulo:\n    \n', { expect: '20', checks: [['isinstance(r, Rectangulo)', 'Debes crear r como una instancia de Rectangulo.'], ['r.area() == 20', 'r.area() debe devolver 20.']] }, 'class Rectangulo:\n    def __init__(self, ancho, alto):\n        self.ancho = ancho\n        self.alto = alto\n\n    def area(self):\n        return self.ancho * self.alto\n\nr = Rectangulo(4, 5)\nprint(r.area())', 'Guarda ancho y alto en self y devuelve su producto en el método area.', 'Un método puede usar los atributos del objeto con self.atributo.'),
    ]),
    lesson('u14l3', 'Listas de objetos y composición', { blocks: [
      'Un objeto puede contener una lista de otros objetos o de valores. Eso permite modelar cosas reales: un carrito con productos, un equipo con jugadores o una tarea con su estado.',
      'Puedes recorrer la lista con un for y llamar a los métodos o leer los atributos de cada elemento.',
      { code: 'class Tarea:\n    def __init__(self, texto):\n        self.texto = texto\n        self.hecha = False\n\n    def completar(self):\n        self.hecha = True\n\ntareas = [Tarea("leer"), Tarea("correr")]\ntareas[0].completar()\nfor t in tareas:\n    print(t.texto, t.hecha)' },
      { tip: 'La composición consiste en que un objeto use otros objetos como piezas. Es una forma muy común de organizar programas.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['2', 'Tarea', 'leer', 'Error'], 0, 'La lista tiene dos objetos Tarea; len() devuelve 2.', { code: 'class Tarea:\n    def __init__(self, t):\n        self.t = t\nlista = [Tarea("leer"), Tarea("correr")]\nprint(len(lista))' }),
      mc('¿Qué muestra este programa?', ['leer', 'correr', 'Tarea', 'Error'], 0, 'lista[0] es el primer objeto y su atributo .t es "leer".', { code: 'class Tarea:\n    def __init__(self, t):\n        self.t = t\nlista = [Tarea("leer"), Tarea("correr")]\nprint(lista[0].t)' }),
      fill('Completa el método que añade un elemento a la lista interna.', 'class Bolsa:\n    def __init__(self):\n        self.items = []\n    def agregar(self, item):\n        self.items.___(item)', ['append', 'add', 'push', 'insert'], [['append']], 'La lista interna se modifica con `append`, igual que cualquier lista.'),
      mc('¿Qué muestra este programa?', ['2', '1', 'Ana', 'Error'], 0, 'Se añaden dos jugadores a la lista interna y len() devuelve 2.', { code: 'class Equipo:\n    def __init__(self):\n        self.jugadores = []\ne = Equipo()\ne.jugadores.append("Ana")\ne.jugadores.append("Luis")\nprint(len(e.jugadores))' }),
      order('Ordena el programa que crea dos alumnos y muestra sus nombres.', ['class Alumno:', '    def __init__(self, nombre):', '        self.nombre = nombre', 'alumnos = [Alumno("Ana"), Alumno("Luis")]', 'for a in alumnos:', '    print(a.nombre)'], 'Se crea la lista de objetos y se recorre llamando a cada uno por su atributo nombre.'),
      code('Define `Carrito` con una lista `productos` (vacía al inicio) y método `agregar(producto)`. Crea `c = Carrito()`, agrega `"pan"` y `"leche"` y muestra `len(c.productos)` (2).', 'class Carrito:\n    \n', { expect: '2', checks: [['isinstance(c, Carrito)', 'Debes crear c como una instancia de Carrito.'], ['c.productos == ["pan", "leche"]', 'El carrito debe contener pan y leche.']] }, 'class Carrito:\n    def __init__(self):\n        self.productos = []\n\n    def agregar(self, producto):\n        self.productos.append(producto)\n\nc = Carrito()\nc.agregar("pan")\nc.agregar("leche")\nprint(len(c.productos))', 'En __init__ crea self.productos = []; en agregar usa self.productos.append(producto).', 'Un objeto puede guardar una lista y modificarla con sus métodos.'),
    ]),
    lesson('u14l4', 'Repaso y retos', { blocks: [
      'Repaso: clases, objetos, `__init__`, atributos con `self`, métodos que leen o cambian el estado y listas de objetos.',
      'Diseña una clase cuando quieras agrupar datos y operaciones que van juntos. Empieza con pocos atributos y añade más solo si hacen falta.',
      { code: 'class Persona:\n    def __init__(self, nombre, edad):\n        self.nombre = nombre\n        self.edad = edad\n\n    def es_mayor(self):\n        return self.edad >= 18\n\np = Persona("Ana", 20)\nprint(p.nombre, p.es_mayor())' },
    ] }, [
      mc('¿Qué muestra este programa?', ['12', '6', '3', 'Error'], 0, 'Caja(6) crea un objeto con n = 6 y doble() devuelve 6 * 2 = 12.', { code: 'class Caja:\n    def __init__(self, n):\n        self.n = n\n    def doble(self):\n        return self.n * 2\nprint(Caja(6).doble())' }),
      fill('Completa el atributo que guarda la edad.', 'class Persona:\n    def __init__(self, nombre, edad):\n        self.nombre = nombre\n        self.___ = edad\np = Persona("Ana", 30)\nprint(p.edad)', ['edad', 'nombre', 'anos', 'valor'], [['edad']], 'Así se crea el atributo self.edad, que luego se lee como p.edad.'),
      mc('¿Qué muestra este programa?', ['2', '1', '[1, 2]', 'Error'], 0, 'El último elemento de la lista interna es 2, y el índice -1 accede a él.', { code: 'class Pila:\n    def __init__(self):\n        self.datos = []\n    def push(self, x):\n        self.datos.append(x)\np = Pila()\np.push(1)\np.push(2)\nprint(p.datos[-1])' }),
      order('Ordena la clase Persona con su método es_mayor y su uso.', ['class Persona:', '    def __init__(self, edad):', '        self.edad = edad', '    def es_mayor(self):', '        return self.edad >= 18', 'print(Persona(20).es_mayor())'], 'El objeto guarda 20; 20 >= 18 es True.'),
      code('Define `CuentaBancaria` con saldo inicial 0 y métodos `depositar(m)` y `retirar(m)`. `retirar` debe restar solo si hay saldo suficiente. Crea una cuenta, deposita 100, retira 30 y luego intenta retirar 200; muestra el saldo final (`70`).', 'class CuentaBancaria:\n    \n', { expect: '70', checks: [['isinstance(cuenta, CuentaBancaria)', 'Debes crear cuenta como una instancia de CuentaBancaria.'], ['cuenta.saldo == 70', 'El saldo final debe ser 70.']] }, 'class CuentaBancaria:\n    def __init__(self):\n        self.saldo = 0\n\n    def depositar(self, m):\n        self.saldo += m\n\n    def retirar(self, m):\n        if m <= self.saldo:\n            self.saldo -= m\n\ncuenta = CuentaBancaria()\ncuenta.depositar(100)\ncuenta.retirar(30)\ncuenta.retirar(200)\nprint(cuenta.saldo)', 'En retirar comprueba if m <= self.saldo antes de restar; después haz las tres operaciones y muestra el saldo.', 'Los métodos pueden proteger el estado del objeto con condiciones.'),
      code('Define `Estudiante` con `nombre` y una lista `notas` vacía. Añade un método `promedio()` que devuelva la media de las notas. Crea `e = Estudiante("Ana")`, agrega `8` y `10` a `e.notas` y muestra `e.promedio()` (`9.0`).', 'class Estudiante:\n    \n', { expect: '9.0', checks: [['isinstance(e, Estudiante)', 'Debes crear e como una instancia de Estudiante.'], ['e.notas == [8, 10]', 'e.notas debe contener 8 y 10.']] }, 'class Estudiante:\n    def __init__(self, nombre):\n        self.nombre = nombre\n        self.notas = []\n\n    def promedio(self):\n        return sum(self.notas) / len(self.notas)\n\ne = Estudiante("Ana")\ne.notas.append(8)\ne.notas.append(10)\nprint(e.promedio())', 'En promedio devuelve sum(self.notas) / len(self.notas); añade las notas con append.', 'La media se calcula sumando las notas y dividiendo entre cuántas hay.'),
    ]),
  ]),
];
