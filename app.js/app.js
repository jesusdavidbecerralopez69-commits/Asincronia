// ejercicio 1
// ejercicios de apropiacion
import { operacionAsincrona } from "./operacion.js";
console.log("Inicio");
operacionAsincrona((mensaje) => {
    console.log(mensaje);
});
console.log("Fin");


// ejercicio 2
import { tareaPesada } from "./bloqueo.js";
console.log("Inicio");
const resultado = tareaPesada();
console.log(resultado);
console.log("Fin");

// ejercicio 3
import { procesarPedido } from "./pedido.js";
console.log("Realizando pedido...");
procesarPedido((mensaje) => {
    console.log(mensaje);
});
console.log("Esperando confirmación...");

// ejercicio 4
import { tomarDatos, procesarDatos, mostrarResultado } from "./procesos.js";

console.log("Inicio del proceso...");

tomarDatos((datos) => {
    console.log(datos);

    procesarDatos(datos, (datosProcesados) => {
        console.log(datosProcesados);

        mostrarResultado(datosProcesados, (resultadoFinal) => {
            console.log(resultadoFinal);
        });

    });

});

console.log("Procesos en ejecución...");

// ejercicio 5
import { tomarDatos, procesarDatos, mostrarResultado } from "./procesos.js";

console.log("Inicio del proceso...");

tomarDatos()
    .then((datos) => {
        console.log(datos);
        return procesarDatos(datos);
    })
    .then((datosProcesados) => {
        console.log(datosProcesados);
        return mostrarResultado(datosProcesados);
    })
    .then((resultadoFinal) => {
        console.log(resultadoFinal);
    });
console.log("Procesos en ejecución...");

// ejercicio 6
import { procesoAleatorio } from "./proceso.js";
console.log("Iniciando proceso...");
procesoAleatorio()
    .then((mensaje) => {
        console.log(mensaje);
    })
    .catch((error) => {
        console.log(error);
    });
console.log("Esperando resultado...")

// ejercicio 7
import { esperarResultado } from "./espera.js";
async function ejecutar() {
    console.log("Inicio");

    const resultado = await esperarResultado();
    console.log(resultado);

    console.log("Fin");
}
ejecutar();

// ejercicios de transferencia
// ejercio 1
import { atenderUsuario } from "./cola.js";

const usuarios = [
    { nombre: "Juan", tiempo: 2000 },
    { nombre: "Ana", tiempo: 1500 },
    { nombre: "Carlos", tiempo: 3000 }
];

async function procesarCola(lista) {
    console.log("Inicio del proceso...\n");

    const inicioTotal = Date.now();
    let resultados = [];

    for (const usuario of lista) {
        console.log(`Atendiendo a ${usuario.nombre}...`);

        const resultado = await atenderUsuario(usuario);
        resultados.push(resultado);

        console.log(`Finalizó ${resultado.nombre} en ${resultado.duracion} segundos\n`);
    }

    const finTotal = Date.now();
    const tiempoTotal = (finTotal - inicioTotal) / 1000;

    console.log("Resumen:");
    resultados.forEach((r, index) => {
        console.log(`${index + 1}. ${r.nombre} - ${r.duracion} segundos`);
    });

    console.log(`\nTiempo total del proceso: ${tiempoTotal} segundos`);
}

procesarCola(usuarios);

// ejercicio 2
import { entregarPaquete } from "./entregas.js";

const paquetes = [
    { id: "P1", tiempo: 2000 },
    { id: "P2", tiempo: 1000 },
    { id: "P3", tiempo: 3000 }
];

console.log("Iniciando entregas...\n");

const inicio = Date.now();

const promesas = paquetes.map(p =>
    entregarPaquete(p)
        .then(res => ({ estado: "ok", ...res, fin: Date.now() }))
        .catch(err => ({ estado: "error", ...err, fin: Date.now() }))
);

