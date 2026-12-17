export const id = 117;
export const ids = [117];
export const modules = {
  7634: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      reportCarriedGlLossWait: () => SO
    });
    var TO = MO(6865);

    function SO(OO) {
      try {
        (0, TO.b)(OO.message, OO.code, void 0, {}, {})
      } catch (DO) {
        console.warn("Couldn't report the last page's WebGL context wait", DO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);