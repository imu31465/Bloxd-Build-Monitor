export const id = 103;
export const ids = [103];
export const modules = {
  6421: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      reportCarriedGlLossWait: () => sF
    });
    var KF = IF(5702);

    function sF(FF) {
      try {
        (0, KF.b)(FF.message, FF.code, void 0, {}, {})
      } catch (cF) {
        console.warn("Couldn't report the last page's WebGL context wait", cF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);