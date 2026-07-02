const cursos = {
  "Fundamentos de Ciberseguridad": {
    descripcion: "Aprende los conceptos base: amenazas, riesgos, vulnerabilidades, ética y buenas prácticas.",
    lecciones: [
      "Qué es la ciberseguridad",
      "Amenazas, riesgos y vulnerabilidades",
      "Ética y legalidad",
      "Buenas prácticas básicas"
    ]
  },

  "Redes para Seguridad": {
    descripcion: "Domina los fundamentos de red necesarios para entender ataques, defensa y análisis.",
    lecciones: [
      "Direcciones IP",
      "Puertos y servicios",
      "DNS, HTTP y HTTPS",
      "TCP y UDP"
    ]
  },

  "Linux para Pentesting": {
    descripcion: "Aprende a moverte por Linux usando terminal, permisos, usuarios y comandos esenciales.",
    lecciones: [
      "Terminal básica",
      "Archivos y directorios",
      "Permisos en Linux",
      "Usuarios y procesos"
    ]
  }
};

const botones = document.querySelectorAll(".card button");
const detalle = document.getElementById("courseDetail");
const titulo = document.getElementById("courseTitle");
const descripcion = document.getElementById("courseDescription");
const lecciones = document.getElementById("courseLessons");

botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    const card = boton.closest(".card");
    const nombreCurso = card.querySelector("h3").textContent;

    const curso = cursos[nombreCurso];

    if (!curso) {
      titulo.textContent = nombreCurso;
      descripcion.textContent = "Este curso estará disponible próximamente.";
      lecciones.innerHTML = "<li>Contenido en preparación</li>";
    } else {
      titulo.textContent = nombreCurso;
      descripcion.textContent = curso.descripcion;
      lecciones.innerHTML = "";

      curso.lecciones.forEach((leccion) => {
        const item = document.createElement("li");
        item.textContent = leccion;
        lecciones.appendChild(item);
      });
    }

    detalle.classList.add("active");
    detalle.scrollIntoView({ behavior: "smooth" });
  });
});