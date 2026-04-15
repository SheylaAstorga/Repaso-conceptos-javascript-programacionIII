// Ejercicio 3: Destructuring de objetos
// Dado el siguiente objeto libro, usa destructuring para extraer las propiedades titulo y autor en variables independientes.

const libro = {
    titulo: "Harry Potter y el Legado Maldito",
    autor: "J. K. Rowling",
    año: 2016
}

const {titulo,autor} = libro;
console.log(titulo);
console.log(autor);