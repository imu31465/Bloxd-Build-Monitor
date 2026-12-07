export const id = 19;
export const ids = [19];
export const modules = {
  43268: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Zx
    });
    const Zx = function(xx, px, gx) {
      let Zx;
      return {
        onCreate: xx => {
          Zx = xx
        },
        onPlayerAltAction: (xx, px, gx, Px, Ux, bx) => {
          bx && "Mesh" === Zx.getEntityType(bx) && Zx.openShop(xx, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);