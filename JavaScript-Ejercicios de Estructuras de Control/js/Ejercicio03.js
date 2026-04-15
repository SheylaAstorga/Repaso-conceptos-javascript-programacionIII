// Ejercicio 3: if anidado
// Declara una variable usuario y password. Si el usuario es "admin" y el password es "1234", muestra "Acceso concedido", si no, muestra "Acceso denegado".


let usuario = prompt("Ingrese su usuario");
let password = prompt("Ingrese su password");

if (usuario === "admin") {
    if (password === "1234") {
        console.log("Acceso concedido")
    }
}else{
    console.log("Acceso denegado")
};