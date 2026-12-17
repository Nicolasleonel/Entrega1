const nombre = prompt("¿Cual es tu nombre?");
const añoNacimiento = prompt("¿En que año naciste");
const ciudad = prompt("¿En que ciudad vives");

const añoactual = 2026;
let edad = añoactual - parseInt(añoNacimiento);

const mensaje = "hola " + nombre + ",tienes " + edad + "años y vives en " + ciudad + ".";


console.log(mensaje);
alert(mensaje);
