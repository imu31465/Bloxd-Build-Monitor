export const id = 29;
export const ids = [29];
export const modules = {
  42816: (ss, Ms, qs) => {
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
          null !== bs && "Mesh" === Ps.getEntityType(bs) && "Weaponmaster" === Ps.getEntityName(bs) && Ps.openShop(ss, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);