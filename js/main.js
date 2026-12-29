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

const hour = 2;

if (hour < 0 || hour > 23) console.warn("Ingrese una hora válida");
else if (hour >= 5 && hour <= 11) console.log("Buenos días");
else if (hour >= 12 && hour <= 18) console.log("Buenas tardes");
else console.log("Buenas noches");

console.log(available ? "Estoy disponible para nuevos proyectos" : "No estoy disponible para nuevos proyectos");

const contactName = "Pepito Perez";
const contactEmail = "pepito.perez19@gmail.com";
const contactMessage = "Hola mi nombre es pepito perez y estoy interesado en contratar tus servicios";

let messageError = "";

if (!contactName.trim()) messageError += "El nombre no puede estar vacío\n"

let arrobaIndex = contactEmail.lastIndexOf("@") 

let arrobaCounter = 0;
let pointCounter = 0;

for (let i = 0; i < contactEmail.length; i++) {
   if (contactEmail[i] === "@")arrobaCounter++ 
   if (contactEmail[i] === "." && i > arrobaIndex)pointCounter++ 
}

if (arrobaCounter !== 1) messageError += "Cantidad de '@' incorrecta\n";
if (pointCounter < 1) messageError += "Cantidad de '.' después de '@' incorrecta\n";

if (contactMessage.trim().length < 20) messageError += "El mensaje debe tener al menos 20 caracteres\n";

messageError ? console.error(messageError += "Ingresa la información de nuevo") : console.info("Información registrada con éxito. En breves me estaré comunicando con usted. Gracias.");