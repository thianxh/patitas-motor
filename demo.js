const { Recepcion } = require('./src/dominio/Recepcion.js');
const { Editor } = require('./src/dominio/Editor.js');
const { catalogo, contarServicios, listarCatalogo, profundidad } = require('./src/dominio/catalogo.js');
const {
    buscarServicio,
    rutaDeServicio,
    sumarServicios,
    precioPaquete,
    serviciosEnRango
} = require('./src/dominio/busquedaCatalogo.js');

function horaAMinutos(hora) {
    const partes = hora.split(':');
    return Number(partes[0]) * 60 + Number(partes[1]);
}

function minutosAHora(minutos) {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    return h + ':' + String(m).padStart(2, '0');
}

console.log('=== 1. Catalogo de servicios con su jerarquia ===');
listarCatalogo(catalogo);
console.log('Total de servicios:', contarServicios(catalogo));
console.log('Profundidad del catalogo:', profundidad(catalogo));

console.log('\n=== 2. Simulacion de la manana con urgencias ===');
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
const editor = new Editor();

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

        editor.agregar(siguiente.mascota, {
            horaLlegada: siguiente.hora,
            horaAtencion: minutosAHora(inicioAtencion),
            tipo: siguiente.tipo,
            motivo: siguiente.motivo,
            esperaMin: espera
        });

        console.log(
            orden + '. ' + siguiente.mascota +
            ' (' + siguiente.tipo + ')' +
            ' | Llegada: ' + siguiente.hora +
            ' | Atencion: ' + minutosAHora(inicioAtencion) +
            ' | Espera: ' + espera + ' min'
        );
        orden++;
    }
}

console.log('Promedio espera Urgencias: ' + (esperaUrgencias / cantidadUrgencias).toFixed(2) + ' min');
console.log('Promedio espera Generales: ' + (esperaGenerales / cantidadGenerales).toFixed(2) + ' min');

console.log('\n=== 3. Correccion con deshacer y rehacer ===');
const atencionPrueba = {
    horaLlegada: '10:30',
    horaAtencion: '10:30',
    tipo: 'General',
    motivo: 'Limpieza dental',
    esperaMin: 0
};
editor.agregar('Toby', atencionPrueba);
console.log('Error: se agrego Limpieza dental a Toby. Atenciones de Toby:', editor.registro.historialPorMascota.get('Toby').obtenerTamanio());
editor.deshacer();
console.log('Despues de deshacer. Atenciones de Toby:', editor.registro.historialPorMascota.get('Toby').obtenerTamanio());
editor.rehacer();
console.log('Despues de rehacer (reaplicado). Atenciones de Toby:', editor.registro.historialPorMascota.get('Toby').obtenerTamanio());
editor.deshacer();
console.log('Despues de deshacer final. Atenciones de Toby:', editor.registro.historialPorMascota.get('Toby').obtenerTamanio());

console.log('\n=== 4. Historiales finales ===');
let totalRegistradas = 0;
for (const [mascota, lista] of editor.registro.historialPorMascota) {
    console.log(mascota + ' (' + lista.obtenerTamanio() + '):');
    lista.recorrer(atencion => {
        console.log('  - ' + atencion.horaAtencion + ' | ' + atencion.tipo + ' | ' + atencion.motivo + ' | Espera: ' + atencion.esperaMin + ' min');
    });
    totalRegistradas += lista.obtenerTamanio();
}
console.log('Total de atenciones registradas:', totalRegistradas);

console.log('\n=== 5. Busqueda de servicio, ruta y precio de paquete ===');
const servicio = buscarServicio(catalogo, 'Gata');
const ruta = rutaDeServicio(catalogo, 'Gata');
const cirugias = catalogo.subcategorias[1];
console.log('Servicio encontrado:', servicio);
console.log('Ruta completa:', ruta.join(' > '));
console.log('Precio sin descuento paquete Cirugías: $' + sumarServicios(cirugias));
console.log('Precio paquete Cirugías (10% desc): $' + precioPaquete(cirugias));
console.log('Servicios entre $80000 y $150000:', serviciosEnRango(catalogo, 80000, 150000).length);