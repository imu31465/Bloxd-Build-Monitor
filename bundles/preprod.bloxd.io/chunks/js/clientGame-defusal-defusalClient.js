export const id = 20;
export const ids = [20];
export const modules = {
  64484: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => Kx
    });
    const Kx = function(xx, Ex, Hx) {
      let Kx;
      return {
        onCreate: xx => {
          Kx = xx
        },
        onPlayerAltAction: (xx, Ex, Hx, rx, vx, Bx) => {
          Bx && "Mesh" === Kx.getEntityType(Bx) && Kx.openShop(xx, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);