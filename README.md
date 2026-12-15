# Portafolio | Santiago Arboleda Vahos (SantiDev)

Portafolio personal de desarrollo de software. Este repositorio reúne los entregables de los macro-retos y la evolución de la página: primero estructura y estilos (HTML y CSS), ahora lógica con JavaScript.

## Índice

1. [Versión anterior: portafolio en HTML y CSS](#versión-anterior-portafolio-en-html-y-css)
2. [Versión actual: portafolio con JavaScript](#versión-actual-portafolio-con-javascript)
3. [Estructura del proyecto](#estructura-del-proyecto)
4. [Cómo ejecutarlo](#cómo-ejecutarlo)
5. [Contacto](#contacto)

---

## Versión anterior: portafolio en HTML y CSS

Primera entrega del portafolio: una página estática, sin JavaScript, construida con HTML semántico y CSS puro.

### Qué incluía

| Sección | Contenido |
| --- | --- |
| **Header** | Logo `SantiDev.` y navegación principal con anclas a cada sección |
| **Portada (hero)** | Presentación, rol "Desarrollador de Software", botón de contacto y foto de perfil |
| **Sobre mí** | Perfil: egresado de Tecnología en Desarrollo de Software, enfoque backend y áreas de interés (frontend, bases de datos, IA, nube) |
| **Habilidades y tecnologías** | C#, .NET, SQL Server, HTML5, CSS3, Git, GitHub, Entity Framework Core, y habilidades blandas |
| **Proyectos** | API de gestión de películas (C#, .NET, SQL Server, EF Core) y Rueda Libre (HTML5, CSS3, Responsive Design) |
| **Formación académica** | Línea de tiempo: ITM, Riwi y Media Técnica en Desarrollo de Software |
| **Contacto** | Correo, GitHub y LinkedIn |
| **Footer** | Logo, mensaje, enlaces y copyright |

### Decisiones de diseño

- **Mobile-first y responsive** para todos los tamaños de pantalla.
- **Tema oscuro** con variables CSS en `:root` (fondo `#0F0B1A`, primario `#8B5CF6`, secundario `#A78BFA`).
- **Tipografías:** Montserrat para títulos e Inter para textos.
- **Accesibilidad básica:** HTML semántico, `alt` en imágenes, `aria-label` en la navegación y `rel="noopener noreferrer"` en enlaces externos.

### Historial de esa versión

```bash
feat(portfolio): Create header, hero, and about me sections
feat(portfolio): Add technologies, projects, education, and contact sections with mobile-first design
feat(portfolio): Complete responsive design for all screen sizes
fix(email): Link fixed
fix(repos) Links fixed
```

---

## Versión actual: portafolio con JavaScript

**Rama:** `feature/pf-js-setup`

**Objetivo:** conectar JavaScript al portafolio y modelar el perfil profesional con variables de tipos adecuados.

### Qué se agregó

- Archivo `js/main.js`, enlazado en `index.html` con `<script src="js/main.js" defer></script>`.
- Datos del perfil declarados con `const` (fijos) y `let` (que pueden cambiar).
- Verificación del tipo de cada dato con `typeof`.
- Un dato vacío a propósito con `null` (`webSite`).
- Tarjeta de presentación impresa en consola con **un único template literal multilínea**.

### Datos del perfil y sus tipos

| Variable | Declaración | Tipo (`typeof`) |
| --- | --- | --- |
| `name` | `const` | `string` |
| `rol` | `let` | `string` |
| `email` | `let` | `string` |
| `github` | `const` | `string` |
| `linkedIn` | `const` | `string` |
| `experience` | `let` | `number` |
| `age` | `let` | `number` |
| `available` | `let` | `boolean` |
| `webSite` | `const` | `object` (es `null`) |
| `tecnologies` | `let` | `object` (es un array) |

Se cubren 4 tipos distintos: `string`, `number`, `boolean` y `object`.

### Por qué `webSite = null` y no `undefined`

- **`null`** significa "este dato está vacío **a propósito**": todavía no tengo sitio web propio.
- **`undefined`** significa "JavaScript no sabe qué valor tiene": la variable existe, pero nunca se le asignó nada.
- Como la ausencia es intencional, `null` comunica mejor la intención.
- `typeof null` devuelve `"object"`. Es un error histórico del lenguaje que nunca se corrigió, no significa que `null` sea un objeto.
- Lo mismo pasa con los arrays: `typeof []` es `"object"`. Para confirmar que es un array se usa `Array.isArray(tecnologies)`.

### Cómo se probó

1. Abrir `index.html` en el navegador.
2. Abrir las herramientas de desarrollo (`F12`) y entrar a la pestaña **Consola**.
3. Verificar que:
   - El script carga sin errores.
   - Aparece la tarjeta de presentación con cada dato y su tipo entre paréntesis.
   - `webSite` se imprime como `null (object)`.

**Captura de la consola:**

![Consola con la tarjeta de presentación](img/screenshot/week-1/console-screenshot-d1.png)

---

## Estructura del proyecto

```text
portafolio-js/
├── index.html        # Estructura de la página (enlaza CSS y JS)
├── css/
│   └── styles.css    # Estilos, variables y diseño responsive
├── js/
│   └── main.js       # Perfil con variables, typeof y tarjeta en consola
├── img/
│   └── foto-perfil.jpeg
└── README.md
```

## Cómo ejecutarlo

```bash
git clone https://github.com/SantiagoArboleda19/portafolio-js.git
cd portafolio-js
```

Luego abre `index.html` en el navegador (o usa la extensión *Live Server* de VS Code) y revisa la consola con `F12`.

## Contacto

- Correo: santiago.arboledavahos19@gmail.com
- GitHub: [SantiagoArboleda19](https://github.com/SantiagoArboleda19)
- LinkedIn: [Santiago Arboleda Vahos](https://www.linkedin.com/in/santiago-arboleda-vahos-74a112382/)

© 2026 SantiDev
