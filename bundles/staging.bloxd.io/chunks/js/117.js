export const id = 117;
export const ids = [117];
export const modules = {
  7874: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      reportCarriedGlLossWait: () => FU
    });
    var nU = eU(7032);

    function FU(UU) {
      try {
        (0, nU.d)(UU.message, UU.code, void 0, {}, {})
      } catch (jU) {
        console.warn("Couldn't report the last page's WebGL context wait", jU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);