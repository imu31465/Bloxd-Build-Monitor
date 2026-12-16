export const id = 116;
export const ids = [116];
export const modules = {
  7747: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      reportCarriedGlLossWait: () => rI
    });
    var pI = iI(6924);

    function rI(II) {
      try {
        (0, pI.d)(II.message, II.code, void 0, {}, {})
      } catch (JI) {
        console.warn("Couldn't report the last page's WebGL context wait", JI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);