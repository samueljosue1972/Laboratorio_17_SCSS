# Laboratorio_17_Materialize_mgp
# Reporte - Laboratorio 17: Materialize

**Curso:** Hojas de Estilo en Cascada  
**Semestre:** 2026-I  
**Profesor:** Ing. Omar David Machuca Ñuflo  
**Alumno:** Marco Antonio Guerra Picon  
**Repositorio:** Laboratorio_17_Materialize_mgp  
**Fecha de inicio:** 15/07/2026  

---

## 1. Estructura del proyecto
Laboratorio_17_Materialize_mgp/
├── index.html → Estructura HTML de la landing page
├── estilos.css → Personalización CSS propia
├── script.js → Inicialización de componentes Materialize
├── reporte_materialize.md → Documentación técnica
└── img/ → Recursos gráficos (opcional)

---

## 2. Actividad 2: Integración de Materialize vía CDN

### Archivos vinculados y su función

| Archivo | Función |
|---------|---------|
| Material Icons | Provee los íconos visuales (persona, email, menú, etc.) |
| Materialize CSS | Framework base con grilla, componentes y utilidades |
| Materialize JS | Habilita componentes interactivos (sidenav, modales) |
| estilos.css | Personalización propia sin romper la base |

---

## 3. Actividad 3: Construir una landing page base con contenedor y hero

### Clases Materialize utilizadas en esta actividad

| Clase | Tipo | Función |
|-------|------|---------|
| `container` | Componente | Centra el contenido con márgenes laterales |
| `section` | Utilidad | Agrega espaciado vertical |
| `row` | Componente | Agrupa columnas |
| `col s12 m6 l6` | Grilla | Columna responsiva (12 en móvil, 6 en tablet, 6 en desktop) |
| `valign-wrapper` | Utilidad | Alinea verticalmente el contenido |
| `badge` | Componente | Etiqueta pequeña (Semana 17) |
| `flow-text` | Utilidad | Texto que se ajusta al tamaño de pantalla |
| `btn` | Componente | Botón con estilo Materialize |
| `btn-flat` | Componente | Botón plano sin fondo |
| `card-panel` | Componente | Tarjeta con contenido |
| `z-depth-2` | Utilidad | Sombra de elevación |
| `waves-effect` | Utilidad | Efecto de onda al hacer clic |

---

## 4. Actividad 4: Aplicar el sistema de grilla de Materialize

### Clases de grilla utilizadas

| Clase | Comportamiento |
|-------|----------------|
| `s12` | Móvil: ocupa 12 columnas (ancho completo) |
| `m6` | Tablet: ocupa 6 columnas (mitad) |
| `l4` | Desktop: ocupa 4 columnas (tercio) |
| `card` | Tarjeta con estilo Materialize |
| `hoverable` | Efecto de elevación al pasar el mouse |

---

## 5. Actividad 5: Componentes Materialize (navbar, sidenav, cards y botones)

### Componentes utilizados

| Componente | Clase | Función |
|------------|-------|---------|
| Navbar | `nav`, `nav-wrapper`, `brand-logo` | Barra de navegación superior fija |
| Sidenav | `sidenav`, `sidenav-trigger` | Menú lateral para dispositivos móviles |
| Icono menú | `material-icons` | Ícono de hamburguesa (menu) |
| Lista de enlaces | `right`, `hide-on-med-and-down` | Menú visible solo en pantallas grandes |
| Botón trigger | `sidenav-trigger` | Activa el menú lateral en móvil |

### Inicialización JavaScript

El componente **sidenav** requiere inicialización con Materialize JS (este código se coloca en el archivo `script.js` siguiendo buenas prácticas):

