export const id = 106;
export const ids = [106];
export const modules = {
  6763: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      reportCarriedGlLossWait: () => Me
    });
    var le = je(5973);

    function Me(ee) {
      try {
        (0, le.e)(ee.message, ee.code, void 0, {}, {})
      } catch (Qe) {
        console.warn("Couldn't report the last page's WebGL context wait", Qe)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);