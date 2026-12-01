export const id = 10;
export const ids = [10];
export const modules = {
  41657: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => rx
    });
    const rx = function(xx, Hx, Ox) {
      let rx;
      return {
        onCreate: xx => {
          rx = xx
        },
        onPlayerAltAction: (xx, Hx, Ox, Kx, hx, cx) => {
          cx && "Mesh" === rx.getEntityType(cx) && ("Permanent Upgrades" === rx.getEntityName(cx) ? rx.openShop(xx, !1, "Upgrades") : "Items" === rx.getEntityName(cx) ? rx.openShop(xx, !1, "Items") : "Prestige" === rx.getEntityName(cx) && rx.openShop(xx, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);