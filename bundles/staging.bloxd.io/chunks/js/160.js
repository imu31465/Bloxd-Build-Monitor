export const id = 160;
export const ids = [160];
export const modules = {
  8002: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      encodeBinaryMessageWithMetricsCookies: () => Kx
    });
    var rx = Ox(2760);

    function Kx(xx) {
      return rx.n.toBuffer(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);