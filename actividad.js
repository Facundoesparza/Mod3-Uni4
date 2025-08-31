// Actividad N°1

function calcularPromedio(nota1, nota2) {
  let promedio = (nota1 + nota2) / 2;
  return promedio;
}

let notaHistoria1 = 8;
let notaHistoria2 = 7;

let promedioHistoria = calcularPromedio(notaHistoria1, notaHistoria2);

console.log(`El promedio de Historia es: ${promedioHistoria}`);

// Actividad N°3

const alumnos = [
  { nombre: 'Juan Gomez', nota: 7 },
  { nombre: 'Pedro Rodriguez', nota: 4 },
  { nombre: 'Roxana García', nota: 8 },
  { nombre: 'Luciano Lopez', nota: 5 },
  { nombre: 'Fernanda Gimenez', nota: 6 },
  { nombre: 'Florencia Martinez', nota: 10 },
  { nombre: 'Raul Sanchez', nota: 7 },
  { nombre: 'Sandra Figueroa', nota: 8 }
];

const alumnosAprobados = alumnos.filter(alumno => alumno.nota >= 7);

console.log(alumnosAprobados);