Promise.all(promesas).then(resultados => {

    // Orden de finalización
    resultados.sort((a, b) => a.fin - b.fin);

    console.log("Orden en que terminaron:\n");

    resultados.forEach((r, i) => {
        if (r.estado === "ok") {
            console.log(`${i + 1}. ${r.id} entregado en ${r.tiempo} segundos`);
        } else {
            console.log(`${i + 1}. ${r.id} falló`);
        }
    });

    console.log("\nResumen:\n");

    resultados.forEach(r => {
        if (r.estado === "ok") {
            console.log(`${r.id}: ${r.tiempo} segundos`);
        } else {
            console.log(`${r.id}: error`);
        }
    });

    const total = (Date.now() - inicio) / 1000;
    console.log(`\nTiempo total: ${total} segundos`);
});

// ejercicio 3
import { validarCorreo, validarDocumento, validarUsuario } from "./validaciones.js";

Promise.allSettled([
    validarCorreo(),
    validarDocumento(),
    validarUsuario()
]).then((res) => {

    const correo = res[0].status === "fulfilled" ? "ok" : "error";
    const documento = res[1].status === "fulfilled" ? "ok" : "error";
    const usuario = res[2].status === "fulfilled" ? "ok" : "error";

    console.log("Correo:", correo);
    console.log("Documento:", documento);
    console.log("Usuario:", usuario);

    if (correo === "ok" && documento === "ok" && usuario === "ok") {
        console.log("Formulario validado");
    } else {
        console.log("Validación fallida");
    }

    const total = (Date.now() - inicio) / 1000;
    console.log("Tiempo total:", total, "segundos");
});
 
// ejercicio 4
import { validarStock, calcularCostos, generarRecomendaciones, enviarFactura } from "./procesos.js";

async function procesarPedido() {
    console.log("Inicio del pedido\n");

    const inicio = Date.now();

    // Paso opcional en paralelo
    const recomendaciones = generarRecomendaciones()
        .then(r => console.log(r));

    try {
        // Obligatorios en orden
        const stock = await validarStock();
        console.log(stock);

        const costos = await calcularCostos();
        console.log(costos);

        // Solo si todo sale bien
        const factura = await enviarFactura();
        console.log(factura);

        console.log("\nPedido completado");

    } catch (error) {
        console.log("\nError:", error);
    }

    const total = (Date.now() - inicio) / 1000;
    console.log("\nTiempo total:", total, "segundos");
}

procesarPedido();

// ejercicio 5}
import { servicioA, servicioB, servicioC, servicioD } from "./servicios.js";

// Parámetros (puedes cambiar fallas a true para probar errores)
const fallaA = false;
const fallaB = false;
const fallaC = false;

console.log("Iniciando integración...\n");

// Ejecutar en paralelo A, B y C
Promise.allSettled([
    servicioA(2000, fallaA),
    servicioB(1500, fallaB),
    servicioC(1000, fallaC)
]).then(async (res) => {

    const finA = Date.now();
    const finB = Date.now();
    const finC = Date.now();

    const A = res[0].status === "fulfilled" ? res[0].value : "error";
    const B = res[1].status === "fulfilled" ? res[1].value : "error";
    const C = res[2].status === "fulfilled" ? res[2].value : "error";

    console.log("Servicio A:", A);
    console.log("Servicio B:", B);
    console.log("Servicio C:", C);

    let D = "no ejecutado";

    // Solo ejecutar D si B y C están bien
    if (B !== "error" && C !== "error") {
        D = await servicioD(B, C, 1200);
        console.log("Servicio D:", D);
    } else {
        console.log("Servicio D: no se pudo ejecutar");
    }

    const total = (Date.now() - inicio) / 1000;

    console.log("\nEstado final:");

    if (A !== "error" && B !== "error" && C !== "error") {
        console.log("Integración exitosa");
    } else {
        console.log("Error en integración");
    }

    console.log("\nTiempo total:", total, "segundos");
});