export const id = 31;
export const ids = [31];
export const modules = {
  42311: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Be
    });
    const Be = function() {
      let ee;
      return {
        onCreate: Me => {
          ee = Me
        },
        onPlayerAltAction: (Me, Pe, Be, fe, Ee, Ne) => {
          if (!Ne || "Mesh" !== ee.getEntityType(Ne)) return;
          const Qe = ee.getEntityName(Ne);
          "Perks" === Qe ? ee.openShop(Me, !1, "Perks") : "Returning Bonus" === Qe && ee.openShop(Me, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);