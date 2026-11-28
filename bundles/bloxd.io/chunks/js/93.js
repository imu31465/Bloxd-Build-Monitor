export const id = 93;
export const ids = [93];
export const modules = {
  5590: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      reportCarriedGlLossWait: () => sJ
    });
    var eJ = cJ(5190);

    function sJ(JJ) {
      try {
        (0, eJ.b)(JJ.message, JJ.code, void 0, {}, {})
      } catch (ZJ) {
        console.warn("Couldn't report the last page's WebGL context wait", ZJ)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);