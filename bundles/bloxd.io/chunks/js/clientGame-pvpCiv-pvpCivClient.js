export const id = 29;
export const ids = [29];
export const modules = {
  43471: (xx, px, gx) => {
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
          null !== bx && "Mesh" === Zx.getEntityType(bx) && "Weaponmaster" === Zx.getEntityName(bx) && Zx.openShop(xx, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);