export function esperarResultado() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Resultado listo después de 2 segundos");
        }, 2000);
    });
}