export const id = 94;
export const ids = [94];
export const modules = {
  5831: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      reportCarriedGlLossWait: () => ws
    });
    var Ts = fs(5439);

    function ws(ss) {
      try {
        (0, Ts.d)(ss.message, ss.code, void 0, {}, {})
      } catch (Qs) {
        console.warn("Couldn't report the last page's WebGL context wait", Qs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);