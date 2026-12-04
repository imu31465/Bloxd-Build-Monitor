export const id = 11;
export const ids = [11];
export const modules = {
  42467: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Ps
    });
    const Ps = function(ss, Ms, qs) {
      let Ps;
      return {
        onCreate: ss => {
          Ps = ss
        },
        onPlayerAltAction: (ss, Ms, qs, as, Ys, bs) => {
          bs && "Mesh" === Ps.getEntityType(bs) && ("Permanent Upgrades" === Ps.getEntityName(bs) ? Ps.openShop(ss, !1, "Upgrades") : "Items" === Ps.getEntityName(bs) ? Ps.openShop(ss, !1, "Items") : "Prestige" === Ps.getEntityName(bs) && Ps.openShop(ss, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);