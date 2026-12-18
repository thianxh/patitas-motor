const { Recepcion } = require('./Recepcion.js');

function horaAMinutos(hora) {
    const partes = hora.split(':');
    return Number(partes[0]) * 60 + Number(partes[1]);
}

function minutosAHora(minutos) {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    return h + ':' + String(m).padStart(2, '0');
}

const llegadas = [
    { hora: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
    { hora: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
    { hora: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
    { hora: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
    { hora: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
    { hora: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
    { hora: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' }
].map(t => ({
    mascota: t.mascota,
    tipo: t.tipo,
    motivo: t.motivo,
    hora: t.hora,
    llegadaMin: horaAMinutos(t.hora)
}));

const duracionAtencion = 20;
const recepcion = new Recepcion();

let indice = 0;
let consultorioLibreEn = 0;
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;
let orden = 1;

while (indice < llegadas.length || recepcion.hayEspera()) {
    if (!recepcion.hayEspera() && indice < llegadas.length && consultorioLibreEn < llegadas[indice].llegadaMin) {
        consultorioLibreEn = llegadas[indice].llegadaMin;
    }

    while (indice < llegadas.length && llegadas[indice].llegadaMin <= consultorioLibreEn) {
        recepcion.registrarLlegada(llegadas[indice]);
        indice++;
    }

    const siguiente = recepcion.llamarSiguiente();
    if (siguiente) {
        const inicioAtencion = consultorioLibreEn;
        const espera = inicioAtencion - siguiente.llegadaMin;
        consultorioLibreEn = inicioAtencion + duracionAtencion;

        if (siguiente.tipo === 'Urgencia') {
            esperaUrgencias += espera;
            cantidadUrgencias++;
        } else {
            esperaGenerales += espera;
            cantidadGenerales++;
        }

        console.log(
            orden + '. ' +
            siguiente.mascota +
            ' (' + siguiente.tipo + ')' +
            ' | Llegada: ' + siguiente.hora +
            ' | Atencion: ' + minutosAHora(inicioAtencion) +
            ' | Espera: ' + espera + ' min'
        );
        orden++;
    }
}

const promedioUrgencias = cantidadUrgencias > 0 ? esperaUrgencias / cantidadUrgencias : 0;
const promedioGenerales = cantidadGenerales > 0 ? esperaGenerales / cantidadGenerales : 0;

console.log('Promedio espera Urgencias: ' + promedioUrgencias.toFixed(2) + ' min');
console.log('Promedio espera Generales: ' + promedioGenerales.toFixed(2) + ' min');