export const id = 33;
export const ids = [33];
export const modules = {
  66499: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Me
    });
    const Me = function() {
      let ee;
      return {
        onCreate: Pe => {
          ee = Pe
        },
        onPlayerAltAction: (Pe, Ne, Me, qe, ye, Ye) => {
          if (!Ye || "Mesh" !== ee.getEntityType(Ye)) return;
          const te = ee.getEntityName(Ye);
          "Perks" === te ? ee.openShop(Pe, !1, "Perks") : "Returning Bonus" === te && ee.openShop(Pe, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);