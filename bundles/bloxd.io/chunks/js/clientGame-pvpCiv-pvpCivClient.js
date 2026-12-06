export const id = 29;
export const ids = [29];
export const modules = {
  42889: (ss, Cs, ts) => {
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
          null !== Ps && "Mesh" === ks.getEntityType(Ps) && "Weaponmaster" === ks.getEntityName(Ps) && ks.openShop(ss, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);