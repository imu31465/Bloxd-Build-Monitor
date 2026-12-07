export const id = 18;
export const ids = [18];
export const modules = {
  43264: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Px
    });
    const Zx = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Px = function(xx, px, gx) {
        let Px;
        return {
          onCreate: xx => {
            Px = xx
          },
          onPlayerAltAction: (xx, px, gx, Ux, bx, Fx) => {
            Zx.some((xx => xx[0] === px && xx[2] === Ux)) && Px.openShop(xx, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);