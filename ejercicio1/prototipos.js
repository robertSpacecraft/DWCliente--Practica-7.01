"use strict";

document.addEventListener("DOMContentLoaded", () => {

    String.prototype.repetir = function (veces) {

        //Compruebo quel el tipo de dato es numérico
        if (typeof veces !== "number" || Number.isNaN(veces) || !Number.isInteger(veces)) {
            throw new Error(
                `Error: El tipo de dato no es numérico, es:  "${veces}" (tipo ${typeof veces}).`
            );
        }

        //Para verificar que no es negativo
        if (veces < 0) {
            throw new Error(
                `Error: El número no puede ser negativo: El número introducido por el usuario es: ${veces}).`
            );
        }


        let resultado = "";
        for (let i = 0; i < veces; i++) {
            resultado += this;
        }
        return resultado;
    };

    //Ejemplos
    console.log("Ejemplo correcto:");
    console.log("Esto se repite 3 veces ".repetir(3));

    console.log("Ejemplo con 0 que devolverá una cadena vacía:");
    console.log("Hola".repetir(0));

    //Ejemplos de error
    try {
        console.log("Esto falla por tipo de dato string en lugar de number:");
        console.log("Hola".repetir("3"));
    } catch (error) {
        console.error(error.message);
    }

    try {
        console.log("Esto también falla falla por número negativo:");
        console.log("Hola".repetir(-2));
    } catch (error) {
        console.error(error.message);
    }
});
