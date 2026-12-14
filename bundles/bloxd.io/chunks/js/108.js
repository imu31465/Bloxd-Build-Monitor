export const id = 108;
export const ids = [108];
export const modules = {
  7324: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      reportCarriedGlLossWait: () => Tp
    });
    var Zp = gp(6567);

    function Tp(pp) {
      try {
        (0, Zp.e)(pp.message, pp.code, void 0, {}, {})
      } catch (op) {
        console.warn("Couldn't report the last page's WebGL context wait", op)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);