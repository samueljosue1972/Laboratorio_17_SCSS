/* script.js - Inicialización de componentes Materialize */

document.addEventListener('DOMContentLoaded', function() {
  
  // 1. Inicializar el menú lateral (Sidenav)
  var elemsSidenav = document.querySelectorAll('.sidenav');
  var instancesSidenav = M.Sidenav.init(elemsSidenav, {
    closeOnClick: true
  });
  
  // 2. Mejora de UX: Forzar el cierre del menú al hacer clic en un enlace
  var sidenavLinks = document.querySelectorAll('.sidenav a');
  sidenavLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      instancesSidenav.forEach(function(instance) {
        instance.close();
      });
    });
  });

  // 3. Inicializar Textareas para que crezcan automáticamente al escribir
  var elemsTextarea = document.querySelectorAll('.materialize-textarea');
  M.textareaAutoExpand(elemsTextarea);
  
});