export const id = 103;
export const ids = [103];
export const modules = {
  6339: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      reportCarriedGlLossWait: () => QI
    });
    var WI = sI(5873);

    function QI(II) {
      try {
        (0, WI.d)(II.message, II.code, void 0, {}, {})
      } catch (RI) {
        console.warn("Couldn't report the last page's WebGL context wait", RI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);