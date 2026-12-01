export const id = 99;
export const ids = [99];
export const modules = {
  5837: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      reportCarriedGlLossWait: () => fe
    });
    var Be = Pe(5371);

    function fe(ee) {
      try {
        (0, Be.b)(ee.message, ee.code, void 0, {}, {})
      } catch (Me) {
        console.warn("Couldn't report the last page's WebGL context wait", Me)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);