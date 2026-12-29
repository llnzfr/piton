// Units 4 to 6 of the Pitón Python course (Spanish).
import { mc, fill, order, code, lesson, unit } from './helpers.js';

export const part2 = [
  unit('u4', 'Decisiones', 'Tu programa elige caminos con if, else y elif', '#ec4899', '🔀', [
    lesson('u4l1', 'if', 'Ejecutar código solo si se cumple una condición', [
      mc('¿Qué muestra este programa?', ['Mayor', 'Nada', 'Menor', 'Error'], 0, 'La condición edad >= 18 es verdadera, así que se ejecuta el print indentado.', { code: 'edad = 20\nif edad >= 18:\n    print("Mayor")' }),
      mc('¿Qué muestra este programa?', ['Aprobado', 'Nada', 'Suspenso', 'Error'], 0, 'La condición nota >= 5 es verdadera (9 >= 5), así que muestra Aprobado.', { code: 'nota = 9\nif nota >= 5:\n    print("Aprobado")' }),
      fill('Completa la condición para que se muestre «Frío».', 'temp = 5\nif temp ___ 10:\n    print("Frío")', ['<', '>', '==', '<='], [['<']], '5 es menor que 10, y «menor que» se escribe con <'),
      mc('¿Qué ocurre si falta la indentación en un bloque if?', ['IndentationError: Python espera un bloque indentado', 'Funciona igual', 'Muestra un aviso y sigue', 'Solo falla en Windows'], 0, 'En Python la indentación es obligatoria: marca qué líneas pertenecen al if.', { code: 'if 5 > 2:\nprint("Hola")' }),
      order('Ordena para comprobar si hay saldo suficiente y mostrar «Compra realizada».', ['saldo = 100', 'precio = 30', 'if saldo >= precio:', '    print("Compra realizada")'], '100 >= 30 es verdadero, así que se ejecuta el print.'),
      code('Si `vida` es mayor que 0, muestra `Sigue jugando`.', 'vida = 3\n', { expect: 'Sigue jugando' }, 'vida = 3\nif vida > 0:\n    print("Sigue jugando")', 'Escribe if vida > 0: y debajo, indentado con 4 espacios, el print.', 'Las líneas dentro del if van indentadas con 4 espacios.'),
    ]),
    lesson('u4l2', 'else y elif', 'Dos o más caminos posibles', [
      mc('¿Qué muestra este programa?', ['Suspenso', 'Aprobado', 'Nada', 'Error'], 0, '3 >= 5 es falso, así que se ejecuta el bloque else.', { code: 'nota = 3\nif nota >= 5:\n    print("Aprobado")\nelse:\n    print("Suspenso")' }),
      mc('¿Qué muestra este programa?', ['Buenas tardes', 'Buenos días', 'Buenas noches', 'Nada'], 0, '14 no es menor que 12, pero sí menor que 20: se ejecuta el elif.', { code: 'hora = 14\nif hora < 12:\n    print("Buenos días")\nelif hora < 20:\n    print("Buenas tardes")\nelse:\n    print("Buenas noches")' }),
      fill('Completa el bloque que cubre todos los demás casos.', 'edad = 16\nif edad >= 18:\n    print("Adulto")\n___:\n    print("Menor")', ['else', 'elif', 'if', 'otherwise'], [['else']], 'else se ejecuta cuando ninguna condición anterior se cumplió.'),
      fill('Completa para comprobar una segunda condición.', 'color = "rojo"\nif color == "verde":\n    print("Pasa")\n___ color == "rojo":\n    print("Espera")\nelse:\n    print("Para")', ['elif', 'else', 'if', 'elseif'], [['elif']], 'elif significa «si no, si esto se cumple».'),
      order('Ordena para clasificar una temperatura en «fría», «agradable» o «calurosa».', ['temp = 25', 'if temp < 10:', '    print("fría")', 'elif temp < 30:', '    print("agradable")', 'else:', '    print("calurosa")'], '25 no es menor que 10, pero sí menor que 30: «agradable».'),
      code('Con `numero = 7`, muestra `par` si es divisible entre 2 y `impar` si no.', 'numero = 7\n', { expect: 'impar' }, 'numero = 7\nif numero % 2 == 0:\n    print("par")\nelse:\n    print("impar")', 'Usa if numero % 2 == 0: ... else: ...', 'if / else elige entre dos caminos.'),
    ]),
    lesson('u4l3', 'and, or y not', 'Combinar condiciones booleanas', [
      mc('¿Qué muestra este programa?', ['Entra', 'No entra', 'Nada', 'Error'], 0, 'Las dos condiciones son verdaderas, y and exige que lo sean.', { code: 'edad = 20\ntiene_entrada = True\nif edad >= 18 and tiene_entrada:\n    print("Entra")' }),
      mc('¿Qué muestra este programa?', ['False', 'True', 'Nada', 'Error'], 0, 'and solo es True si los dos lados son True; False and True es False.', { code: 'print(True and False)' }),
      mc('¿Qué muestra este programa?', ['True', 'False', 'Nada', 'Error'], 0, 'or es True si al menos uno de los lados es True.', { code: 'print(False or True)' }),
      fill('Completa para que se muestre «Disfruta el sol».', 'llueve = False\nif ___ llueve:\n    print("Lleva paraguas")\nelse:\n    print("Disfruta el sol")', ['not', 'and', 'or', '=='], [['not']], 'not invierte el valor: not False es True.'),
      fill('Completa para que la persona apruebe solo si cumple las dos condiciones.', 'nota = 8\nasistencia = 90\nif nota >= 5 ___ asistencia >= 80:\n    print("Aprueba")', ['and', 'or', 'not', '+'], [['and']], 'Con and, las dos condiciones tienen que cumplirse.'),
      code('Muestra `Número medio` si `n` está entre 10 y 20 (ambos incluidos) o si es exactamente 0. Con `n = 15` debe salir `Número medio`.', 'n = 15\n', { expect: 'Número medio' }, 'n = 15\nif (10 <= n <= 20) or n == 0:\n    print("Número medio")', 'Combina las condiciones con or y usa 10 <= n <= 20.', 'and, or y not combinan condiciones booleanas.'),
    ]),
    lesson('u4l4', 'Repaso y retos', 'Decisiones con varios caminos', [
      mc('¿Qué muestra este programa?', ['Falso', 'Verdadero', 'Nada', 'Error'], 0, 'En una condición, 0 se considera falso, así que se ejecuta el else.', { code: 'x = 0\nif x:\n    print("Verdadero")\nelse:\n    print("Falso")' }),
      fill('Completa la estructura que cubre el caso de los pequeños.', 'peso = 3\nif peso > 10:\n    print("Grande")\nelif peso > 5:\n    print("Mediano")\n___:\n    print("Pequeño")', ['else', 'elif', 'if', 'then'], [['else']], 'Si ninguna condición se cumple, entra el else.'),
      mc('¿Qué muestra este programa?', ['Negativo', 'Positivo', 'Es cero', 'Nada'], 0, '-3 no es 0 ni mayor que 0, así que cae en el else: Negativo.', { code: 'n = -3\nif n == 0:\n    print("Es cero")\nelif n > 0:\n    print("Positivo")\nelse:\n    print("Negativo")' }),
      order('Ordena para aprobar si la nota es 5 o más y avisar en caso contrario.', ['nota = 6', 'if nota >= 5:', '    print("Aprobado")', 'else:', '    print("Suspenso")'], '6 >= 5, así que se imprime Aprobado.'),
      code('Con `hambre = True` y `comida = False`, muestra `A comer` si hay hambre y hay comida; si no, muestra `A esperar`.', 'hambre = True\ncomida = False\n', { expect: 'A esperar' }, 'hambre = True\ncomida = False\nif hambre and comida:\n    print("A comer")\nelse:\n    print("A esperar")', 'Usa if hambre and comida: ... else: ...', 'and exige que las dos condiciones sean verdaderas.'),
      code('Clasifica `hora = 9`: `Buenos días` si hora < 12, `Buenas tardes` si hora < 20 y `Buenas noches` en otro caso.', 'hora = 9\n', { expect: 'Buenos días' }, 'hora = 9\nif hora < 12:\n    print("Buenos días")\nelif hora < 20:\n    print("Buenas tardes")\nelse:\n    print("Buenas noches")', 'Usa if / elif / else en ese orden.', 'elif permite comprobar varias condiciones en orden.'),
    ]),
  ]),

  unit('u5', 'Bucles', 'Repite instrucciones con while y for', '#14b8a6', '🔁', [
    lesson('u5l1', 'while', 'Repetir mientras se cumpla una condición', [
      mc('¿Qué muestra este programa?', ['1, 2 y 3 en líneas separadas', '1 2 3 en una línea', '1 y 3', 'Infinitas veces'], 0, 'contador empieza en 1 y sube hasta que deja de ser <= 3.', { code: 'contador = 1\nwhile contador <= 3:\n    print(contador)\n    contador = contador + 1' }),
      mc('¿Cuántas veces se ejecuta el cuerpo del bucle?', ['3 veces', '2 veces', '4 veces', 'Ninguna'], 0, 'n vale 3, 2 y 1: tres vueltas, y con 0 la condición falla.', { code: 'n = 3\nwhile n > 0:\n    n = n - 1' }),
      fill('Completa para que el bucle termine.', 'n = 3\nwhile n > 0:\n    print(n)\n    n = n ___ 1', ['-', '+', '*', '/'], [['-']], 'n tiene que bajar hasta 0 para que la condición falle.'),
      mc('¿Por qué este bucle es infinito?', ['La variable de la condición nunca cambia', 'Falta un print', 'Faltan paréntesis', 'n debe empezar en 0'], 0, 'Si n nunca cambia, la condición n > 0 siempre es verdadera.', { code: 'n = 3\nwhile n > 0:\n    print(n)' }),
      order('Ordena el bucle que cuenta del 1 al 3 con while.', ['contador = 1', 'while contador <= 3:', '    print(contador)', '    contador = contador + 1'], 'Inicializar, condición, cuerpo y actualizar el contador.'),
      code('Usa while para mostrar los números del 5 al 1, uno por línea.', 'n = 5\n', { expect: '5\n4\n3\n2\n1' }, 'n = 5\nwhile n > 0:\n    print(n)\n    n = n - 1', 'Dentro del while imprime n y luego resta 1.', 'El bucle while repite mientras la condición sea verdadera.'),
    ]),
    lesson('u5l2', 'for y range', 'Repetir un número de veces', [
      mc('¿Qué muestra este programa?', ['0, 1 y 2 en líneas separadas', '1, 2 y 3 en líneas separadas', '0, 1, 2 y 3', 'Error'], 0, 'range(3) genera 0, 1 y 2 (empieza en 0 y no incluye el 3).', { code: 'for i in range(3):\n    print(i)' }),
      mc('¿Qué números genera range(1, 5)?', ['1, 2, 3 y 4', '1, 2, 3, 4 y 5', '0, 1, 2, 3 y 4', 'Solo el 5'], 0, 'range(inicio, fin) incluye el inicio y no incluye el fin.', { code: 'for i in range(1, 5):\n    print(i)' }),
      fill('Completa para mostrar 2, 4 y 6.', 'for i in range(2, 8, ___):\n    print(i)', ['2', '3', '1', '8'], [['2']], 'El tercer valor de range es el paso: de 2 en 2.'),
      fill('Completa para recorrer las letras de la palabra.', 'for letra in ___:\n    print(letra)', ['"hola"', 'hola', 'len', 'range(4)'], [['"hola"']], 'Un for puede recorrer directamente un texto entre comillas.'),
      mc('¿Qué muestra este programa?', ['* tres veces, cada una en una línea', '* en una sola línea', 'Nada', 'Error'], 0, 'range(3) da tres vueltas y en cada una se imprime un asterisco.', { code: 'for i in range(3):\n    print("*")' }),
      code('Muestra la tabla del 5 del 1 al 5: 5, 10, 15, 20 y 25, cada número en una línea.', 'for i in range(1, 6):\n    ', { expect: '5\n10\n15\n20\n25' }, 'for i in range(1, 6):\n    print(5 * i)', 'Dentro del bucle, print(5 * i).', 'La variable del for toma cada valor del range.'),
    ]),
    lesson('u5l3', 'Acumuladores, break y continue', 'Sumar en un bucle y cortarlo antes de tiempo', [
      mc('¿Qué muestra este programa?', ['10', '6', '5', 'Error'], 0, 'suma empieza en 0 y se le suman 1, 2, 3 y 4: total 10.', { code: 'suma = 0\nfor i in range(1, 5):\n    suma = suma + i\nprint(suma)' }),
      mc('¿Qué muestra este programa?', ['0, 1 y 2', '0, 1, 2, 3 y 4', '1, 2 y 3', 'Error'], 0, 'break corta el bucle cuando i es 3, antes de imprimirlo.', { code: 'for i in range(5):\n    if i == 3:\n        break\n    print(i)' }),
      fill('Completa para saltar los números pares con continue.', 'for i in range(5):\n    if i % 2 == 0:\n        ___\n    print(i)', ['continue', 'break', 'pass', 'return'], [['continue']], 'continue salta al siguiente valor del bucle sin ejecutar lo que queda del cuerpo.'),
      fill('Completa el acumulador para contar los números del 1 al 10.', 'total = 0\nfor i in range(1, 11):\n    total = total ___ i\nprint(total)', ['+', '-', '*', '='], [['+']], 'Sumar cada i al total da 55.'),
      order('Ordena el bucle que suma los números del 1 al 4 y al final muestra el total.', ['total = 0', 'for i in range(1, 5):', '    total = total + i', 'print(total)'], 'El print va fuera del bucle, sin indentación.'),
      code('Suma los números del 1 al 10 con un for y un acumulador, y muestra el resultado (55).', 'total = 0\nfor i in range(1, 11):\n    ', { expect: '55' }, 'total = 0\nfor i in range(1, 11):\n    total = total + i\nprint(total)', 'Suma i a total dentro del bucle y muestra total al final, fuera del bucle.', 'Los acumuladores empiezan en 0 y se actualizan en cada vuelta.'),
    ]),
    lesson('u5l4', 'Repaso y retos', 'Bucles con condiciones y contadores', [
      mc('¿Qué muestra este programa?', ['3', '4', '1', 'Error'], 0, 'El for recorre 1, 2 y 3: tres vueltas.', { code: 'vueltas = 0\nfor i in range(1, 4):\n    vueltas = vueltas + 1\nprint(vueltas)' }),
      fill('Completa para mostrar solo los números impares del 0 al 9.', 'for i in range(10):\n    if i % 2 == 0:\n        ___\n    print(i)', ['continue', 'break', 'print(i)', 'pass'], [['continue']], 'Si es par, continue salta al siguiente sin imprimirlo.'),
      mc('¿Qué muestra este programa?', ['0, 5 y 10', '0, 1, 2 y 3', '5, 10 y 15', 'Error'], 0, 'range(0, 15, 5) avanza de 5 en 5: 0, 5, 10.', { code: 'for i in range(0, 15, 5):\n    print(i)' }),
      order('Ordena para contar del 5 al 1 con while.', ['n = 5', 'while n >= 1:', '    print(n)', '    n = n - 1'], 'Empieza en 5 y baja hasta 1.'),
      code('Muestra la tabla de multiplicar del 7 del 1 al 10, cada resultado en una línea.', 'for i in range(1, 11):\n    ', { expect: '7\n14\n21\n28\n35\n42\n49\n56\n63\n70' }, 'for i in range(1, 11):\n    print(7 * i)', 'Usa print(7 * i) dentro del for.', 'Un for con range(1, 11) da los números del 1 al 10.'),
      code('Cuenta cuántos números del 1 al 20 son múltiplos de 3 y muestra el total (6).', 'contador = 0\nfor i in range(1, 21):\n    ', { expect: '6' }, 'contador = 0\nfor i in range(1, 21):\n    if i % 3 == 0:\n        contador = contador + 1\nprint(contador)', 'Dentro del bucle, si i % 3 == 0 suma 1 al contador; imprime el contador al final.', 'Un contador se incrementa cuando se cumple una condición.'),
    ]),
  ]),

  unit('u6', 'Listas', 'Guarda muchos valores y modifícalos', '#f97316', '📋', [
    lesson('u6l1', 'Crear y acceder', 'Listas, índices y longitud', [
      mc('¿Qué muestra este programa?', ['manzana', 'pera', 'uva', '0'], 0, 'El primer elemento está en el índice 0: frutas[0] es "manzana".', { code: 'frutas = ["manzana", "pera", "uva"]\nprint(frutas[0])' }),
      mc('¿Qué muestra este programa?', ['30', '10', '-1', 'Error'], 0, 'El índice -1 apunta al último elemento de la lista.', { code: 'numeros = [10, 20, 30]\nprint(numeros[-1])' }),
      fill('Completa para mostrar verde.', 'colores = ["rojo", "verde", "azul"]\nprint(colores[___])', ['1', '2', '3', '0'], [['1']], 'Los índices empiezan en 0: rojo=0, verde=1, azul=2.'),
      fill('Completa para ver cuántos elementos tiene la lista.', 'animales = ["gato", "perro", "ave"]\nprint(___(animales))', ['len', 'max', 'sum', 'size'], [['len']], 'len() devuelve la longitud de la lista.'),
      order('Ordena para crear una lista con tres números y mostrar el segundo.', ['nums = [4, 8, 15]', 'print(nums[1])'], 'El segundo elemento está en el índice 1 y vale 8.'),
      code('Crea la lista `colores` con `"rojo"`, `"verde"` y `"azul"`, y muestra el último con un índice negativo.', 'colores = \n', [['isinstance(colores, list) and len(colores) == 3', 'colores debe ser una lista de 3 elementos.'], ['__stdout.strip() == "azul"', 'Muestra el último color usando un índice negativo.']], 'colores = ["rojo", "verde", "azul"]\nprint(colores[-1])', 'Usa colores[-1] para el último elemento.', 'Los índices negativos cuentan desde el final de la lista.'),
    ]),
    lesson('u6l2', 'Modificar listas', 'append, remove, pop y sort', [
      mc('¿Qué muestra este programa?', ['[1, 2, 3]', '[1, 2]', '[3, 1, 2]', 'Error'], 0, 'append(3) añade el valor al final de la lista.', { code: 'pila = [1, 2]\npila.append(3)\nprint(pila)' }),
      mc('¿Qué muestra este programa?', ['[1, 3]', '[1, 2]', '[2, 3]', '[1, 2, 3]'], 0, 'remove(2) quita el primer elemento igual a 2.', { code: 'pila = [1, 2, 3]\npila.remove(2)\nprint(pila)' }),
      fill('Completa para añadir «practicar» al final.', 'tareas = ["estudiar"]\ntareas.___("practicar")\nprint(tareas)', ['append', 'remove', 'add', 'push'], [['append']], 'append añade un elemento al final de la lista.'),
      fill('Completa para ordenar la lista de menor a mayor.', 'numeros = [3, 1, 2]\nnumeros.___()\nprint(numeros)', ['sort', 'append', 'pop', 'reverse'], [['sort']], 'sort() ordena la lista de menor a mayor.'),
      mc('¿Qué muestra este programa?', ['[10, 20]', '[10, 20, 30]', '[20, 30]', 'Error'], 0, 'pop() quita y devuelve el último elemento (30).', { code: 'nums = [10, 20, 30]\nultimo = nums.pop()\nprint(nums)' }),
      code('Empieza con `frutas = ["manzana", "pera"]`, añade `"uva"` con append y quita `"manzana"` con remove. Muestra la lista final.', 'frutas = ["manzana", "pera"]\n', { expect: "['pera', 'uva']", checks: [['frutas == ["pera", "uva"]', 'La lista debe quedar como ["pera", "uva"].']] }, 'frutas = ["manzana", "pera"]\nfrutas.append("uva")\nfrutas.remove("manzana")\nprint(frutas)', 'Usa frutas.append("uva") y frutas.remove("manzana").', 'append añade al final y remove quita por valor.'),
    ]),
    lesson('u6l3', 'Recorrer y slicing', 'for sobre listas, sum, max y cortes', [
      mc('¿Qué muestra este programa?', ['12', '6', '246', 'Error'], 0, 'El for suma 2 + 4 + 6 = 12.', { code: 'suma = 0\nfor n in [2, 4, 6]:\n    suma = suma + n\nprint(suma)' }),
      mc('¿Qué muestra este programa?', ["['b', 'c']", "['b', 'c', 'd']", "['a', 'b']", 'Error'], 0, 'El corte [1:3] incluye el índice 1 y excluye el 3.', { code: 'letras = ["a", "b", "c", "d"]\nprint(letras[1:3])' }),
      fill('Completa para mostrar 30.', 'numeros = [5, 10, 15]\nprint(___(numeros))', ['sum', 'len', 'max', 'total'], [['sum']], 'sum() suma todos los números de la lista.'),
      fill('Completa para mostrar [1, 2].', 'lista = [1, 2, 3, 4]\nprint(lista[___])', [':2', '2:', '1:2', '0:1'], [[':2']], 'El corte [:2] toma los índices 0 y 1: [1, 2].'),
      mc('¿Qué muestra este programa?', ['[3, 4]', '[2, 3]', '[1, 2, 3, 4]', 'Error'], 0, 'El corte [2:4] toma los índices 2 y 3: [3, 4].', { code: 'nums = [1, 2, 3, 4, 5]\nprint(nums[2:4])' }),
      code('Recorre `notas = [7, 8, 9]` con un for y muestra la suma de todas (24).', 'notas = [7, 8, 9]\n', { expect: '24' }, 'notas = [7, 8, 9]\ntotal = 0\nfor n in notas:\n    total = total + n\nprint(total)', 'Crea total = 0, suma cada n en el bucle y muestra total fuera.', 'for puede recorrer los elementos de una lista directamente.'),
    ]),
    lesson('u6l4', 'Repaso y retos', 'Operaciones con listas', [
      mc('¿Qué muestra este programa?', ['[1, 2, 3]', '[3, 2, 1]', '[2, 3]', 'Error'], 0, 'append añade el 3 al final.', { code: 'lista = [1, 2]\nlista.append(3)\nprint(lista)' }),
      fill('Completa para mostrar el último elemento.', 'nums = [8, 6, 4]\nprint(nums[___])', ['-1', '0', '1', 'last'], [['-1']], 'El índice -1 es el último elemento.'),
      mc('¿Cuántos elementos tiene la lista `[10, 20, 30, 40]`?', ['4', '3', '40', '5'], 0, 'len([10, 20, 30, 40]) es 4.'),
      order('Ordena para crear una lista vacía, añadir dos valores y mostrarla.', ['lista = []', 'lista.append(5)', 'lista.append(8)', 'print(lista)'], 'Una lista vacía se crea con [].'),
      code('Crea `numeros = [4, 1, 9, 2]`, ordénala con sort y muestra el primer y el último elemento en líneas separadas.', 'numeros = [4, 1, 9, 2]\n', { expect: '1\n9' }, 'numeros = [4, 1, 9, 2]\nnumeros.sort()\nprint(numeros[0])\nprint(numeros[-1])', 'Ordena con numeros.sort() y usa los índices 0 y -1.', 'sort() ordena la lista de menor a mayor en el mismo lugar.'),
      code('Recorre `precios = [4, 6, 10]` y muestra cada precio multiplicado por 2, uno por línea (8, 12 y 20).', 'precios = [4, 6, 10]\n', { expect: '8\n12\n20' }, 'precios = [4, 6, 10]\nfor precio in precios:\n    print(precio * 2)', 'Dentro del for, print(precio * 2).', 'Puedes recorrer una lista y operar con cada elemento.'),
    ]),
  ]),
];
