"use strict";

import { Alumno } from "./alumno.js";
import { Modulo } from "./modulo.js";

export class Curso {
    constructor(nombre, aulaAsignada, numeroModulos, numeroAlumnado) {
        this.nombre = nombre;
        this.aulaAsignada = aulaAsignada;
        this.numeroModulos = numeroModulos;
        this.numeroAlumnado = numeroAlumnado;

        this.alumnado = [];
        this.modulos = {};
    }

    getNombre() {
        return this.nombre;
    }

    getAulaAsignada() {
        return this.aulaAsignada;
    }

    getNumeroModulos() {
        return this.numeroModulos;
    }

    getNumeroAlumnado() {
        return this.numeroAlumnado;
    }

    //Añado un módulo al diccionario así me es más fácil crear el curso y representar "objeto de objetos"
    agregarModulo(clave, modulo) {
        if (typeof clave !== "string" || !clave.trim()) {
            throw new Error("agregarModulo(): la clave debe ser un string no vacío.");
        }
        if (!(modulo instanceof Modulo)) {
            throw new Error("agregarModulo(): el objeto recibido no es de tipo Modulo.");
        }
        if (this.modulos[clave]) {
            throw new Error(`agregarModulo(): ya existe un módulo con clave "${clave}".`);
        }
        this.modulos[clave] = modulo;
    }

    getModulos() {
        return this.modulos;
    }

    // Matricula al alumnado en el curso
    matricularAlumnado(alumno) {
        if (!(alumno instanceof Alumno)) {
            throw new Error("Error: el dato recibido no es de tipo Alumno.");
        }

        const existe = this.alumnado.some((a) => a.getDni() === alumno.getDni());
        if (existe) {
            throw new Error(`Error: ya existe alumnado con DNI ${alumno.getDni()}.`);
        }

        this.alumnado.push(alumno);
    }

    //Media de las medias del alumnado
    obtenerNotaMediaCurso() {
        if (this.alumnado.length === 0) return 0;

        const suma = this.alumnado.reduce((acc, a) => acc + a.getNotaMedia(), 0);
        return suma / this.alumnado.length;
    }

    //Listado por módulo del profe
    mostrarProfesoradoDeModulos() {
        const lineas = [];

        for (const clave in this.modulos) {
            const modulo = this.modulos[clave];
            const profes = modulo.getProfesorado();

            const profesTexto = profes.length
                ? profes.map((p) => `${p.getNombreCompleto()} (${p.getEspecialidad()})`).join(", ")
                : "Sin profesorado asignado";

            lineas.push(`• ${modulo.getNombreModulo()} (${modulo.getHoras()}h): ${profesTexto}`);
        }

        return lineas.join("\n");
    }

    //Ordenación según parámetro
    listadoAlumnado(orden) {
        const copia = [...this.alumnado];

        //Ordenado por nota media
        copia.sort((a, b) => a.getNotaMedia() - b.getNotaMedia());

        if (orden === "desc") {
            copia.reverse();
        }

        return copia;
    }

    // Informe completo, como es una taréa pesado lo hago con async, aunque aquí no es necesario, simulamos una api o un cálculo pesado.
    async generarInformeCompleto() {
        await Promise.resolve();

        const filas = this.alumnado.map((alumno) => {
            const modulosAlumno = alumno.getModulos().map((m) => m.getNombreModulo()).join(", ") || "—";
            const esMayor = alumno.esMayorDeEdad() ? "Sí" : "No";

            return {
                dni: alumno.getDni(),
                nombre: alumno.getNombreCompleto(),
                notaMedia: alumno.getNotaMedia().toFixed(2),
                mayorDeEdad: esMayor,
                modulos: modulosAlumno,
            };
        });

        //Datos del curso y profesorado por módulo
        const datosCurso = {
            nombre: this.nombre,
            aula: this.aulaAsignada,
            numModulos: this.numeroModulos,
            numAlumnado: this.numeroAlumnado,
            notaMediaCurso: this.obtenerNotaMediaCurso().toFixed(2),
        };

        const profesoradoTexto = this.mostrarProfesoradoDeModulos();

        return { datosCurso, profesoradoTexto, filas };
    }
}
