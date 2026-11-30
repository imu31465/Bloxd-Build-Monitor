export const id = 94;
export const ids = [94];
export const modules = {
  5829: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      reportCarriedGlLossWait: () => aC
    });
    var oC = lC(5442);

    function aC(CC) {
      try {
        (0, oC.c)(CC.message, CC.code, void 0, {}, {})
      } catch (DC) {
        console.warn("Couldn't report the last page's WebGL context wait", DC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);