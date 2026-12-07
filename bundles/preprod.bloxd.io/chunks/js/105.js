export const id = 105;
export const ids = [105];
export const modules = {
  6732: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      reportCarriedGlLossWait: () => Vb
    });
    var Yb = Qb(5951);

    function Vb(bb) {
      try {
        (0, Yb.e)(bb.message, bb.code, void 0, {}, {})
      } catch (Lb) {
        console.warn("Couldn't report the last page's WebGL context wait", Lb)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);