export const id = 32;
export const ids = [32];
export const modules = {
  42965: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => WI
    });
    const WI = function() {
      let II;
      return {
        onCreate: RI => {
          II = RI
        },
        onPlayerAltAction: (RI, sI, WI, QI, TI, eI) => {
          if (!eI || "Mesh" !== II.getEntityType(eI)) return;
          const gI = II.getEntityName(eI);
          "Perks" === gI ? II.openShop(RI, !1, "Perks") : "Returning Bonus" === gI && II.openShop(RI, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);