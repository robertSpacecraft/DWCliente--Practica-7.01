"use strict";

export class Profesor {
    constructor(dni, nombre, apellidos, especialidad) {
        this.dni = dni;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.especialidad = especialidad;
    }

    getDni() {
        return this.dni;
    }

    getNombreCompleto() {
        return `${this.nombre} ${this.apellidos}`;
    }

    getEspecialidad() {
        return this.especialidad;
    }
}
