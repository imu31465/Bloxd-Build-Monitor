export const id = 33;
export const ids = [33];
export const modules = {
  65922: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Zp
    });
    const Zp = function() {
      let pp;
      return {
        onCreate: op => {
          pp = op
        },
        onPlayerAltAction: (op, gp, Zp, Tp, zp, Op) => {
          if (!Op || "Mesh" !== pp.getEntityType(Op)) return;
          const Dp = pp.getEntityName(Op);
          "Perks" === Dp ? pp.openShop(op, !1, "Perks") : "Returning Bonus" === Dp && pp.openShop(op, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);