const name = "Santiago Arboleda Vahos";

//Void intentionally
//History error

const webSite = null;

let rol = "Software Developer Junior";
let email = "santiago.arboledavahos19@gmail.com";
const github = "https://github.com/SantiagoArboleda19";
const linkedIn = "https://www.linkedin.com/in/santiago-arboleda-vahos-74a112382/";
let experience = 1;
let available = true;
let age = 21;
let tecnologies = ["C#", ".NET", "SQL", "HTML5", "CSS3", "Git", "GitHub", "Entity Framework Core"];

console.log(`
==============================
   TARJETA DE PRESENTACIÓN
==============================
Nombre:      ${name} (${typeof name})
Usuario:     ${webSite} (${typeof webSite})
Rol:         ${rol} (${typeof rol})
Correo:      ${email} (${typeof email})
GitHub:      ${github} (${typeof github})
LinkedIn:    ${linkedIn} (${typeof linkedIn})
Experiencia: ${experience} (${typeof experience})
Disponible:  ${available} (${typeof available})
Edad:        ${age} (${typeof age})
Tecnologías: ${tecnologies.join(", ")} (${typeof tecnologies}) ¿es Array?: ${Array.isArray(tecnologies)}
==============================
`);