```javascript
document.addEventListener('DOMContentLoaded', function() {
  var elems = document.querySelectorAll('.sidenav');
  var instances = M.Sidenav.init(elems, {
    closeOnClick: true
  });
  
  // Forzar cierre al hacer clic en enlaces
  var sidenavLinks = document.querySelectorAll('.sidenav a');
  sidenavLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      instances.forEach(function(instance) {
        instance.close();
      });
    });
  });
  
  // Inicializar textareas para auto-expansión
  M.textareaAutoExpand(document.querySelectorAll('.materialize-textarea'));
});
## 6. Actividad 6: Crear una sección de usos y aplicaciones

### Descripción
Se agregó una sección con cuatro casos de uso reales de Materialize: Landing page, Panel admin, Formulario web y Prototipo rápido.

### Clases utilizadas en esta actividad
- `center-align`: Alinea el texto y los íconos al centro.
- `card` y `card-content`: Estructura nativa de tarjeta de Materialize.
- `hoverable`: Efecto de elevación nativo al pasar el mouse.
- `material-icons large`: Íconos visuales de mayor tamaño.
- `col s12 m6 l3`: Grilla responsiva (1 columna en móvil, 2 en tablet, 4 en desktop).

### Corrección de simetría
Se cambió la estructura de `card-panel` a `card hoverable` (igual que en la sección de Componentes) para aprovechar el comportamiento nativo de Materialize, manteniendo la simetría y la animación sin necesidad de usar CSS personalizado todavía.

---

## 7. Actividad 7: Implementar un formulario con clases Materialize

### Descripción
Se agregó una sección de formulario de contacto debajo de las aplicaciones, utilizando la grilla para centrarlo en la pantalla.

### Clases utilizadas en esta actividad
- `input-field`: Organiza los campos, etiquetas y animaciones de Materialize.
- `prefix`: Agrega íconos a la izquierda de los inputs.
- `validate`: Habilita la validación visual de los campos.
- `materialize-textarea`: Ajusta el área de texto al estilo del framework.
- `offset-l2`: Desplaza la columna 2 espacios a la derecha en pantallas grandes para centrarla.

---

## 8. Actividad 8: Personalizar Materialize sin romper su base

### Descripción
Se utilizó el archivo `estilos.css` para aplicar una identidad visual propia (colores, bordes redondeados, tipografía) sin modificar los archivos CDN de Materialize.

### Personalizaciones aplicadas
- **Variables CSS (`:root`):** Se definieron colores institucionales para mantener consistencia.
- **Fondo y color de texto:** Se aplicó un fondo gris claro a todo el `body`.
- **Bordes redondeados:** Se aplicó `border-radius: 18px` a las tarjetas y `999px` a los botones.
- **Tipografía:** Se quitó la transformación a mayúsculas de los botones y se aumentó el peso de la fuente en el logo y títulos de aplicaciones.
- **Flexbox:** Se usó `display: flex` en `.hero-actions` para separar los botones del hero de forma ordenada.

---

## 9. Actividad 9: Comparar Materialize con CSS propio

### Descripción
Se creó una sección de comparación mostrando lado a lado una tarjeta hecha con clases de Materialize y otra hecha con CSS personalizado (`.tarjeta-propia`).

### Comparación realizada
- **Materialize:** Requiere menos código inicial, mantiene coherencia visual automática y es más rápido de implementar.
- **CSS propio:** Permite control total sobre cada detalle (bordes, sombras exactas, espaciados) sin depender de las reglas del framework.

### Conclusión técnica
Conviene usar Materialize para estructuras estándar (navbars, grillas, formularios) y CSS propio para detalles visuales únicos o componentes muy específicos que el framework no cubre bien.

---

## 10. Actividad 10: Reporte técnico de Materialize

### Evidencia de interfaz
- Captura 1: [Adjuntar captura de la landing en vista amplia]
- Captura 2: [Adjuntar captura de la vista responsiva / móvil]
- Captura 3: [Adjuntar captura del formulario o navbar móvil]

### Clases Materialize utilizadas
- **Grilla:** `container`, `row`, `col s12 m6 l6`, `col s12 m6 l4`, `col s12 m6 l3`, `offset-l2`.
- **Componentes:** `nav`, `sidenav`, `card`, `card-panel`, `btn`, `badge`, `input-field`.
- **Utilidades:** `center-align`, `red-text`, `text-darken-2`, `z-depth-2`, `hoverable`, `hide-on-med-and-down`, `flow-text`.
- **Formularios:** `input-field`, `prefix`, `validate`, `materialize-textarea`.
- **Iconos:** `material-icons` (menu, web, dashboard, description, flash_on, person, email, message, send).
- **Inicialización JS:** `M.Sidenav.init()` con `closeOnClick: true`.
- **Personalizaciones en estilos.css:** Variables CSS (`:root`), bordes redondeados en cards y botones, fondo del body.

### Ventajas identificadas
- **Rapidez:** Construimos navbar, sidenav y formulario con pocas líneas de HTML.
- **Diseño responsivo:** Las columnas se adaptaron solas al cambiar el tamaño de pantalla.
- **Consistencia visual:** Todos los componentes mantienen el estilo Material Design.

### Riesgos o limitaciones
- **Apariencia genérica:** Sin `estilos.css`, la página se vería igual a cualquier otra.
- **Dependencia:** Si falla el CDN, la página pierde sus estilos.

### Decisión técnica
**¿Materialize conviene para esta landing?** Sí.
**Motivo:** Permite estructurar una interfaz responsiva y coherente en muy poco tiempo, ideal para prototipos o landing pages.
**Riesgo que se debe controlar:** La personalización mediante `estilos.css` para evitar que se vea genérica.
**Aplicación en una página web real:** Se usaría para maquetar rápidamente la estructura base y luego se aplicaría el diseño corporativo propio encima.