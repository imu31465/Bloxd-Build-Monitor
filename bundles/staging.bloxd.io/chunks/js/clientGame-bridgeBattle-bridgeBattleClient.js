export const id = 11;
export const ids = [11];
export const modules = {
  43103: (xx, px, gx) => {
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
          bx && "Mesh" === Zx.getEntityType(bx) && ("Permanent Upgrades" === Zx.getEntityName(bx) ? Zx.openShop(xx, !1, "Upgrades") : "Items" === Zx.getEntityName(bx) ? Zx.openShop(xx, !1, "Items") : "Prestige" === Zx.getEntityName(bx) && Zx.openShop(xx, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);