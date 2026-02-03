"use strict";

import { Curso } from "./modules/curso.js";
import { Alumno } from "./modules/alumno.js";
import { Modulo } from "./modules/modulo.js";
import { Profesor } from "./modules/profesor.js";

document.addEventListener("DOMContentLoaded", async () => {
    const app = document.querySelector("#app");

    //El panel visual en el DOM
    const crearPanel = (titulo) => {
        const panel = document.createElement("div");
        panel.className = "panel";

        const h2 = document.createElement("h2");
        h2.className = "titulo";
        h2.textContent = titulo;

        panel.appendChild(h2);
        app.appendChild(panel);

        return panel;
    };

    //Para los avisos
    const crearAviso = (texto) => {
        const p = document.createElement("p");
        p.className = "aviso";
        p.textContent = texto;
        return p;
    };

    //Creo  el curso
    const curso = new Curso("DAW 2", "Aula 2B", 3, 4);

    //Creo los profesores
    const prof1 = new Profesor("11111111A", "Jorge", "Zafrilla", "JavaScript");
    const prof2 = new Profesor("22222222B", "Miguel Ángel", "Tomás", "Bases de Datos");
    const prof3 = new Profesor("33333333C", "Ana", "Martínez", "AWS");

    //Creo los módulos
    const moduloDwc = new Modulo("Desarrollo Web en Entorno Cliente", 180);
    const moduloBd = new Modulo("Bases de Datos", 160);
    const moduloDiw = new Modulo("Amazon Web Services", 140);

    //Asigno los profes a los módulos
    moduloDwc.agregarProfesor(prof1);
    moduloBd.agregarProfesor(prof2);
    moduloDiw.agregarProfesor(prof3);

    //Guardo los módulos en el curso como "objeto de objetos" (diccionario)
    curso.agregarModulo("DWC", moduloDwc);
    curso.agregarModulo("BD", moduloBd);
    curso.agregarModulo("DIW", moduloDiw);

    //Creo a los alumnos
    const alumno1 = new Alumno("44444444D", "Roberto", "Amorós", new Date(1984, 5, 10), 7.2);
    const alumno2 = new Alumno("55555555E", "Aarón", "García", new Date(2008, 2, 3), 6.4);
    const alumno3 = new Alumno("66666666F", "Javi", "Navarro", new Date(2001, 10, 22), 8.1);
    const alumno4 = new Alumno("77777777G", "María", "Hernández", new Date(2006, 8, 15), 9.0);

    //Matriculo a los alumnos en módulos
    alumno1.matricularEnModulo(moduloDwc);
    alumno1.matricularEnModulo(moduloDiw);

    alumno2.matricularEnModulo(moduloDwc);

    alumno3.matricularEnModulo(moduloBd);
    alumno3.matricularEnModulo(moduloDwc);

    alumno4.matricularEnModulo(moduloDiw);
    alumno4.matricularEnModulo(moduloBd);

    //Matriculo a los alumnos en el curso
    curso.matricularAlumnado(alumno1);
    curso.matricularAlumnado(alumno2);
    curso.matricularAlumnado(alumno3);
    curso.matricularAlumnado(alumno4);


    //Panel 1: de datos del curso
    const panelCurso = crearPanel("Datos del curso");
    panelCurso.appendChild(crearAviso("A continuación se muestra el informe"));

    //Genero el informe completo
    const informe = await curso.generarInformeCompleto();

    const ulDatos = document.createElement("ul");
    ulDatos.innerHTML = `
    <li><strong>Nombre:</strong> ${informe.datosCurso.nombre}</li>
    <li><strong>Aula:</strong> ${informe.datosCurso.aula}</li>
    <li><strong>Nº módulos (plan):</strong> ${informe.datosCurso.numModulos}</li>
    <li><strong>Nº alumnado (plan):</strong> ${informe.datosCurso.numAlumnado}</li>
    <li><strong>Nota media del curso:</strong> <span class="ok">${informe.datosCurso.notaMediaCurso}</span></li>`;
    panelCurso.appendChild(ulDatos);

    //Panel 2: profesores por módulo
    const panelProfesorado = crearPanel("Profesorado por módulos");
    const pre = document.createElement("pre");
    pre.textContent = informe.profesoradoTexto;
    panelProfesorado.appendChild(pre);

    // Panel 3: Listado de alumnos
    const panelListados = crearPanel("Listados de alumnado");

    const btnAsc = document.createElement("button");
    btnAsc.textContent = "Orden ascendente (por nota)";
    const btnDesc = document.createElement("button");
    btnDesc.textContent = "Orden descendente (por nota)";
    btnDesc.style.marginLeft = "8px";

    panelListados.appendChild(btnAsc);
    panelListados.appendChild(btnDesc);

    const contenedorListado = document.createElement("div");
    panelListados.appendChild(contenedorListado);

    const pintarListado = (orden) => {
        contenedorListado.innerHTML = "";

        const lista = document.createElement("ol");
        const alumnadoOrdenado = curso.listadoAlumnado(orden);

        alumnadoOrdenado.forEach((a) => {
            const li = document.createElement("li");
            li.textContent = `${a.getNombreCompleto()} — Nota: ${a.getNotaMedia().toFixed(2)} — Mayor de edad: ${a.esMayorDeEdad() ? "Sí" : "No"
                }`;
            lista.appendChild(li);
        });

        contenedorListado.appendChild(lista);
    };

    //Eventos
    btnAsc.addEventListener("click", () => pintarListado("asc"), false);
    btnDesc.addEventListener("click", () => pintarListado("desc"), false);

    //Por defecto dejo ascendente
    pintarListado("asc");

    // Panel 4: Informe completo en tabla
    const panelInforme = crearPanel("Informe completo");
    panelInforme.appendChild(crearAviso("A continuación se muestra el informe completo en formato tabla."));

    const tabla = document.createElement("table");
    tabla.innerHTML = `
    <thead>
      <tr>
        <th>DNI</th>
        <th>Nombre</th>
        <th>Nota media</th>
        <th>Mayor de edad</th>
        <th>Módulos matriculados</th>
      </tr>
    </thead>
  `;

    const tbody = document.createElement("tbody");

    informe.filas.forEach((fila) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${fila.dni}</td>
      <td>${fila.nombre}</td>
      <td>${fila.notaMedia}</td>
      <td>${fila.mayorDeEdad}</td>
      <td>${fila.modulos}</td>
    `;
        tbody.appendChild(tr);
    });

    tabla.appendChild(tbody);
    panelInforme.appendChild(tabla);

    alumno2.setNotaMedia(7.0);
});
