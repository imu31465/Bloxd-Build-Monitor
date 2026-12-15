export const id = 111;
export const ids = [111];
export const modules = {
  7430: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      reportCarriedGlLossWait: () => sD
    });
    var kD = FD(6637);

    function sD(DD) {
      try {
        (0, kD.e)(DD.message, DD.code, void 0, {}, {})
      } catch (JD) {
        console.warn("Couldn't report the last page's WebGL context wait", JD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);