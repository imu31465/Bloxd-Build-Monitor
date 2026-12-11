export const id = 108;
export const ids = [108];
export const modules = {
  7070: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      reportCarriedGlLossWait: () => rx
    });
    var Kx = Hx(6327);

    function rx(xx) {
      try {
        (0, Kx.e)(xx.message, xx.code, void 0, {}, {})
      } catch (Ex) {
        console.warn("Couldn't report the last page's WebGL context wait", Ex)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);