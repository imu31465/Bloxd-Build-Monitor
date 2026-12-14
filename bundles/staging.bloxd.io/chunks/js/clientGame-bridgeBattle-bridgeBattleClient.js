export const id = 12;
export const ids = [12];
export const modules = {
  65430: (pp, op, gp) => {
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
          Op && "Mesh" === Zp.getEntityType(Op) && ("Permanent Upgrades" === Zp.getEntityName(Op) ? Zp.openShop(pp, !1, "Upgrades") : "Items" === Zp.getEntityName(Op) ? Zp.openShop(pp, !1, "Items") : "Prestige" === Zp.getEntityName(Op) && Zp.openShop(pp, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);