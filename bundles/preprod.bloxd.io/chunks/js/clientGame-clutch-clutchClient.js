export const id = 17;
export const ids = [17];
export const modules = {
  65502: (pp, op, gp) => {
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
          Op && "Mesh" === Zp.getEntityType(Op) && "Quartermaster" === Zp.getEntityName(Op) && Zp.openShop(pp, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);