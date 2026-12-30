// Units 15 to 18 of the Pitón Python course (Spanish).
import { mc, fill, order, code, lesson, unit } from './helpers.js';

export const part5 = [
  unit('u15', 'POO II: herencia y métodos especiales', 'Reutiliza clases, protege datos y personaliza objetos', '#fb923c', '🧬', [
    lesson('u15l1', 'Herencia y super()', { blocks: [
      'La herencia permite crear una clase nueva a partir de otra. La clase hija (por ejemplo `Perro`) hereda los atributos y métodos de la clase madre (`Animal`) y puede añadir o cambiar comportamientos.',
      'Si la hija define un método con el mismo nombre, lo sobrescribe. `super()` permite llamar al método de la clase madre, muy útil en `__init__` para no repetir código.',
      { code: 'class Animal:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def hablar(self):\n        return "..."\n\nclass Perro(Animal):\n    def hablar(self):\n        return "Guau"\n\nprint(Perro("Toby").hablar())\nprint(isinstance(Perro("Toby"), Animal))' },
      { tip: 'Usa herencia cuando la relación sea «es un»: un Perro es un Animal. Si es «tiene un», usa composición.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['Guau', '...', 'Animal', 'Error'], 0, 'Perro sobrescribe el método sonido y devuelve "Guau".', { code: 'class Animal:\n    def sonido(self):\n        return "..."\nclass Perro(Animal):\n    def sonido(self):\n        return "Guau"\nprint(Perro().sonido())' }),
      mc('Si `class Perro(Animal): pass`, ¿qué hereda Perro?', ['Todos los métodos y atributos de Animal', 'Solo el nombre', 'Nada', 'Solo el método __init__'], 0, 'Con `pass` la clase hija no añade nada, pero hereda todo lo de Animal.'),
      fill('Completa la llamada a la clase madre en el constructor.', 'class Vehiculo:\n    def __init__(self, ruedas):\n        self.ruedas = ruedas\n\nclass Coche(Vehiculo):\n    def __init__(self, ruedas, marca):\n        super().___(ruedas)\n        self.marca = marca\n\nc = Coche(4, "Pitón")\nprint(c.ruedas, c.marca)', ['init', 'new', 'call', 'super'], [['init']], '`super().__init__(ruedas)` llama al constructor de Vehiculo y guarda las ruedas.'),
      mc('¿Qué muestra este programa?', ['BA', 'B', 'A', 'Error'], 0, 'B.hola() devuelve "B" + el resultado de super().hola(), que es "A": "BA".', { code: 'class A:\n    def hola(self):\n        return "A"\nclass B(A):\n    def hola(self):\n        return "B" + super().hola()\nprint(B().hola())' }),
      mc('Si `class Perro(Animal)` y `p = Perro()`, ¿qué devuelve `isinstance(p, Animal)`?', ['True', 'False', 'Error', 'None'], 0, 'Un Perro también es un Animal, así que isinstance devuelve True.'),
      code('Crea `class Animal` con un método `hablar(self)` que devuelva `"..."`. Crea `class Perro(Animal)` que sobrescriba `hablar` y devuelva `"Guau"`. Muestra `Perro().hablar()` (`Guau`).', 'class Animal:\n    \n', { expect: 'Guau' }, 'class Animal:\n    def hablar(self):\n        return "..."\n\nclass Perro(Animal):\n    def hablar(self):\n        return "Guau"\n\nprint(Perro().hablar())', 'Define hablar en Animal y vuelve a definirlo en Perro devolviendo "Guau".', 'La clase hija hereda de la madre y puede reemplazar sus métodos.'),
    ]),
    lesson('u15l2', 'Atributos privados y propiedades', { blocks: [
      'En Python no hay atributos totalmente privados, pero por convención un guion bajo delante (`self._saldo`) indica que es interno y no debería tocarse desde fuera.',
      'La propiedad (`@property`) permite leer un atributo con `objeto.edad` como si fuera un dato normal, pero ejecutando un método. Con `@edad.setter` puedes validar los valores antes de guardarlos.',
      { code: 'class Edad:\n    def __init__(self):\n        self._edad = 0\n\n    @property\n    def edad(self):\n        return self._edad\n\n    @edad.setter\n    def edad(self, valor):\n        if valor >= 0:\n            self._edad = valor\n\ne = Edad()\ne.edad = 25\ne.edad = -5\nprint(e.edad)' },
      { tip: 'Una propiedad te deja cambiar la validación más adelante sin romper el código que ya usa `objeto.atributo`.' },
    ] }, [
      mc('¿Qué indica un atributo que empieza por un guion bajo, como `_valor`?', ['Que es interno y no conviene usarlo desde fuera de la clase', 'Que es una constante', 'Que no se puede leer nunca', 'Que es privado de verdad'], 0, 'Es una convención: el guion bajo avisa de que es parte interna de la clase.'),
      fill('Completa para leer la propiedad como si fuera un atributo.', 'class Caja:\n    def __init__(self):\n        self._n = 0\n    @property\n    def n(self):\n        return self._n\nc = Caja()\nprint(c.___)', ['n', '_n', 'n()', 'get_n'], [['n']], 'Con @property, `c.n` ejecuta el método n y devuelve 0, sin paréntesis.'),
      mc('¿Qué muestra este programa?', ['25', '-5', '0', 'Error'], 0, 'El setter ignora -5 porque es negativo; el valor válido sigue siendo 25.', { code: 'class Edad:\n    def __init__(self):\n        self._edad = 0\n    @property\n    def edad(self):\n        return self._edad\n    @edad.setter\n    def edad(self, v):\n        if v >= 0:\n            self._edad = v\ne = Edad()\ne.edad = 25\ne.edad = -5\nprint(e.edad)' }),
      fill('Completa el decorador que permite asignar el valor con validación.', '@edad.___\ndef edad(self, v):', ['setter', 'getter', 'property', 'deleter'], [['setter']], '`@edad.setter` registra el método que se ejecuta al asignar `objeto.edad = valor`.'),
      mc('¿Cuál es la principal ventaja de usar properties?', ['Validar o calcular valores sin cambiar la forma de acceder al atributo', 'Hacer que el programa ocupe menos', 'Evitar escribir métodos', 'Que los atributos sean públicos'], 0, 'Quien usa la clase sigue escribiendo `obj.edad`, pero la clase controla qué ocurre al leer o asignar.'),
      code('Define `Temperatura` con atributo interno `_celsius = 0`, propiedad `celsius` con getter, y setter que solo acepte valores `>= -273`. Crea `t = Temperatura()`, asigna `t.celsius = 25`, intenta `t.celsius = -500` y muestra `t.celsius` (`25`).', 'class Temperatura:\n    \n', { expect: '25', checks: [['isinstance(t, Temperatura)', 'Debes crear t como una instancia de Temperatura.'], ['t.celsius == 25', 'La temperatura final debe ser 25.']] }, 'class Temperatura:\n    def __init__(self):\n        self._celsius = 0\n\n    @property\n    def celsius(self):\n        return self._celsius\n\n    @celsius.setter\n    def celsius(self, valor):\n        if valor >= -273:\n            self._celsius = valor\n\nt = Temperatura()\nt.celsius = 25\nt.celsius = -500\nprint(t.celsius)', 'Usa @property para el getter y @celsius.setter con if valor >= -273 para el setter.', 'El setter decide si el valor se guarda o se ignora.'),
    ]),
    lesson('u15l3', 'Métodos especiales y dataclasses', { blocks: [
      'Python llama a ciertos métodos especiales (rodeados de dobles guiones bajos) en operaciones cotidianas: `__str__` al usar `str()` o `print()`, `__len__` con `len()`, `__eq__` con `==` y `__add__` con `+`.',
      'Las `dataclass` generan automáticamente `__init__`, `__repr__` y `__eq__` a partir de los campos declarados con tipo. Ahorran mucho código en clases que sobre todo guardan datos.',
      { code: 'from dataclasses import dataclass\n\n@dataclass\nclass Persona:\n    nombre: str\n    edad: int\n\np = Persona("Ana", 30)\nprint(p)\nprint(p == Persona("Ana", 30))' },
      { tip: '`__str__` está pensado para mostrar el objeto a una persona; `__repr__` para depuración y desarrolladores.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['Punto(3)', 'Punto x=3', '{x: 3}', 'Error'], 0, '`print` usa `__str__`, que devuelve texto personalizado: Punto(3).', { code: 'class Punto:\n    def __init__(self, x):\n        self.x = x\n    def __str__(self):\n        return f"Punto({self.x})"\nprint(Punto(3))' }),
      mc('¿Qué método especial permite usar `len(objeto)`?', ['__len__', '__size__', '__count__', '__str__'], 0, 'Python llama a `__len__` cuando escribes `len(objeto)`.'),
      fill('Completa el método especial que devuelve la longitud.', 'class Caja:\n    def __init__(self, items):\n        self.items = items\n    def ___(self):\n        return len(self.items)\nprint(len(Caja([1, 2, 3])))', ['__len__', '__str__', 'len', 'size'], [['__len__']], 'Con `__len__`, len(Caja(...)) devuelve 3.'),
      mc('¿Qué muestra este programa?', ["Persona(nombre='Ana', edad=30)", 'Ana 30', "{'nombre': 'Ana', 'edad': 30}", 'Error'], 0, 'La dataclass genera un `__repr__` con el nombre de la clase y los campos.', { code: 'from dataclasses import dataclass\n@dataclass\nclass Persona:\n    nombre: str\n    edad: int\nprint(Persona("Ana", 30))' }),
      fill('Completa el tipo del campo para que sea texto.', 'from dataclasses import dataclass\n@dataclass\nclass Libro:\n    titulo: ___\n    paginas: int\nprint(Libro("Pitón", 300).titulo)', ['str', 'int', 'text', '"Pitón"'], [['str']], 'El campo titulo se declara con tipo `str` y se inicializa con el texto "Pitón".'),
      code('Define `class Dinero` con `__init__(self, cantidad)` y `__add__(self, otro)` que devuelva un nuevo `Dinero` con la suma. Muestra `(Dinero(5) + Dinero(7)).cantidad` (12).', 'class Dinero:\n    \n', { expect: '12', checks: [['Dinero(2).cantidad == 2', 'La clase Dinero debe guardar cantidad.'], ['(Dinero(1) + Dinero(2)).cantidad == 3', 'La suma de dos objetos Dinero debe devolver otro Dinero con la cantidad sumada.']] }, 'class Dinero:\n    def __init__(self, cantidad):\n        self.cantidad = cantidad\n\n    def __add__(self, otro):\n        return Dinero(self.cantidad + otro.cantidad)\n\nprint((Dinero(5) + Dinero(7)).cantidad)', 'En __add__ devuelve Dinero(self.cantidad + otro.cantidad).', 'Al definir __add__, el operador + funciona con tus objetos.'),
    ]),
    lesson('u15l4', 'Repaso y retos', { blocks: [
      'Repaso: herencia con `super()`, sobrescritura de métodos, propiedades con validación, métodos especiales y dataclasses.',
      'La buena POO busca que cada clase tenga una responsabilidad clara y que sea fácil de usar y de probar.',
      { code: 'from dataclasses import dataclass\n\n@dataclass\nclass Producto:\n    nombre: str\n    precio: float\n\n    def __str__(self):\n        return f"{self.nombre}: {self.precio}€"\n\nprint(Producto("Pan", 2))' },
    ] }, [
      mc('¿Qué muestra este programa?', ['2', '1', '11', 'Error'], 0, 'B.f() llama a super().f(), que devuelve 1, y le suma 1: 2.', { code: 'class A:\n    def f(self):\n        return 1\nclass B(A):\n    def f(self):\n        return super().f() + 1\nprint(B().f())' }),
      fill('Completa el método especial que describe el objeto como texto.', 'class Perro:\n    def __init__(self, nombre):\n        self.nombre = nombre\n    def ___(self):\n        return f"Perro: {self.nombre}"\nprint(Perro("Lassie"))', ['__str__', '__repr__', 'str', '__init__'], [['__str__']], '`print` usa `__str__` y muestra «Perro: Lassie».'),
      mc('¿Qué devuelve `Persona("Ana", 30) == Persona("Ana", 30)` con una dataclass?', ['True', 'False', 'Error', 'None'], 0, 'La dataclass genera `__eq__`, que compara todos los campos por igualdad.'),
      order('Ordena las clases Animal y Gato con herencia.', ['class Animal:', '    def sonido(self):', '        return "..."', 'class Gato(Animal):', '    def hablar(self):', '        return "Miau"', 'print(Gato().hablar())'], 'Gato hereda de Animal y define su propio método hablar, que devuelve "Miau".'),
      code('Crea `class Empleado` con `nombre` y `sueldo`, y un método `sueldo_anual()` que devuelva `self.sueldo * 12`. Crea `e = Empleado("Ana", 2000)` y muestra `e.sueldo_anual()` (24000).', 'class Empleado:\n    \n', { expect: '24000', checks: [['isinstance(e, Empleado)', 'Debes crear e como una instancia de Empleado.'], ['e.sueldo_anual() == 24000', 'sueldo_anual() debe devolver 24000.']] }, 'class Empleado:\n    def __init__(self, nombre, sueldo):\n        self.nombre = nombre\n        self.sueldo = sueldo\n\n    def sueldo_anual(self):\n        return self.sueldo * 12\n\ne = Empleado("Ana", 2000)\nprint(e.sueldo_anual())', 'Guarda los dos atributos y multiplica el sueldo por 12 en el método.', 'Los métodos pueden calcular valores a partir de los atributos del objeto.'),
      code('Crea `class Producto` con `nombre` y `precio`, y `__str__` que devuelva `f"{self.nombre}: {self.precio}€"`. Muestra `Producto("Pan", 2)` (debe salir `Pan: 2€`).', 'class Producto:\n    \n', { expect: 'Pan: 2€' }, 'class Producto:\n    def __init__(self, nombre, precio):\n        self.nombre = nombre\n        self.precio = precio\n\n    def __str__(self):\n        return f"{self.nombre}: {self.precio}€"\n\nprint(Producto("Pan", 2))', 'Define __init__ y __str__; después imprime el objeto directamente.', '`print(objeto)` llama automáticamente a __str__.'),
    ]),
  ]),

  unit('u16', 'Módulos, paquetes y entorno', 'Organiza tu código y gestiona dependencias como un profesional', '#94a3b8', '🧰', [
    lesson('u16l1', 'Importar módulos', { blocks: [
      'Un módulo es un archivo de Python con funciones, clases y variables. `import math` carga el módulo y lo hace accesible como `math.sqrt(...)`.',
      '`from math import sqrt` importa solo la función y te deja usarla directamente. `import math as m` le da un alias. Evita `from modulo import *`: llena el espacio de nombres y hace difícil saber de dónde viene cada cosa.',
      { code: 'import math\nfrom random import randint\nimport statistics as st\n\nprint(math.floor(3.7))\nprint(randint(1, 6))\nprint(st.mean([2, 4, 6]))' },
      { tip: 'La biblioteca estándar de Python trae cientos de módulos listos para usar: math, random, json, re, datetime, pathlib, sqlite3 y muchos más.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['3.0', '3', '9', 'Error'], 0, 'math.sqrt(9) devuelve la raíz cuadrada como número decimal: 3.0.', { code: 'import math\nprint(math.sqrt(9))' }),
      mc('¿Qué muestra este programa?', ['2', '1', '1.2', 'Error'], 0, '`from math import ceil` permite llamar a ceil directamente; ceil(1.2) es 2.', { code: 'from math import ceil\nprint(ceil(1.2))' }),
      fill('Completa usando el alias `m`.', 'import math as m\nprint(m.___(16))', ['sqrt', 'pow', 'floor', 'pi'], [['sqrt']], 'Con el alias m, m.sqrt(16) devuelve 4.0.'),
      mc('¿Cuál es la diferencia entre `import math` y `from math import sqrt`?', ['Con from puedes usar sqrt() directamente sin escribir math.', 'No hay diferencia', 'Con import solo se puede usar sqrt', 'from math import sqrt no funciona en Python'], 0, 'Con `from` importas el nombre a tu espacio actual; con `import` accedes a través del módulo.'),
      fill('Completa la importación de la función randint.', 'from random import ___\nprint(randint(1, 1))', ['randint', 'random', 'choice', 'shuffle'], [['randint']], '`from random import randint` permite llamar a randint(1, 1) y obtener 1.'),
      code('Importa `math` con el alias `m` y muestra `m.factorial(5)` (120).', 'import math as m\n', { expect: '120' }, 'import math as m\nprint(m.factorial(5))', 'Añade print(m.factorial(5)).', '`factorial(5)` es 5 * 4 * 3 * 2 * 1 = 120.'),
    ]),
    lesson('u16l2', 'Tus propios módulos y __main__', { blocks: [
      'Cualquier archivo `.py` que crees es un módulo que puedes importar desde otro archivo de la misma carpeta. Si `saludos.py` define `hola()`, en otro archivo puedes hacer `import saludos` y llamar a `saludos.hola()`.',
      'El bloque `if __name__ == "__main__":` solo se ejecuta cuando el archivo se ejecuta directamente, no cuando se importa. Así puedes tener funciones reutilizables y, a la vez, un pequeño programa de prueba.',
      { code: '# archivo saludos.py\ndef hola(nombre):\n    return f"Hola, {nombre}"\n\nif __name__ == "__main__":\n    print(hola("Ana"))\n\n# archivo app.py\n# import saludos\n# print(saludos.hola("Luis"))' },
      { tip: 'Una carpeta con un archivo `__init__.py` se convierte en un paquete: un conjunto de módulos relacionados.' },
    ] }, [
      mc('¿Para qué sirve `if __name__ == "__main__":`?', ['Para que el bloque solo se ejecute al ejecutar el archivo directamente', 'Para declarar la función main', 'Para importar todos los módulos', 'Para cerrar el programa'], 0, 'Cuando el archivo se importa, __name__ es el nombre del módulo; el bloque no se ejecuta.'),
      mc('Tienes `saludos.py` con `def hola(): ...` en la misma carpeta. ¿Cómo la usas desde otro archivo?', ['import saludos y después saludos.hola()', 'import hola()', 'from saludos import *hola', 'saludos.hola() sin importar'], 0, 'Primero importas el módulo y después llamas a la función con el nombre del módulo delante.'),
      fill('Completa la importación del módulo propio.', '# archivo main.py\nimport ___\nprint(saludos.hola())', ['saludos', 'hola', 'main', 'math'], [['saludos']], 'Se importa el nombre del archivo sin la extensión .py.'),
      mc('¿Qué ocurre con el código que está en el nivel superior de un módulo cuando lo importas?', ['Se ejecuta una vez al importarlo', 'No se ejecuta nunca', 'Da error siempre', 'Se ejecuta solo con __main__'], 0, 'Las líneas fuera de funciones y clases se ejecutan al importar el módulo; por eso se protegen con el if __name__ == "__main__".'),
      order('Ordena el archivo con una función y el bloque principal.', ['def saludar():', '    return "Hola"', 'if __name__ == "__main__":', '    print(saludar())'], 'La función se define arriba y el bloque principal la llama al ejecutar el archivo directamente.'),
      code('En un solo archivo, define `def doble(n): return n * 2` y usa `if __name__ == "__main__":` para mostrar `doble(6)` (12).', 'def doble(n):\n    return n * 2\n', { expect: '12' }, 'def doble(n):\n    return n * 2\n\nif __name__ == "__main__":\n    print(doble(6))', 'Añade el bloque if __name__ == "__main__": con print(doble(6)) indentado.', 'El bloque principal solo se ejecuta cuando lanzas el archivo directamente.'),
    ]),
    lesson('u16l3', 'pip, venv y requirements', { blocks: [
      '`pip` instala paquetes de terceros desde PyPI (el repositorio oficial de paquetes de Python). Por ejemplo: `pip install requests`.',
      'Un entorno virtual es una carpeta con su propio Python y sus propios paquetes. Se crea con `python -m venv .venv` y se activa con `source .venv/bin/activate` en Linux o macOS, o `.venv\\Scripts\\activate` en Windows. Así cada proyecto tiene sus versiones sin pisar las de otros.',
      { code: '# En la terminal (con conexión a internet):\n# python -m venv .venv\n# source .venv/bin/activate        (Linux / macOS)\n# .venv\\Scripts\\activate           (Windows)\n# pip install requests\n# pip freeze > requirements.txt\n# pip install -r requirements.txt' },
      { warn: 'Pitón funciona sin conexión, pero instalar paquetes nuevos con pip necesita internet. Los ejercicios de este curso usan solo la biblioteca estándar.' },
    ] }, [
      mc('¿Qué hace `python -m venv .venv`?', ['Crea un entorno virtual aislado en la carpeta .venv', 'Instala todas las librerías', 'Ejecuta un servidor web', 'Borra el proyecto'], 0, 'El comando crea un entorno virtual con su propio intérprete y su propio pip.'),
      mc('¿Qué comando instala la librería `requests`?', ['pip install requests', 'pip requests', 'install requests', 'python requests install'], 0, 'La forma es `pip install <paquete>`.'),
      fill('Completa para guardar la lista de dependencias.', 'pip freeze > ___', ['requirements.txt', 'package.json', 'venv.txt', 'pip.txt'], [['requirements.txt']], '`pip freeze` escribe las versiones instaladas; se guardan en requirements.txt.'),
      mc('¿Cómo se activa el entorno virtual en Linux o macOS?', ['source .venv/bin/activate', 'activate .venv', 'python .venv', '.venv/activate'], 0, 'En Linux y macOS se usa `source .venv/bin/activate`. En Windows es `.venv\\Scripts\\activate`.'),
      fill('Completa para instalar las dependencias de un proyecto.', 'pip install -r ___', ['requirements.txt', 'venv', 'requirements', 'install.txt'], [['requirements.txt']], 'La opción `-r` instala todo lo listado en requirements.txt.'),
      mc('¿Para qué sirve un entorno virtual?', ['Para que cada proyecto tenga sus propias versiones de paquetes sin conflictos', 'Para que Python vaya más rápido', 'Para cifrar el código', 'Para publicar la web'], 0, 'Aísla las dependencias de cada proyecto y evita que una actualización rompa otro proyecto.'),
    ]),
    lesson('u16l4', 'Repaso y retos', { blocks: [
      'Repaso: `import`, `from ... import`, alias, módulos propios, `if __name__ == "__main__"`, `pip`, entornos virtuales y `requirements.txt`.',
      'Organiza tus programas en módulos pequeños con responsabilidades claras. Si un archivo crece demasiado, divide.',
      { code: 'import math\nfrom statistics import mean\n\nprint(math.gcd(48, 18))\nprint(mean([2, 4, 6]))' },
    ] }, [
      mc('¿Qué hace `os.path.join("a", "b")`?', ['Une las partes de una ruta con el separador del sistema operativo', 'Suma dos textos', 'Crea una carpeta', 'Abre un archivo'], 0, '`os.path.join` construye una ruta válida: "a/b" en Linux y "a\\\\b" en Windows.'),
      fill('Completa la importación para usar sqrt directamente.', 'from math import ___\nprint(sqrt(49))', ['sqrt', 'pi', 'floor', 'pow'], [['sqrt']], '`from math import sqrt` permite usar sqrt(49) = 7.0.'),
      mc('Si importas un módulo que tiene `if __name__ == "__main__":`, ¿se ejecuta ese bloque?', ['No, porque el módulo no se está ejecutando directamente', 'Sí, siempre', 'Solo si el módulo tiene errores', 'Solo la primera vez'], 0, 'Al importar, __name__ es el nombre del módulo y la condición es falsa.'),
      order('Ordena el archivo con una función y su bloque principal.', ['def cuadrado(n):', '    return n * n', 'if __name__ == "__main__":', '    print(cuadrado(5))'], 'La función se define y el bloque principal la llama solo al ejecutar el archivo.'),
      code('Usa `from math import gcd` y muestra el máximo común divisor de 48 y 18 (`6`).', 'from math import gcd\n', { expect: '6' }, 'from math import gcd\nprint(gcd(48, 18))', 'Añade print(gcd(48, 18)).', '`gcd` devuelve el mayor número que divide a los dos sin resto.'),
      code('Importa `mean` de `statistics` y muestra la media de `[2, 4, 6]` (`4`).', 'from statistics import mean\n', { expect: '4' }, 'from statistics import mean\nprint(mean([2, 4, 6]))', 'Añade print(mean([2, 4, 6])).', '`mean` calcula la media aritmética de una lista de números.'),
    ]),
  ]),

  unit('u17', 'Iteradores y utilidades', 'enumerate, zip, sorted, any, all y colecciones especiales', '#14b8a6', '🧮', [
    lesson('u17l1', 'enumerate, zip y sorted', { blocks: [
      '`enumerate(lista, inicio)` devuelve pares `(índice, elemento)` para recorrer una secuencia con su posición. `zip(lista1, lista2)` empareja elementos de varias secuencias y se detiene en la más corta.',
      '`sorted(iterable, key=None, reverse=False)` devuelve una lista nueva ordenada; `lista.sort()` ordena la lista original y devuelve `None`. Usa `key` para ordenar por un criterio (longitud, una clave de diccionario, etc.).',
      { code: 'nombres = ["Ana", "Luis", "Marta"]\nedades = [30, 25, 40]\nfor i, (nombre, edad) in enumerate(zip(nombres, edades), 1):\n    print(f"{i}. {nombre} ({edad})")\nprint(sorted(nombres, key=len, reverse=True))' },
      { tip: 'Si solo necesitas el índice, `enumerate` es más claro y seguro que llevar un contador a mano.' },
    ] }, [
      mc('¿Qué muestra este programa?', ["[(1, 'a'), (2, 'b')]", "[(0, 'a'), (1, 'b')]", "['a', 'b']", 'Error'], 0, 'enumerate con inicio 1 numera desde 1 y devuelve pares (índice, valor).', { code: 'print(list(enumerate(["a", "b"], 1)))' }),
      mc('¿Qué muestra este programa?', ["[(1, 'a'), (2, 'b')]", "[(1, 'a'), (2, 'b'), (None, None)]", "{1: 'a', 2: 'b'}", 'Error'], 0, 'zip empareja las dos listas y devuelve una lista de tuplas.', { code: 'print(list(zip([1, 2], ["a", "b"])))' }),
      fill('Completa para ordenar de mayor a menor sin modificar la lista original.', 'nums = [3, 1, 2]\nordenados = ___(nums, reverse=True)\nprint(ordenados)', ['sorted', 'sort', 'order', 'reverse'], [['sorted']], '`sorted` devuelve una lista nueva ordenada; `reverse=True` la ordena de mayor a menor.'),
      mc('¿Qué muestra este programa?', ["['sol', 'planeta']", "['planeta', 'sol']", 'Error', "['planeta']"], 0, 'Con key=len, "sol" (3) va antes que "planeta" (7).', { code: 'print(sorted(["sol", "planeta"], key=len))' }),
      mc('¿Qué devuelve `list(zip([1, 2, 3], ["a"]))`?', ["[(1, 'a')]", "[(1, 'a'), (2, None), (3, None)]", "[(1, 2, 3), ('a',)]", 'Error'], 0, 'zip se detiene cuando se acaba la lista más corta: solo empareja el primer elemento.'),
      code('Recorre `frutas = ["pan", "leche"]` con `enumerate` desde 1 y muestra `1. pan` y `2. leche`.', 'frutas = ["pan", "leche"]\n', { expect: '1. pan\n2. leche' }, 'frutas = ["pan", "leche"]\nfor i, fruta in enumerate(frutas, 1):\n    print(f"{i}. {fruta}")', 'Usa for i, fruta in enumerate(frutas, 1): y una f-string.', 'enumerate con inicio 1 evita sumar 1 a mano en cada vuelta.'),
    ]),
    lesson('u17l2', 'any, all, min, max y sum', { blocks: [
      '`any(iterable)` devuelve `True` si al menos un elemento es verdadero. `all(iterable)` devuelve `True` solo si todos son verdaderos.',
      '`min()`, `max()` y `sum()` resumen números o elementos comparables. Con `key` puedes elegir el criterio en `min` y `max`, por ejemplo la palabra más larga.',
      { code: 'notas = [7, 8, 9]\nprint(any(n >= 9 for n in notas))\nprint(all(n >= 5 for n in notas))\nprint(max(notas), sum(notas) / len(notas))' },
      { tip: 'Estas funciones aceptan expresiones generadoras entre paréntesis: `all(n > 0 for n in numeros)`.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['True', 'False', '1', 'Error'], 0, 'Hay al menos un True en la lista, así que any devuelve True.', { code: 'print(any([False, True, False]))' }),
      mc('¿Qué muestra este programa?', ['False', 'True', '0', 'Error'], 0, 'No todos los valores son True (hay un False), así que all devuelve False.', { code: 'print(all([True, True, False]))' }),
      fill('Completa para mostrar el mayor número.', 'numeros = [4, 9, 2]\nprint(___(numeros))', ['max', 'min', 'sum', 'len'], [['max']], '`max` devuelve el valor más grande: 9.'),
      mc('¿Qué muestra este programa?', ['[False, False]', '[True, False]', '[False, True]', 'Error'], 0, 'Ningún número es mayor que 5, así que any y all son False.', { code: 'print(any(x > 5 for x in [1, 2]), all(x > 5 for x in [1, 2]))' }),
      fill('Completa para calcular la media de las notas.', 'notas = [7, 8, 9]\nprint(sum(notas) ___ len(notas))', ['/', '//', '*', '-'], [['/']], 'La media es la suma dividida entre la cantidad de notas: 24 / 3 = 8.0.'),
      code('Con `edades = [12, 15, 22, 30]`, muestra `True` si todas son mayores de edad (>= 18) y `False` si no, usando `all()`.', 'edades = [12, 15, 22, 30]\n', { expect: 'False' }, 'edades = [12, 15, 22, 30]\nprint(all(e >= 18 for e in edades))', 'Escribe print(all(e >= 18 for e in edades)).', '`all` devuelve False en cuanto encuentra una condición que no se cumple.'),
    ]),
    lesson('u17l3', 'collections: Counter, defaultdict y deque', { blocks: [
      'El módulo `collections` trae estructuras muy prácticas. `Counter` cuenta cuántas veces aparece cada elemento y tiene `most_common()`.',
      '`defaultdict(tipo)` crea automáticamente un valor por defecto cuando accedes a una clave que no existe (por ejemplo una lista vacía). `deque` es una cola doble: añade y quita elementos por ambos extremos con `appendleft`, `popleft`, `append` y `pop`.',
      { code: 'from collections import Counter, defaultdict, deque\n\ncuenta = Counter("banana")\nprint(cuenta.most_common(2))\n\npor_categoria = defaultdict(list)\npor_categoria["fruta"].append("manzana")\nprint(dict(por_categoria))\n\ncola = deque([1, 2, 3])\nprint(cola.popleft())' },
      { tip: 'Si necesitas contar elementos, `Counter`; si quieres agrupar en listas, `defaultdict(list)`; si necesitas una cola eficiente, `deque`.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['3', '2', '6', 'Error'], 0, 'Counter cuenta las letras de "banana": la letra "a" aparece 3 veces.', { code: 'from collections import Counter\nprint(Counter("banana")["a"])' }),
      mc('¿Qué muestra este programa?', ["[('a', 3)]", "[('a', 3), ('n', 2)]", "['a']", 'Error'], 0, 'most_common(1) devuelve el par (elemento, veces) más frecuente: ("a", 3).', { code: 'from collections import Counter\nprint(Counter("banana").most_common(1))' }),
      fill('Completa para contar las palabras del texto.', 'from collections import Counter\ntexto = "hola hola adios"\nprint(Counter(texto.___())["hola"])', ['split', 'strip', 'lower', 'count'], [['split']], '`split()` separa el texto en palabras; "hola" aparece 2 veces.'),
      mc('¿Qué hace `defaultdict(list)` al acceder a una clave que no existe?', ['Crea una lista vacía como valor por defecto', 'Lanza KeyError', 'Devuelve None', 'Borra la clave'], 0, 'La función list se llama sin argumentos y produce una lista vacía nueva.'),
      fill('Completa para quitar y devolver el primer elemento de la cola.', 'from collections import deque\ncola = deque([1, 2, 3])\nprint(cola.___())', ['popleft', 'pop', 'appendleft', 'remove'], [['popleft']], '`popleft()` quita el elemento del principio y lo devuelve: 1.'),
      code('Usa `Counter` para contar las palabras de `"sol mar sol cielo sol"` (usa `.split()`) y muestra cuántas veces aparece `"sol"` (`3`).', 'from collections import Counter\ntexto = "sol mar sol cielo sol"\n', { expect: '3' }, 'from collections import Counter\ntexto = "sol mar sol cielo sol"\ncuenta = Counter(texto.split())\nprint(cuenta["sol"])', 'Crea cuenta = Counter(texto.split()) y muestra cuenta["sol"].', 'Counter acepta cualquier iterable, también una lista de palabras.'),
    ]),
    lesson('u17l4', 'Repaso y retos', { blocks: [
      'Repaso: `enumerate`, `zip`, `sorted`, `any`, `all`, `min`, `max`, `sum`, `Counter`, `defaultdict` y `deque`.',
      'Estas herramientas te permiten escribir menos bucles manuales y expresar mejor la intención del código.',
      { code: 'from collections import Counter\n\nnotas = [7, 4, 9, 7, 8]\nprint(max(notas), min(notas), sum(notas) / len(notas))\nprint(Counter(notas).most_common(1))' },
    ] }, [
      mc('¿Qué muestra este programa?', ['14', '10', '6', 'Error'], 0, 'La expresión generadora produce 1, 4 y 9; sum() los suma: 14.', { code: 'print(sum(x * x for x in [1, 2, 3]))' }),
      fill('Completa para comprobar si algún número es mayor que 5.', 'print(___(n > 5 for n in [2, 4, 6]))', ['any', 'all', 'sum', 'max'], [['any']], '`any` devuelve True porque 6 > 5.'),
      mc('¿Qué devuelve `min(["sol", "planeta"], key=len)`?', ["'sol'", "'planeta'", '3', '7'], 0, 'Con key=len se compara por longitud: "sol" tiene 3 letras y "planeta" 7.'),
      order('Ordena el programa que cuenta las veces que aparece «a».', ['from collections import Counter', 'palabras = "a b a".split()', 'cuenta = Counter(palabras)', 'print(cuenta["a"])'], 'Counter cuenta las palabras y la clave "a" aparece 2 veces.'),
      code('Con `nombres = ["Ana", "Luis", "Marta"]` y `edades = [30, 25, 40]`, usa `zip` y `enumerate` para mostrar `1. Ana tiene 30`, `2. Luis tiene 25` y `3. Marta tiene 40`.', 'nombres = ["Ana", "Luis", "Marta"]\nedades = [30, 25, 40]\n', { expect: '1. Ana tiene 30\n2. Luis tiene 25\n3. Marta tiene 40' }, 'nombres = ["Ana", "Luis", "Marta"]\nedades = [30, 25, 40]\nfor i, (nombre, edad) in enumerate(zip(nombres, edades), 1):\n    print(f"{i}. {nombre} tiene {edad}")', 'Combina enumerate(zip(nombres, edades), 1) y una f-string.', 'zip empareja nombre y edad; enumerate añade el número de fila.'),
      code('Usa `sorted` para ordenar `[5, 2, 9, 1]` de mayor a menor sin modificar la lista original. Guarda el resultado en `ordenados` y muestra la nueva lista (`[9, 5, 2, 1]`).', 'numeros = [5, 2, 9, 1]\n', { expect: '[9, 5, 2, 1]', checks: [['ordenados == [9, 5, 2, 1]', 'ordenados debe ser [9, 5, 2, 1].'], ['numeros == [5, 2, 9, 1]', 'numeros no debe cambiar.']] }, 'numeros = [5, 2, 9, 1]\nordenados = sorted(numeros, reverse=True)\nprint(ordenados)', 'Usa ordenados = sorted(numeros, reverse=True) y muestra ordenados.', 'sorted crea una lista nueva; sort habría modificado la original.'),
    ]),
  ]),

  unit('u18', 'Fechas, horas y expresiones regulares', 'Trabaja con calendarios y busca patrones en texto', '#eab308', '🗓️', [
    lesson('u18l1', 'datetime: fechas y horas', { blocks: [
      'El módulo `datetime` tiene `date` (año, mes, día), `datetime` (fecha y hora) y `timedelta` (una duración). `date.today()` da la fecha actual y `datetime.now()` la fecha y hora actuales.',
      'Puedes sumar o restar `timedelta` a una fecha. La resta de dos fechas devuelve un `timedelta` con `.days` y `.total_seconds()`.',
      { code: 'from datetime import date, datetime, timedelta\n\nhoy = date(2026, 12, 30)\nmanana = hoy + timedelta(days=1)\nprint(manana)\nprint((date(2026, 1, 10) - date(2026, 1, 1)).days)\nprint(datetime(2026, 12, 30, 15, 45))' },
      { tip: '`date(2026, 12, 30)` usa el orden año, mes, día. Un mes o día inválido lanza ValueError.' },
    ] }, [
      mc('¿Qué muestra este programa?', ['2026', '12', '30', 'Error'], 0, '`date(2026, 12, 30).year` devuelve el año: 2026.', { code: 'from datetime import date\nprint(date(2026, 12, 30).year)' }),
      mc('¿Qué muestra este programa?', ['9', '8', '10', 'Error'], 0, 'Del 1 al 10 de enero hay 9 días de diferencia.', { code: 'from datetime import date\nprint((date(2026, 1, 10) - date(2026, 1, 1)).days)' }),
      fill('Completa la duración de un día.', 'from datetime import date, timedelta\nhoy = date(2026, 12, 30)\nmanana = hoy + ___(days=1)\nprint(manana)', ['timedelta', 'delta', 'date', 'timediff'], [['timedelta']], '`timedelta(days=1)` representa un día y se puede sumar a una fecha.'),
      mc('¿Qué muestra este programa?', ["'30/12/2026'", "'2026-12-30'", "'12/30/2026'", 'Error'], 0, '`%d` es día, `%m` mes y `%Y` año con cuatro cifras: 30/12/2026.', { code: 'from datetime import date\nprint(date(2026, 12, 30).strftime("%d/%m/%Y"))' }),
      fill('Completa para mostrar el año de la fecha.', 'from datetime import datetime\nd = datetime.strptime("30-12-2026", "%d-%m-%Y")\nprint(d.___)', ['year', 'day', 'month', 'strftime'], [['year']], '`strptime` convierte texto en fecha; `d.year` devuelve 2026.'),
      code('Usa `date(2026, 12, 30)` y `timedelta(days=5)` para calcular y mostrar la fecha resultante (`2027-01-04`).', 'from datetime import date, timedelta\ninicio = date(2026, 12, 30)\n', { expect: '2027-01-04' }, 'from datetime import date, timedelta\ninicio = date(2026, 12, 30)\nresultado = inicio + timedelta(days=5)\nprint(resultado)', 'Suma timedelta(days=5) a inicio y muestra el resultado con print.', 'Al sumar días a una fecha, Python cambia de mes y de año automáticamente.'),
    ]),
    lesson('u18l2', 'Formato y cálculo con fechas', { blocks: [
      '`strftime(formato)` convierte una fecha en texto con el formato que pidas: `%d` día, `%m` mes, `%Y` año de 4 cifras, `%H` hora, `%M` minuto, `%S` segundo. `strptime(texto, formato)` hace lo contrario: interpreta un texto y devuelve un datetime.',
      'Puedes comparar fechas con `<`, `>` o `==` y restar dos `datetime` para obtener un `timedelta`. Si el texto no coincide con el formato, `strptime` lanza `ValueError`.',
      { code: 'from datetime import datetime\n\ninicio = datetime(2026, 12, 30, 10, 0)\nfin = datetime(2026, 12, 30, 12, 30)\nhoras = (fin - inicio).total_seconds() / 3600\nprint(horas)\nprint(fin.strftime("%d/%m/%Y %H:%M"))\nprint(datetime.strptime("30/12/2026", "%d/%m/%Y").year)' },
      { warn: 'Envuelve `strptime` en try/except ValueError si la fecha viene de un usuario o de un archivo externo.' },
    ] }, [
      mc('¿Qué muestra este programa?', ["'15:45'", "'3:45'", "'15:45:00'", 'Error'], 0, '`%H` usa formato de 24 horas y `%M` minutos: 15:45.', { code: 'from datetime import datetime\nprint(datetime(2026, 12, 30, 15, 45).strftime("%H:%M"))' }),
      mc('¿Qué muestra este programa?', ['True', 'False', 'Error', 'None'], 0, 'El 1 de enero de 2026 es anterior al 2 de enero, así que la comparación es True.', { code: 'from datetime import datetime\nprint(datetime(2026, 1, 1) < datetime(2026, 1, 2))' }),
      fill('Completa para convertir la diferencia a horas.', 'from datetime import datetime\ninicio = datetime(2026, 12, 30, 10, 0)\nfin = datetime(2026, 12, 30, 12, 30)\nprint((fin - inicio).total_seconds() ___ 3600)', ['/', '//', '*', '-'], [['/']], 'total_seconds() da 9000 segundos; 9000 / 3600 = 2.5 horas.'),
      mc('¿Qué ocurre al ejecutar `datetime.strptime("2026-13-01", "%Y-%m-%d")`?', ['Lanza ValueError porque el mes 13 no existe', 'Devuelve una fecha válida', 'Devuelve None', 'Lanza SyntaxError'], 0, 'strptime valida la fecha; el mes 13 no existe y lanza ValueError.'),
      fill('Completa el formato para mostrar el año con cuatro cifras.', 'from datetime import datetime\nprint(datetime(2026, 12, 30).strftime("%d/%m/___"))', ['%Y', '%y', '%m', '%d'], [['%Y']], '`%Y` es el año con cuatro cifras: 30/12/2026.'),
      code('Con `nacimiento = date(2000, 5, 15)` y `hoy = date(2026, 5, 15)`, calcula la edad restando los años y muestra `26`.', 'from datetime import date\nnacimiento = date(2000, 5, 15)\nhoy = date(2026, 5, 15)\n', { expect: '26' }, 'from datetime import date\nnacimiento = date(2000, 5, 15)\nhoy = date(2026, 5, 15)\nprint(hoy.year - nacimiento.year)', 'Resta hoy.year - nacimiento.year y muéstralo.', 'Los años se guardan en el atributo `.year` de cada fecha.'),
    ]),
    lesson('u18l3', 'Expresiones regulares (re)', { blocks: [
      'Una expresión regular es un patrón que describe texto. Sirve para buscar, validar y reemplazar: `\\d` es un dígito, `\\w` una letra o número, `\\s` un espacio, `+` significa una o más veces y `*` cero o más veces.',
      '`re.search(patron, texto)` busca el primer lugar donde aparece el patrón; `re.findall` devuelve todas las coincidencias; `re.sub` reemplaza; `re.split` divide. Los paréntesis crean grupos que puedes leer con `.group(1)` o `.groups()`.',
      { code: 'import re\ntexto = "Pedido 45: 3 cajas, 12 unidades"\nnumeros = re.findall(r"\\d+", texto)\nprint(numeros)\nm = re.search(r"(\\w+): (\\d+)", texto)\nprint(m.group(1), m.group(2))\nprint(re.sub(r"\\s+", " ", "hola   mundo"))' },
      { tip: 'Escribe los patrones con cadenas crudas: `r"\\d+"`. Así la barra invertida no se interpreta dos veces.' },
    ] }, [
      mc('¿Qué muestra este programa?', ["'123'", "['123']", '123', 'Error'], 0, 'search encuentra el grupo de dígitos y group() devuelve el texto "123".', { code: 'import re\nprint(re.search(r"\\d+", "abc123def").group())' }),
      mc('¿Qué muestra este programa?', ["['1', '22', '333']", "[1, 22, 333]", "'1 22 333'", 'Error'], 0, 'findall devuelve una lista con todos los grupos de dígitos como textos.', { code: 'import re\nprint(re.findall(r"\\d+", "a1 b22 c333"))' }),
      fill('Completa para extraer todos los números del texto.', 'import re\ntexto = "Pedido 45 listo"\nnumeros = re.___(r"\\d+", texto)\nprint(numeros)', ['findall', 'search', 'sub', 'split'], [['findall']], '`findall` devuelve todas las coincidencias: ["45"].'),
      mc('¿Qué muestra este programa?', ["'hola mundo'", "'hola   mundo'", "['hola', 'mundo']", 'Error'], 0, '`re.sub` sustituye uno o más espacios por un solo espacio.', { code: 'import re\nprint(re.sub(r"\\s+", " ", "hola   mundo"))' }),
      fill('Completa para leer el primer grupo de la coincidencia.', 'import re\nm = re.search(r"(\\w+)@(\\w+)", "ana@correo")\nprint(m.___(1))', ['group', 'groups', 'get', 'match'], [['group']], '`group(1)` devuelve el contenido del primer conjunto de paréntesis: "ana".'),
      code('Usa `re.findall` para extraer todos los números de `"tengo 3 gatos y 12 peces"` y muestra la lista (`[\'3\', \'12\']`).', 'import re\ntexto = "tengo 3 gatos y 12 peces"\n', { expect: "['3', '12']" }, 'import re\ntexto = "tengo 3 gatos y 12 peces"\nprint(re.findall(r"\\d+", texto))', 'Escribe print(re.findall(r"\\d+", texto)).', '`\\d+` coincide con uno o más dígitos seguidos.'),
    ]),
    lesson('u18l4', 'Repaso y retos', { blocks: [
      'Repaso: `date`, `datetime`, `timedelta`, `strftime`, `strptime`, y las funciones principales de `re` (`search`, `findall`, `sub`, `split`, grupos).',
      'Valida siempre las fechas que vienen de fuera con try/except y prueba tus expresiones regulares con ejemplos reales y casos límite.',
      { code: 'import re\nfrom datetime import datetime\n\ntexto = "2026-12-30 14:30 ERROR usuario=ana"\nfecha = re.search(r"\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}", texto).group()\nprint(datetime.strptime(fecha, "%Y-%m-%d %H:%M"))\nprint(re.findall(r"usuario=(\\w+)", texto))' },
    ] }, [
      mc('¿Qué muestra este programa?', ["'2026'", "'30'", '2026', 'Error'], 0, '`%Y` devuelve el año con cuatro cifras como texto: "2026".', { code: 'from datetime import date\nprint(date(2026, 12, 30).strftime("%Y"))' }),
      fill('Completa el patrón que encuentra cada dígito.', 'import re\nprint(re.findall(r"___", "a1 b2"))', ['\\d', '\\w+', '[a-z]+', '.'], [['\\d']], '`\\d` coincide con un dígito: ["1", "2"].'),
      mc('¿Qué devuelve `(date(2026, 1, 2) - date(2026, 1, 1)).days`?', ['1', '2', '0', 'Error'], 0, 'Entre el 1 y el 2 de enero hay un día de diferencia.'),
      order('Ordena el programa que convierte una fecha de texto al formato año-mes-día.', ['from datetime import datetime', 'd = datetime.strptime("30/12/2026", "%d/%m/%Y")', 'print(d.strftime("%Y-%m-%d"))'], 'strptime interpreta el texto y strftime lo formatea como 2026-12-30.'),
      code('Usa `re.sub` para reemplazar todos los espacios múltiples de `"uno    dos   tres"` por un solo espacio y muestra el resultado (`uno dos tres`).', 'import re\ntexto = "uno    dos   tres"\n', { expect: 'uno dos tres' }, 'import re\ntexto = "uno    dos   tres"\nprint(re.sub(r"\\s+", " ", texto))', 'Escribe print(re.sub(r"\\s+", " ", texto)).', '`\\s+` coincide con uno o más espacios, tabuladores o saltos de línea.'),
      code('Con `from datetime import datetime`, parsea `"2026-12-30 14:30"` con `strptime` (formato `"%Y-%m-%d %H:%M"`) y muestra solo la hora formateada como `14:30`.', 'from datetime import datetime\ntexto = "2026-12-30 14:30"\n', { expect: '14:30' }, 'from datetime import datetime\ntexto = "2026-12-30 14:30"\nfecha = datetime.strptime(texto, "%Y-%m-%d %H:%M")\nprint(fecha.strftime("%H:%M"))', 'Convierte el texto con strptime y formatea la hora con strftime("%H:%M").', 'strptime entiende el texto; strftime produce el texto de salida.'),
    ]),
  ]),
];
