export const id = 31;
export const ids = [31];
export const modules = {
  42120: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => pr
    });
    const pr = function() {
      let rr;
      return {
        onCreate: Lr => {
          rr = Lr
        },
        onPlayerAltAction: (Lr, tr, pr, sr, Kr, Cr) => {
          if (!Cr || "Mesh" !== rr.getEntityType(Cr)) return;
          const br = rr.getEntityName(Cr);
          "Perks" === br ? rr.openShop(Lr, !1, "Perks") : "Returning Bonus" === br && rr.openShop(Lr, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);