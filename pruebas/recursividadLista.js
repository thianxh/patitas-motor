const { RegistroClinico } = require('../src/dominio/RegistroClinico.js');
const { ListaEnlazada } = require('../src/estructuras/ListaEnlazada.js');

const data = [
    { mascota: "Lola", fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
    { mascota: "Lola", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
    { mascota: "Lola", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
    { mascota: "Toby", fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 },
    { mascota: "Toby", fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 },
    { mascota: "Toby", fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
    { mascota: "Mía", fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 },
    { mascota: "Mía", fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }
];

const registro = new RegistroClinico();
for (const p of data) {
    registro.registrarAtencion(p.mascota, {
        fecha: p.fecha,
        motivo: p.motivo,
        veterinario: p.veterinario,
        costo: p.costo
    });
}

for (const [mascota, lista] of registro.historialPorMascota) {
    let costoIterativo = 0;
    lista.recorrer(a => {
        costoIterativo += a.costo;
    });

    const condicion = a => a.motivo.includes("Vacunación");
    const buscaIterativo = lista.buscar(condicion);
    const buscaRecursivo = lista.buscarRecursivo(condicion);

    console.log('--- ' + mascota + ' ---');
    console.log('Tamanio iterativo:', lista.obtenerTamanio(), '| recursivo:', lista.tamanioRecursivo());
    console.log('Costo total iterativo:', costoIterativo, '| recursivo:', lista.costoTotalRecursivo());
    console.log('Buscar vacuna iterativo:', buscaIterativo, '| recursivo:', buscaRecursivo);
    console.log('Historial al reves:');
    lista.imprimirAlReves();
}

const listaGrande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
    listaGrande.agregarAlFinal({ fecha: "01/01", motivo: "Control", costo: 1000 });
}

console.log('\n--- Prueba de desbordamiento (100000 nodos) ---');
try {
    console.log('Tamanio recursivo:', listaGrande.tamanioRecursivo());
} catch (error) {
    console.log('Error capturado:', error.name + ': ' + error.message);
}