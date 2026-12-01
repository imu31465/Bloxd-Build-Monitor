export const id = 99;
export const ids = [99];
export const modules = {
  5983: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      reportCarriedGlLossWait: () => oF
    });
    var HF = pF(5530);

    function oF(FF) {
      try {
        (0, HF.c)(FF.message, FF.code, void 0, {}, {})
      } catch (jF) {
        console.warn("Couldn't report the last page's WebGL context wait", jF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);