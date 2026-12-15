export const id = 108;
export const ids = [108];
export const modules = {
  7166: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      reportCarriedGlLossWait: () => LO
    });
    var kO = EO(6377);

    function LO(OO) {
      try {
        (0, kO.e)(OO.message, OO.code, void 0, {}, {})
      } catch (yO) {
        console.warn("Couldn't report the last page's WebGL context wait", yO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);