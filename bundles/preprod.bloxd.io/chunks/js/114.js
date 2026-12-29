export const id = 114;
export const ids = [114];
export const modules = {
  8500: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      reportCarriedGlLossWait: () => Sk
    });
    var Xk = Ck(7571);

    function Sk(kk) {
      try {
        (0, Xk.c)(kk.message, kk.code, void 0, {}, {})
      } catch (ek) {
        console.warn("Couldn't report the last page's WebGL context wait", ek)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);