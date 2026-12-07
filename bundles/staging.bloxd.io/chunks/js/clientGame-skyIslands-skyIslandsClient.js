export const id = 32;
export const ids = [32];
export const modules = {
  43436: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Yb
    });
    const Yb = function() {
      let bb;
      return {
        onCreate: Lb => {
          bb = Lb
        },
        onPlayerAltAction: (Lb, Qb, Yb, Vb, Hb, Sb) => {
          if (!Sb || "Mesh" !== bb.getEntityType(Sb)) return;
          const rb = bb.getEntityName(Sb);
          "Perks" === rb ? bb.openShop(Lb, !1, "Perks") : "Returning Bonus" === rb && bb.openShop(Lb, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);