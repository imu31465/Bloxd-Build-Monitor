export const id = 117;
export const ids = [117];
export const modules = {
  7740: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      reportCarriedGlLossWait: () => qe
    });
    var Me = Ne(6906);

    function qe(ee) {
      try {
        (0, Me.b)(ee.message, ee.code, void 0, {}, {})
      } catch (Pe) {
        console.warn("Couldn't report the last page's WebGL context wait", Pe)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);