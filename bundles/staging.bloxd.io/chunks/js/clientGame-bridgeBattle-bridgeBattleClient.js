export const id = 11;
export const ids = [11];
export const modules = {
  42540: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => ks
    });
    const ks = function(ss, Cs, ts) {
      let ks;
      return {
        onCreate: ss => {
          ks = ss
        },
        onPlayerAltAction: (ss, Cs, ts, os, Es, Ps) => {
          Ps && "Mesh" === ks.getEntityType(Ps) && ("Permanent Upgrades" === ks.getEntityName(Ps) ? ks.openShop(ss, !1, "Upgrades") : "Items" === ks.getEntityName(Ps) ? ks.openShop(ss, !1, "Items") : "Prestige" === ks.getEntityName(Ps) && ks.openShop(ss, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);