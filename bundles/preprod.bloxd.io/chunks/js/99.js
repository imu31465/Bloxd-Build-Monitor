export const id = 99;
export const ids = [99];
export const modules = {
  6126: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      reportCarriedGlLossWait: () => pV
    });
    var tV = PV(5684);

    function pV(VV) {
      try {
        (0, tV.e)(VV.message, VV.code, void 0, {}, {})
      } catch (XV) {
        console.warn("Couldn't report the last page's WebGL context wait", XV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);