export const id = 20;
export const ids = [20];
export const modules = {
  65647: (pp, op, gp) => {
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
          Op && "Mesh" === Zp.getEntityType(Op) && Zp.openShop(pp, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);