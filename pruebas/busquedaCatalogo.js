const {
    buscarServicio,
    rutaDeServicio,
    sumarServicios,
    precioPaquete,
    serviciosEnRango
} = require('../src/dominio/busquedaCatalogo.js');

const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

const cirugias = catalogo.subcategorias[1];
const categoriaVacia = { nombre: "Vacia", servicios: [], subcategorias: [] };

console.log('--- buscarServicio ---');
console.log('Primer nivel (Consulta general):', buscarServicio(catalogo, 'Consulta general'));
console.log('Nivel profundo (Gata):', buscarServicio(catalogo, 'Gata'));
console.log('Inexistente (Peluquería):', buscarServicio(catalogo, 'Peluquería'));
console.log('Categoria vacia:', buscarServicio(categoriaVacia, 'Gata'));

console.log('\n--- rutaDeServicio ---');
console.log('Primer nivel (Consulta general):', rutaDeServicio(catalogo, 'Consulta general'));
console.log('Nivel profundo (Gata):', rutaDeServicio(catalogo, 'Gata'));
console.log('Inexistente (Peluquería):', rutaDeServicio(catalogo, 'Peluquería'));
console.log('Categoria vacia:', rutaDeServicio(categoriaVacia, 'Gata'));

console.log('\n--- precioPaquete ---');
console.log('Suma Cirugías:', sumarServicios(cirugias));
console.log('Paquete Cirugías (10% desc):', precioPaquete(cirugias));
console.log('Paquete categoria vacia:', precioPaquete(categoriaVacia));

console.log('\n--- serviciosEnRango (80000 a 150000) ---');
const enRango = serviciosEnRango(catalogo, 80000, 150000);
console.log('Cantidad encontrada:', enRango.length);
console.log(enRango);
console.log('Rango en categoria vacia:', serviciosEnRango(categoriaVacia, 80000, 150000));