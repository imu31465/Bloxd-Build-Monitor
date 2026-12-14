export const id = 30;
export const ids = [30];
export const modules = {
  65891: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Zp
    });
    const Zp = function(pp, op, gp) {
      let Zp;
      return {
        onCreate: pp => {
          Zp = pp
        },
        onPlayerAltAction: (pp, op, gp, Tp, zp, Op) => {
          null !== Op && "Mesh" === Zp.getEntityType(Op) && "Weaponmaster" === Zp.getEntityName(Op) && Zp.openShop(pp, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);