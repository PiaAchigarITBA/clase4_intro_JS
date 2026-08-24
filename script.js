//Fn Declarada
function calculadora() {
    //cuarpo de la fn
    // Necesito parsear el valor que obtengo del prompt, ya que el prompt devuelve un string y necesito un numero para poder hacer las operaciones
    let primer_num= parseInt(prompt("Ingrese el primer numero")); 
    let segundo_num= parseInt(prompt("Ingrese el segundo numero"));
    let operacion= prompt("Ingrese la operacion a realizar: suma, resta, multiplicacion, division");
    let resultado;
    switch (operacion) {
        case "suma":
            resultado = primer_num + segundo_num;
            break;
        case "resta":
            resultado = primer_num -segundo_num;
            break;
        case "multiplicacion":
            resultado = primer_num * segundo_num;
            break;
        case "division":
            resultado = primer_num /segundo_num;
            break;
        default:
            alert("Operacion no valida");
    }
    // if(resultado !== undefined){
    //     alert("El resultado es: " + resultado);
    // }
    // segunda forma de hacer la validacion
    if (resultado !== undefined || resultado !== null) alert(`El resultado es: ${resultado}`);
}

//Fn Expresada - arrow function
const calculadora2 = () => {
    //cuarpo de la fn
}

function puedeVotar(edad, dni, nacionalidad) {
    // Validacion básica de los parámetros
    if(typeof edad !== 'number' || edad < 0) {
        console.error("Edad inválida. Debe ser un número positivo.");
        return;
    }
    if(typeof dni !== 'string' || dni.toString().length < 8) {
        //toString() convierte la variable "dni" a string, y luego se verifica su longitud
        console.error("DNI inválido. Debe ser una cadena de al menos 8 numero.");
        return;
    }
    if(typeof nacionalidad !== 'string' || nacionalidad.trim() === '') {
        //trim() elimina los espacios en blanco al inicio y al final de la cadena, y luego se verifica si la cadena resultante está vacía
        console.error("Nacionalidad inválida. Debe ser una cadena no vacía.");
        return;
    }

    // Verifico las condiciones de voto
    if(edad >= 16 && nacionalidad.toLowerCase() === 'argentina') {
        //toUpperCase() convierte la cadena a mayúsculas para hacer la comparación insensible a mayúsculas/minúsculas
        return true;
        // console.log("Puede votar");
    }else {
        return false;
        // console.log("No puede votar");
    }
  
}

//puedeVotar(18, "12345678", "Argentina"); // Puede votar
//puedeVotar(10, "12345678", "Argentina"); // No puede votar
//puedeVotar(10, "12345678", "Uruguaya"); // No puede votar

function voto() {
    let edad = parseInt(prompt("Ingrese su edad:"))
    let dni = parseInt(prompt("Ingreso DNI, sin puntos:"))
    let nacionalidad = prompt("Ingrese nacionalidad")
    let flag_voto = puedeVotar(edad, dni, nacionalidad)
    if (flag_voto) {
        alert("Si, podes votar!")
    } else {
        alert("Lo siento mucho, aun no puedes votar")
    }
}