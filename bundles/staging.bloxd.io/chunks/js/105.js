export const id = 105;
export const ids = [105];
export const modules = {
  6726: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      reportCarriedGlLossWait: () => Px
    });
    var Zx = gx(5952);

    function Px(xx) {
      try {
        (0, Zx.e)(xx.message, xx.code, void 0, {}, {})
      } catch (px) {
        console.warn("Couldn't report the last page's WebGL context wait", px)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);