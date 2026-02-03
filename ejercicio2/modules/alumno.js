"use strict";

import { Modulo } from "./modulo.js";

export class Alumno {
    constructor(dni, nombre, apellidos, fechaNacimiento, notaMedia) {
        this.dni = dni;
        this.nombre = nombre;
        this.apellidos = apellidos;

        //Guardo fechaNacimiento como Date para poder calcular edad.
        if (!(fechaNacimiento instanceof Date)) {
            throw new Error("La fecha debe ser un objeto de tipo: Date.");
        }
        this.fechaNacimiento = fechaNacimiento;

        this.notaMedia = 0;
        this.setNotaMedia(notaMedia);

        this.modulos = [];
    }

    getDni() {
        return this.dni;
    }

    getNombreCompleto() {
        return `${this.nombre} ${this.apellidos}`;
    }

    getFechaNacimiento() {
        return this.fechaNacimiento;
    }

    //Valido que sea numérico y que esté entre 0 y 10
    setNotaMedia(notaMedia) {
        if (typeof notaMedia !== "number" || Number.isNaN(notaMedia) || notaMedia < 0 || notaMedia > 10) {
            throw new Error("Error: la nota media debe ser un número entre 0 y 10.");
        }
        this.notaMedia = notaMedia;
    }

    getNotaMedia() {
        return this.notaMedia;
    }

    //Cálculo los años comparando fechas
    esMayorDeEdad() {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();

        const mes = hoy.getMonth() - this.fechaNacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < this.fechaNacimiento.getDate())) {
            edad--;
        }

        return edad >= 18;
    }

    //Matriculo comprobando el tipo y si ya está en el módulo
    matricularEnModulo(modulo) {
        if (!(modulo instanceof Modulo)) {
            throw new Error("Error: el dato recibido no es de tipo Modulo.");
        }

        const existe = this.modulos.some((m) => m.getNombreModulo() === modulo.getNombreModulo());
        if (existe) {
            throw new Error(`Error: el alumno ya está matriculado en ${modulo.getNombreModulo()}.`);
        }

        this.modulos.push(modulo);
    }

    getModulos() {
        return this.modulos;
    }
}
