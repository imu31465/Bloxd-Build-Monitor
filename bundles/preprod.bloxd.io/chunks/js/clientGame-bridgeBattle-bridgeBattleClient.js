export const id = 12;
export const ids = [12];
export const modules = {
  64263: (xx, Ex, Hx) => {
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
          Bx && "Mesh" === Kx.getEntityType(Bx) && ("Permanent Upgrades" === Kx.getEntityName(Bx) ? Kx.openShop(xx, !1, "Upgrades") : "Items" === Kx.getEntityName(Bx) ? Kx.openShop(xx, !1, "Items") : "Prestige" === Kx.getEntityName(Bx) && Kx.openShop(xx, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);