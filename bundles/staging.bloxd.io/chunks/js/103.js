export const id = 103;
export const ids = [103];
export const modules = {
  6345: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      reportCarriedGlLossWait: () => aU
    });
    var tU = FU(5907);

    function aU(UU) {
      try {
        (0, tU.b)(UU.message, UU.code, void 0, {}, {})
      } catch (uU) {
        console.warn("Couldn't report the last page's WebGL context wait", uU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);