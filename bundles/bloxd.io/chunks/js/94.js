export const id = 94;
export const ids = [94];
export const modules = {
  5870: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      reportCarriedGlLossWait: () => Kx
    });
    var rx = Ox(5481);

    function Kx(xx) {
      try {
        (0, rx.c)(xx.message, xx.code, void 0, {}, {})
      } catch (Hx) {
        console.warn("Couldn't report the last page's WebGL context wait", Hx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);