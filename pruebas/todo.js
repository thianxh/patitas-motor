const { Nodo } = require('../src/estructuras/Nodo.js');
const { ListaEnlazada } = require('../src/estructuras/ListaEnlazada.js');
const { Cola } = require('../src/estructuras/Cola.js');
const { Pila } = require('../src/estructuras/Pila.js');
const { RegistroClinico } = require('../src/dominio/RegistroClinico.js');
const { Recepcion } = require('../src/dominio/Recepcion.js');
const { Editor } = require('../src/dominio/Editor.js');
const { catalogo, contarServicios, profundidad } = require('../src/dominio/catalogo.js');
const {
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require('../src/dominio/busquedaCatalogo.js');

let aprobadas = 0;
let fallidas = 0;

function verificar(nombre, condicion) {
    if (condicion) {
        console.log('OK - ' + nombre);
        aprobadas++;
    } else {
        console.log('FALLA - ' + nombre);
        fallidas++;
    }
}

const n1 = new Nodo('A');
const n2 = new Nodo('B');
n1.siguiente = n2;
verificar('Nodo normal: enlace correcto', n1.dato === 'A' && n1.siguiente === n2);
verificar('Nodo borde: siguiente inicial es null', n2.siguiente === null);

const lista = new ListaEnlazada();
verificar('ListaEnlazada borde: eliminar en vacia devuelve null', lista.eliminar(x => x === 'A') === null);
verificar('ListaEnlazada borde: buscar en vacia devuelve null', lista.buscar(x => x === 'A') === null);
lista.agregarAlFinal({ motivo: 'A', costo: 100 });
lista.agregarAlFinal({ motivo: 'B', costo: 200 });
lista.agregarAlInicio({ motivo: 'Inicio', costo: 50 });
verificar('ListaEnlazada normal: tamanio y costo recursivo', lista.obtenerTamanio() === 3 && lista.tamanioRecursivo() === 3 && lista.costoTotalRecursivo() === 350);
verificar('ListaEnlazada normal: buscarRecursivo', lista.buscarRecursivo(x => x.motivo === 'B').costo === 200);
verificar('ListaEnlazada normal: eliminar cabeza', lista.eliminar(x => x.motivo === 'Inicio').motivo === 'Inicio' && lista.obtenerTamanio() === 2);

const cola = new Cola();
verificar('Cola borde: desencolar vacia devuelve null', cola.desencolar() === null && cola.frente === null && cola.final === null);
cola.encolar('Lola');
cola.encolar('Toby');
verificar('Cola normal: FIFO y verFrente', cola.verFrente() === 'Lola' && cola.tamanio() === 2);
verificar('Cola normal: desencolar primero', cola.desencolar() === 'Lola');
verificar('Cola borde: al vaciar frente y final son null', cola.desencolar() === 'Toby' && cola.frente === null && cola.final === null && cola.estaVacia());

const pila = new Pila();
verificar('Pila borde: desapilar vacia devuelve null', pila.desapilar() === null && pila.verTope() === null);
pila.apilar('A');
pila.apilar('B');
verificar('Pila normal: LIFO y verTope', pila.verTope() === 'B' && pila.tamanio() === 2);
verificar('Pila normal: desapilar B y luego A', pila.desapilar() === 'B' && pila.desapilar() === 'A' && pila.estaVacia());

const registro = new RegistroClinico();
registro.registrarAtencion('Lola', { motivo: 'Vacuna', costo: 85000 });
verificar('RegistroClinico normal: crea lista y agrega', registro.historialPorMascota.get('Lola').obtenerTamanio() === 1);
verificar('RegistroClinico borde: mascota inexistente', registro.historialPorMascota.get('Desconocida') === undefined);

const recepcion = new Recepcion();
verificar('Recepcion borde: llamar con sala vacia devuelve null', recepcion.llamarSiguiente() === null);
recepcion.registrarLlegada({ mascota: 'Toby', tipo: 'General' });
recepcion.registrarLlegada({ mascota: 'Luna', tipo: 'Urgencia' });
verificar('Recepcion normal: urgencia sale primero', recepcion.llamarSiguiente().mascota === 'Luna');
verificar('Recepcion normal: general sale despues', recepcion.llamarSiguiente().mascota === 'Toby');

const editor = new Editor();
verificar('Editor borde: deshacer y rehacer vacios', editor.deshacer() === null && editor.rehacer() === null);
editor.agregar('Lola', { id: 'A' });
editor.agregar('Lola', { id: 'B' });
editor.eliminar('Lola', x => x.id === 'A');
editor.deshacer();
editor.deshacer();
editor.rehacer();
editor.agregar('Lola', { id: 'C' });
verificar('Editor borde: rehacer tras accion nueva no hace nada', editor.rehacer() === null);
const historialLola = editor.registro.historialPorMascota.get('Lola').aArreglo().map(x => x.id).join(',');
verificar('Editor normal: secuencia deja [A,B,C]', historialLola === 'A,B,C');

verificar('Catalogo normal: contarServicios es 9', contarServicios(catalogo) === 9);
verificar('Catalogo normal: profundidad es 3', profundidad(catalogo) === 3);
verificar('Catalogo normal: buscarServicio Gata', buscarServicio(catalogo, 'Gata').precio === 280000);
verificar('Catalogo borde: buscarServicio inexistente', buscarServicio(catalogo, 'Peluquería') === null);
verificar('Catalogo normal: rutaDeServicio Gata', rutaDeServicio(catalogo, 'Gata').join(' > ') === 'Patitas > Cirugías > Esterilización > Gata');
verificar('Catalogo borde: rutaDeServicio inexistente', rutaDeServicio(catalogo, 'Peluquería') === null);
verificar('Catalogo normal: precioPaquete Cirugías', precioPaquete(catalogo.subcategorias[1]) === 702000);
verificar('Catalogo normal: serviciosEnRango 80000-150000 son 5', serviciosEnRango(catalogo, 80000, 150000).length === 5);

console.log('\nResumen: ' + aprobadas + ' OK, ' + fallidas + ' FALLA');