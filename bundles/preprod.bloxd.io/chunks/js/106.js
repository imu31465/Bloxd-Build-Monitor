export const id = 106;
export const ids = [106];
export const modules = {
  7060: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      reportCarriedGlLossWait: () => Rt
    });
    var Lt = ht(6256);

    function Rt(tt) {
      try {
        (0, Lt.c)(tt.message, tt.code, void 0, {}, {})
      } catch (pt) {
        console.warn("Couldn't report the last page's WebGL context wait", pt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);