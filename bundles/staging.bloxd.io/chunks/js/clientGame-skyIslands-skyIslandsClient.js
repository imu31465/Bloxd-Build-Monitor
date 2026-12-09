export const id = 32;
export const ids = [32];
export const modules = {
  43762: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => le
    });
    const le = function() {
      let ee;
      return {
        onCreate: Qe => {
          ee = Qe
        },
        onPlayerAltAction: (Qe, je, le, Me, ae, Re) => {
          if (!Re || "Mesh" !== ee.getEntityType(Re)) return;
          const ne = ee.getEntityName(Re);
          "Perks" === ne ? ee.openShop(Qe, !1, "Perks") : "Returning Bonus" === ne && ee.openShop(Qe, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);