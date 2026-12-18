const { Editor } = require('../src/dominio/Editor.js');

function leerPila(pila) {
    const elementos = [];
    let actual = pila.tope;
    while (actual !== null) {
        elementos.push(actual.dato.tipo + ' ' + actual.dato.atencion.id);
        actual = actual.siguiente;
    }
    return '[' + elementos.join(', ') + ']';
}

function leerHistorial(editor, mascota) {
    const lista = editor.registro.historialPorMascota.get(mascota);
    if (!lista) {
        return '[]';
    }
    return '[' + lista.aArreglo().map(item => item.id).join(', ') + ']';
}

function mostrarEstado(paso, editor, mascota) {
    console.log(
        paso +
        ' | Historial: ' + leerHistorial(editor, mascota) +
        ' | Deshacer (tope->base): ' + leerPila(editor.pilaDeshacer) +
        ' | Rehacer (tope->base): ' + leerPila(editor.pilaRehacer)
    );
}

const editor = new Editor();
const mascota = 'Lola';

console.log('Deshacer vacio:', editor.deshacer());
console.log('Rehacer vacio:', editor.rehacer());

const atencionA = { id: 'A', motivo: 'Vacunacion' };
const atencionB = { id: 'B', motivo: 'Control' };
const atencionC = { id: 'C', motivo: 'Limpieza' };

editor.agregar(mascota, atencionA);
mostrarEstado('1. agregar A', editor, mascota);

editor.agregar(mascota, atencionB);
mostrarEstado('2. agregar B', editor, mascota);

editor.eliminar(mascota, item => item.id === 'A');
mostrarEstado('3. eliminar A', editor, mascota);

editor.deshacer();
mostrarEstado('4. deshacer', editor, mascota);

editor.deshacer();
mostrarEstado('5. deshacer', editor, mascota);

editor.rehacer();
mostrarEstado('6. rehacer', editor, mascota);

editor.agregar(mascota, atencionC);
mostrarEstado('7. agregar C', editor, mascota);

const ultimoRehacer = editor.rehacer();
console.log('Resultado ultimo rehacer:', ultimoRehacer);
mostrarEstado('8. rehacer', editor, mascota);