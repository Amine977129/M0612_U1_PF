
const driver = window.driver.js.driver;

const driverObj = driver({
  showProgress: true,
  animate: true,
  smoothScroll: true,
  allowClose: true,
  overlayOpacity: 0.82,

  nextBtnText: "Següent →",
  prevBtnText: "← Anterior",
  doneBtnText: "Finalitzar ✓",

  steps: [
    {
      element: "#new-task-form",
      popover: {
        title: "✨ Crear una tasca",
        description: "Afegeix una tasca nova amb un títol, una descripció i un estat."
      }
    },
    {
      element: "#board",
      popover: {
        title: "📋 El teu espai de treball",
        description: "Organitza els teus projectes en tres columnes: Per fer, En procés i Completat."
      }
    },
    {
      element: ".task-card",
      popover: {
        title: "🖐️ Moure una tasca",
        description: "Arrossega una targeta d'una columna a una altra per canviar-ne l'estat."
      }
    },
    {
      element: "#done-list",
      popover: {
        title: "🎯 Completar una tasca",
        description: "Arrossega una targeta fins a aquesta columna per marcar-la com a completada.",
        side: "left",
        align: "center"
      }
    }
  ]
});

document.addEventListener("DOMContentLoaded", () => {

  const helpButton = document.getElementById("btn-aide");

  if (helpButton) {
    helpButton.addEventListener("click", () => {
      driverObj.drive();
    });
  }

});
