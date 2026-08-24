# Clase 4 - Fundamentos en JavaScript

En esta clase aprendimos los conceptos fundamentales del lenguaje JavaScript y las herramientas necesarias para crear programas interactivos y dinámicos.

## Introducción a JavaScript

JavaScript es un lenguaje de programación que permite agregar comportamiento e interactividad a las páginas web. Se ejecuta principalmente en los navegadores, aunque también puede utilizarse en otros entornos como Node.js (lo veremos mas adelante).

## Variables

Las variables permiten almacenar datos para utilizarlos durante la ejecución de un programa. En JavaScript se pueden declarar con `let`, `const` y `var`.

```javascript
let edad = 20;
const nombre = "Ana";
```

Se recomienda usar `const` cuando el valor no cambiará y `let` cuando necesitemos reasignarlo.

## Tipos de datos

JavaScript trabaja con distintos tipos de datos, entre ellos:

- `String`: cadenas de texto, como `"Hola"`.
- `Number`: números enteros o decimales, como `25` o `3.14`.
- `Boolean`: valores lógicos, `true` o `false`.
- `Undefined`: una variable sin un valor asignado.
- `Null`: representa la ausencia intencional de un valor.

## Operadores

Los operadores permiten realizar operaciones y comparaciones:

- **Aritméticos:** `+`, `-`, `*`, `/` y `%`.
- **Asignación:** `=`, `+=`, `-=`.
- **Comparación:** `===`, `!==`, `>`, `<`, `>=` y `<=`.
- **Lógicos:** `&&` (AND), `||` (OR) y `!` (NOT).

```javascript
const total = 10 + 5;
const esMayor = total > 12;
```

## Estructuras de control y bucles

Las estructuras de control permiten tomar decisiones y repetir instrucciones.

### Condicionales

Con `if`, `else if` y `else` ejecutamos diferentes bloques de código según una condición.

```javascript
if (edad >= 18) {
	console.log("Es mayor de edad");
} else {
	console.log("Es menor de edad");
}
```

También podemos utilizar `switch` para evaluar varias opciones.

### Bucles

Los bucles repiten un bloque de instrucciones:

- `for`: se utiliza cuando conocemos o controlamos la cantidad de repeticiones.
- `while`: repite mientras una condición sea verdadera.

```javascript
for (let i = 1; i <= 3; i++) {
	console.log(i);
}
```

## Funciones

Una función es un bloque de código reutilizable que puede recibir parámetros y devolver un resultado.

```javascript
function saludar(nombre) {
	return `Hola, ${nombre}`;
}

console.log(saludar("Ana"));
```

También existen las funciones flecha:

```javascript
const sumar = (a, b) => a + b;
```

## Funciones del lenguaje

JavaScript incluye funciones y métodos incorporados que facilitan tareas comunes. Algunos ejemplos son:

- `console.log()`: muestra información en la consola.
- `Number()`: convierte un valor a número.
- `String()`: convierte un valor a texto.
- `parseInt()`: convierte un texto en un número entero.
- `parseFloat()`: convierte un texto en un número decimal.
- `Math.random()`: genera un número aleatorio.
- `Math.round()`: redondea un número.
- `String.toUpperCase()`: convierte un texto a mayúsculas.

```javascript
const mensaje = "javascript";
console.log(mensaje.toUpperCase());
```
--- 

Gracias por ser parte del proyecto ❤️