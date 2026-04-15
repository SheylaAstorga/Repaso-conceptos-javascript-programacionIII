// Ejercicio 4: Array de objetos
// Crea un array llamado alumnos que contenga tres objetos, cada uno con las propiedades nombre y nota. Muestra por consola el nombre del alumno con la nota más alta.

const alumnos = [
    {nombre: "luciano", nota: 8},
    {nombre: "sheyla", nota: 7},
    {nombre: "maria", nota:9}
];

let mejor = alumnos[0];

for (let alumno of alumnos){
    if(alumno.nota > mejor.nota){
        mejor = alumno;
    }
}

console.log(mejor.nombre);