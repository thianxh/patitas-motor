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

function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }
    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    const sangria = "  ".repeat(nivel);
    console.log(sangria + categoria.nombre);
    for (const servicio of categoria.servicios) {
        console.log(sangria + "  - " + servicio.nombre + ": $" + servicio.precio);
    }
    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    let maxSub = 0;
    for (const subcategoria of categoria.subcategorias) {
        const profSub = profundidad(subcategoria);
        if (profSub > maxSub) {
            maxSub = profSub;
        }
    }
    return 1 + maxSub;
}
if (require.main === module) {
    console.log("--- Catalogo original ---");
    listarCatalogo(catalogo);
    console.log("Total servicios:", contarServicios(catalogo));
    console.log("Profundidad:", profundidad(catalogo));

    const especializada = catalogo.subcategorias[0].subcategorias[0];
    especializada.subcategorias.push({
        nombre: "Oftalmología",
        servicios: [
            { nombre: "Examen ocular", precio: 95000 }
        ],
        subcategorias: []
    });

    console.log("\n--- Catalogo con Oftalmología ---");
    listarCatalogo(catalogo);
    console.log("Total servicios:", contarServicios(catalogo));
    console.log("Profundidad:", profundidad(catalogo));
}
module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad
};