export function validarStock() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.9 ? resolve("Stock OK") : reject("Error en stock");
        }, 1000);
    });
}

export function calcularCostos() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.9 ? resolve("Costos calculados") : reject("Error en costos");
        }, 1500);
    });
}

export function generarRecomendaciones() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Recomendaciones listas");
        }, 2000);
    });
}

export function enviarFactura() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Factura enviada");
        }, 1000);
    });
}