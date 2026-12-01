export const id = 99;
export const ids = [99];
export const modules = {
  5990: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      reportCarriedGlLossWait: () => sr
    });
    var pr = tr(5507);

    function sr(rr) {
      try {
        (0, pr.b)(rr.message, rr.code, void 0, {}, {})
      } catch (Lr) {
        console.warn("Couldn't report the last page's WebGL context wait", Lr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);