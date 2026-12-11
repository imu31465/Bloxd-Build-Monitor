export const id = 19;
export const ids = [19];
export const modules = {
  64481: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => rx
    });
    const Kx = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      rx = function(xx, Ex, Hx) {
        let rx;
        return {
          onCreate: xx => {
            rx = xx
          },
          onPlayerAltAction: (xx, Ex, Hx, vx, Bx, ox) => {
            Kx.some((xx => xx[0] === Ex && xx[2] === vx)) && rx.openShop(xx, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);