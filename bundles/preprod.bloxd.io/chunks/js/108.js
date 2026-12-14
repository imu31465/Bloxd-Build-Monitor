export const id = 108;
export const ids = [108];
export const modules = {
  7159: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      reportCarriedGlLossWait: () => yT
    });
    var dT = NT(6392);

    function yT(TT) {
      try {
        (0, dT.d)(TT.message, TT.code, void 0, {}, {})
      } catch (wT) {
        console.warn("Couldn't report the last page's WebGL context wait", wT)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);