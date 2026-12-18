const { Cola } = require('../src/estructuras/Cola.js');

const cola = new Cola();

console.log('Desencolar vacia:', cola.desencolar());
console.log('Frente tras vacia:', cola.frente, 'Final tras vacia:', cola.final);
console.log('Esta vacia:', cola.estaVacia(), 'Tamanio:', cola.tamanio());

const turnos = [
    { mascota: 'Lola', tutor: 'Ana', horaLlegada: '08:00', motivo: 'Vacunacion anual' },
    { mascota: 'Toby', tutor: 'Carlos', horaLlegada: '08:15', motivo: 'Control de peso' },
    { mascota: 'Mia', tutor: 'Sofia', horaLlegada: '08:30', motivo: 'Limpieza dental' },
    { mascota: 'Rocky', tutor: 'Mateo', horaLlegada: '08:45', motivo: 'Revision de oido' },
    { mascota: 'Nina', tutor: 'Laura', horaLlegada: '09:00', motivo: 'Desparasitacion' }
];

for (const turno of turnos) {
    cola.encolar(turno);
}

console.log('Tamanio tras encolar 5:', cola.tamanio());
console.log('Ver frente:', cola.verFrente());
console.log('Esta vacia:', cola.estaVacia());

const ordenSalida = [];
while (!cola.estaVacia()) {
    const atendido = cola.desencolar();
    ordenSalida.push(atendido.mascota);
    console.log('Atendido:', atendido);
}

console.log('Orden de llegada:', turnos.map(t => t.mascota));
console.log('Orden de salida:', ordenSalida);
console.log('Frente final:', cola.frente, 'Final final:', cola.final);
console.log('Esta vacia al final:', cola.estaVacia(), 'Tamanio al final:', cola.tamanio());
console.log('Desencolar nuevamente vacia:', cola.desencolar());

const totalTurnos = 100000;

const colaPrueba = new Cola();
console.time('Cola (encolar + desencolar 100000)');
for (let i = 0; i < totalTurnos; i++) {
    colaPrueba.encolar({
        mascota: 'Mascota ' + i,
        tutor: 'Tutor ' + i,
        horaLlegada: '08:00',
        motivo: 'Consulta'
    });
}
for (let i = 0; i < totalTurnos; i++) {
    colaPrueba.desencolar();
}
console.timeEnd('Cola (encolar + desencolar 100000)');

const arregloPrueba = [];
console.time('Arreglo push + shift (100000)');
for (let i = 0; i < totalTurnos; i++) {
    arregloPrueba.push({
        mascota: 'Mascota ' + i,
        tutor: 'Tutor ' + i,
        horaLlegada: '08:00',
        motivo: 'Consulta'
    });
}
for (let i = 0; i < totalTurnos; i++) {
    arregloPrueba.shift();
}
console.timeEnd('Arreglo push + shift (100000)');