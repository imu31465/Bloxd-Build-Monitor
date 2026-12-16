export const id = 33;
export const ids = [33];
export const modules = {
  67408: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => pI
    });
    const pI = function() {
      let II;
      return {
        onCreate: JI => {
          II = JI
        },
        onPlayerAltAction: (JI, iI, pI, rI, mI, EI) => {
          if (!EI || "Mesh" !== II.getEntityType(EI)) return;
          const gI = II.getEntityName(EI);
          "Perks" === gI ? II.openShop(JI, !1, "Perks") : "Returning Bonus" === gI && II.openShop(JI, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);