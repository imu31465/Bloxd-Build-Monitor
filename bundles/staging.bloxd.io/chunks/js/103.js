export const id = 103;
export const ids = [103];
export const modules = {
  6417: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      reportCarriedGlLossWait: () => as
    });
    var Ps = qs(5745);

    function as(ss) {
      try {
        (0, Ps.e)(ss.message, ss.code, void 0, {}, {})
      } catch (Ms) {
        console.warn("Couldn't report the last page's WebGL context wait", Ms)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);