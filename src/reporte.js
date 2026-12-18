const {RegistroClinico} = require('./dominio/RegistroClinico.js')

const data = [
    {
      "mascota": "Lola",
      "tipo": "gata",
      "fecha": "02/02",
      "motivo": "Vacunación anual",
      "veterinario": "Dra. Ríos",
      "costo": 85000
    },
    {
      "mascota": "Lola",
      "tipo": "gata",
      "fecha": "15/03",
      "motivo": "Control de peso",
      "veterinario": "Dr. Gómez",
      "costo": 40000
    },
    {
      "mascota": "Lola",
      "tipo": "gata",
      "fecha": "20/05",
      "motivo": "Limpieza dental",
      "veterinario": "Dra. Ríos",
      "costo": 150000
    },
    {
      "mascota": "Toby",
      "tipo": "perro",
      "fecha": "10/01",
      "motivo": "Consulta por cojera",
      "veterinario": "Dr. Gómez",
      "costo": 60000
    },
    {
      "mascota": "Toby",
      "tipo": "perro",
      "fecha": "12/01",
      "motivo": "Radiografía de pata",
      "veterinario": "Dr. Gómez",
      "costo": 120000
    },
    {
      "mascota": "Toby",
      "tipo": "perro",
      "fecha": "05/04",
      "motivo": "Vacunación anual",
      "veterinario": "Dra. Ríos",
      "costo": 85000
    },
    {
      "mascota": "Mía",
      "tipo": "gata",
      "fecha": "18/02",
      "motivo": "Esterilización",
      "veterinario": "Dra. Ríos",
      "costo": 280000
    },
    {
      "mascota": "Mía",
      "tipo": "gata",
      "fecha": "25/02",
      "motivo": "Control posquirúrgico",
      "veterinario": "Dra. Ríos",
      "costo": 0
    }
  ]

const nuevoRegistro = new RegistroClinico()

for (const p of data) {
    nuevoRegistro.registrarAtencion(p.mascota, {fecha: p.fecha, motivo: p.motivo, veterinario: p.veterinario, costo: p.costo})
}

console.log(nuevoRegistro.historialPorMascota)

for (const [nombre, lista] of nuevoRegistro.historialPorMascota) {
    console.log(nombre, lista)
    console.log(`numero de atenciones ${lista.obtenerTamanio()}`)
    let total = 0
    lista.recorrer((atencion) => {
        console.log(atencion)
        total += atencion.costo
    })
    console.log(`Costo Total para ${nombre}: ${total}`)
    const vacuna = lista.buscar(a => a.motivo.includes("Vacunación"))
    console.log(vacuna ? `Ultima vacunacion de ${nombre} fue el ${vacuna.fecha}` : "Sin registro")
}