export const id = 33;
export const ids = [33];
export const modules = {
  67098: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => nU
    });
    const nU = function() {
      let UU;
      return {
        onCreate: jU => {
          UU = jU
        },
        onPlayerAltAction: (jU, eU, nU, FU, OU, pU) => {
          if (!pU || "Mesh" !== UU.getEntityType(pU)) return;
          const KU = UU.getEntityName(pU);
          "Perks" === KU ? UU.openShop(jU, !1, "Perks") : "Returning Bonus" === KU && UU.openShop(jU, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);