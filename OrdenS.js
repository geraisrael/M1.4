
const estudiantes = [
  { id: 1, nombre: "Ana", carrera: "Ingenieria", promedio: 8.7, materiasAprobadas: 32 },
  { id: 2, nombre: "Luis", carrera: "Computacion", promedio: 9.2, materiasAprobadas: 36 },
  { id: 3, nombre: "Marta", carrera: "Computacion", promedio: 7.8, materiasAprobadas: 28 },
  { id: 4, nombre: "Pedro", carrera: "Ingenieria", promedio: 8.3, materiasAprobadas: 34 },
  { id: 5, nombre: "Carlos", carrera: "Computacion", promedio: 9.5, materiasAprobadas: 38 },
  { id: 6, nombre: "Sofia", carrera: "Matematicas", promedio: 8.9, materiasAprobadas: 30 }
];

const calificaciones = [85, 92, 78, 90, 65, 88, 72, 95, 81, 79];

function verificarComputacion(est)
{
    return est.carrera ==="Computacion";
}

function verificarDestacado(est)
{
    return est.promedio >= 8.5;
}

function verificarAvanzado(est)
{
    return est.materiasAprobadas > 30;
}

function obtenerNombre(est)
{
    return est.nombre;
}

function obtenerNombreYPromedio(est)
{
    return {nombre: est.nombre, promedio: est.promedio};
}

function redondeoCalificacion(cal)
{
    return Number((cal / 10).toFixed(1));
}

function sumarPromedios(acum, est)
{
    return acum + est.promedio;
}

function contadorCarrera(acum,est)
{
    if(acum[est.carrera])
    {
        acum[est.carrera]++;
    } else {
        acum[est.carrera] = 1;
    }

    return acum;
}

function buscarMaxima(max,calActual)
{
    if (calActual > max) {
        return calActual;
    } else {
        return max;
    }
}

function computacionDestacado(est)
{
    return est.carrera === "Computacion" && est.promedio > 9.0;
}

function esIngenieria(est)
{
    return est.carrera === "ingenieria";
}

function sumarMaterias(acum, est)
{
    return acum + est.materiasAprobadas;
}

function mayor85(cal)
{
    return cal > 8.5;
}

function agruparPorCarrera(acumulador, estudiante) {
    if (!acumulador[estudiante.carrera]) {
        acumulador[estudiante.carrera] = { suma: 0, cantidad: 0 };
    }
    acumulador[estudiante.carrera].suma += estudiante.promedio;
    acumulador[estudiante.carrera].cantidad++;
    return acumulador;
}

function encontrarMejorEstudiante(mejor, actual) {
    if (actual.promedio > mejor.promedio) {
        return actual;
    } else {
        return mejor;
    }
}

function generarReporte(estudiantes) {
    // Calcular promedio general
    const sumaPromedios = estudiantes.reduce(sumarPromedios, 0);
    const promedioGeneral = sumaPromedios / estudiantes.length;
    
    // Agrupar estudiantes por carrera y calcular promedios
    const datosCarreras = estudiantes.reduce(agruparPorCarrera, {});
    const porCarrera = {};
    
    for (let carrera in datosCarreras) {
        porCarrera[carrera] = datosCarreras[carrera].suma / datosCarreras[carrera].cantidad;
    }
    
    // Encontrar el mejor estudiante
    const mejorEst = estudiantes.reduce(encontrarMejorEstudiante);
    const mejorEstudiante = mejorEst.nombre;
    
    return {
        promedioGeneral: Number(promedioGeneral.toFixed(2)),
        porCarrera: porCarrera,
        mejorEstudiante: mejorEstudiante
    };
}

function procesarDatos(array, ...operaciones) {
    // Aplicar cada operación en secuencia al array
    let resultado = array;
    for (let i = 0; i < operaciones.length; i++) {
        resultado = operaciones[i](resultado);
    }
    return resultado;
}

function filtrarPorCarrera(carrera) {
    return function(estudiantes) {
        return estudiantes.filter(function(est) {
            return est.carrera === carrera;
        });
    };
}

function filtrarPorPromedio(promedioMinimo) {
    return function(estudiantes) {
        return estudiantes.filter(function(est) {
            return est.promedio >= promedioMinimo;
        });
    };
}

function mapearNombrePromedio(estudiantes) {
    return estudiantes.map(function(est) {
        return { nombre: est.nombre, promedio: est.promedio };
    });
}

const estudiantesComputacion = estudiantes.filter(verificarComputacion);
const estudiantesDestacados = estudiantes.filter(verificarDestacado);
const estudiantesAvanzados =  estudiantes.filter(verificarAvanzado);

const nombresEstudiantes = estudiantes.map(obtenerNombre);
const promediosEstudiantes = estudiantes.map(obtenerNombreYPromedio);
const calificacionesEscala10 = calificaciones.map(redondeoCalificacion);

const promedioGeneral = estudiantes.reduce(sumarPromedios, 0) / estudiantes.length;
const estudiantesPorCarrera = estudiantes.reduce(contadorCarrera, {});
const calificacionMaxima = calificaciones.reduce(buscarMaxima);

const mejoresComputacion = estudiantes
  .filter(computacionDestacado).map(obtenerNombre);

const estudiantesIngenieria = estudiantes.filter(esIngenieria);
const promedioMateriasIngenieria = estudiantesIngenieria
  .reduce(sumarMaterias, 0) / estudiantesIngenieria.length;

const calificacionesAltas = calificaciones
  .map(redondeoCalificacion).filter(mayor85);

const reporte = generarReporte(estudiantes);

const resultadoComputacion = procesarDatos(
    estudiantes,
    filtrarPorCarrera("Computacion"),
    filtrarPorPromedio(9.0),
    mapearNombrePromedio
);


console.log("Computación:", estudiantesComputacion);
console.log("Destacados:", estudiantesDestacados);
console.log("Avanzados:", estudiantesAvanzados);

console.log("Nombres:", nombresEstudiantes);
console.log("Promedios:", promediosEstudiantes);
console.log("Calificaciones 0-10:", calificacionesEscala10);

console.log("Promedio general: ", promedioGeneral.toFixed(2));
console.log("Estudiantes por carrera:", estudiantesPorCarrera);
console.log("Calificación máxima:", calificacionMaxima);

console.log("Mejores de Computación:", mejoresComputacion);
console.log("Promedio materias Ingeniería:", promedioMateriasIngenieria.toFixed(2));
console.log("Calificaciones altas:", calificacionesAltas);

console.log("Reporte completo:", reporte);

console.log("Estudiantes de Computación con promedio >= 9.0:", resultadoComputacion);

