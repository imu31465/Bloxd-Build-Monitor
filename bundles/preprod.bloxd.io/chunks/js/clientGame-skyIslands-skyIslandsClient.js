export const id = 32;
export const ids = [32];
export const modules = {
  43126: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => tU
    });
    const tU = function() {
      let UU;
      return {
        onCreate: uU => {
          UU = uU
        },
        onPlayerAltAction: (uU, FU, tU, aU, gU, pU) => {
          if (!pU || "Mesh" !== UU.getEntityType(pU)) return;
          const nU = UU.getEntityName(pU);
          "Perks" === nU ? UU.openShop(uU, !1, "Perks") : "Returning Bonus" === nU && UU.openShop(uU, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);