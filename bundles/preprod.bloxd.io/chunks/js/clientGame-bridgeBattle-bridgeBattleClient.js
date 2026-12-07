export const id = 11;
export const ids = [11];
export const modules = {
  43055: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Yb
    });
    const Yb = function(bb, Lb, Qb) {
      let Yb;
      return {
        onCreate: bb => {
          Yb = bb
        },
        onPlayerAltAction: (bb, Lb, Qb, Vb, Hb, Sb) => {
          Sb && "Mesh" === Yb.getEntityType(Sb) && ("Permanent Upgrades" === Yb.getEntityName(Sb) ? Yb.openShop(bb, !1, "Upgrades") : "Items" === Yb.getEntityName(Sb) ? Yb.openShop(bb, !1, "Items") : "Prestige" === Yb.getEntityName(Sb) && Yb.openShop(bb, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);