export const id = 16;
export const ids = [16];
export const modules = {
  41807: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Kx
    });
    const rx = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Kx = function(xx, Hx, Ox) {
        let Kx;
        return {
          onCreate: xx => {
            Kx = xx
          },
          onPlayerAltAction: (xx, Hx, Ox, hx, cx, Jx) => {
            rx.some((xx => xx[0] === Hx && xx[2] === hx)) && Kx.openShop(xx, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);