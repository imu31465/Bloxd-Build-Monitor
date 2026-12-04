export const id = 103;
export const ids = [103];
export const modules = {
  6510: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      reportCarriedGlLossWait: () => Bs
    });
    var fs = xs(5779);

    function Bs(ss) {
      try {
        (0, fs.e)(ss.message, ss.code, void 0, {}, {})
      } catch (ds) {
        console.warn("Couldn't report the last page's WebGL context wait", ds)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);