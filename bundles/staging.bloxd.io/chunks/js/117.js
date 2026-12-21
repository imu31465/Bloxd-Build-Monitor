export const id = 117;
export const ids = [117];
export const modules = {
  7706: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      reportCarriedGlLossWait: () => Yk
    });
    var rk = jk(6890);

    function Yk(kk) {
      try {
        (0, rk.d)(kk.message, kk.code, void 0, {}, {})
      } catch (Rk) {
        console.warn("Couldn't report the last page's WebGL context wait", Rk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);