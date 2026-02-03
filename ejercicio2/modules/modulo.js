"use strict";

import { Profesor } from "./profesor.js";

export class Modulo {
    constructor(nombreModulo, horas) {
        this.nombreModulo = nombreModulo;
        this.horas = horas;
        this.profesorado = [];
    }

    getNombreModulo() {
        return this.nombreModulo;
    }

    getHoras() {
        return this.horas;
    }

    getProfesorado() {
        return this.profesorado;
    }

    agregarProfesor(profesor) {
        if (!(profesor instanceof Profesor)) {
            throw new Error("Error: el objeto recibido no es de tipo Profesor.");
        }

        const existe = this.profesorado.some((p) => p.getDni() === profesor.getDni());
        if (existe) {
            throw new Error(`Error: el profesor con DNI ${profesor.getDni()} ya está en el módulo.`);
        }

        this.profesorado.push(profesor);
    }
}
