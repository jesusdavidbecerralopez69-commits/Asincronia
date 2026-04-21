export function procesoAleatorio() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const exito = Math.random() < 0.5;

            if (exito) {
                resolve("Proceso completado con éxito");
            } else {
                reject("Error: el proceso falló");
            }
        }, 2000);
    });
}