export const id = 16;
export const ids = [16];
export const modules = {
  43144: (xx, px, gx) => {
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
          bx && "Mesh" === Zx.getEntityType(bx) && "Quartermaster" === Zx.getEntityName(bx) && Zx.openShop(xx, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);