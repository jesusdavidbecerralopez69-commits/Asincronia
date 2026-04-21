export function validarCorreo() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.8 ? resolve("ok") : reject("error");
        }, 2000);
    });
}

export function validarDocumento() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.8 ? resolve("ok") : reject("error");
        }, 1500);
    });
}

export function validarUsuario() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.8 ? resolve("ok") : reject("error");
        }, 1000);
    });
}