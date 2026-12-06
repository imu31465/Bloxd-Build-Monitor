export const id = 103;
export const ids = [103];
export const modules = {
  6567: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      reportCarriedGlLossWait: () => os
    });
    var ks = ts(5818);

    function os(ss) {
      try {
        (0, ks.b)(ss.message, ss.code, void 0, {}, {})
      } catch (Cs) {
        console.warn("Couldn't report the last page's WebGL context wait", Cs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);