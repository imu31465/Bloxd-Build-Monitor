export const id = 33;
export const ids = [33];
export const modules = {
  66940: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => kD
    });
    const kD = function() {
      let DD;
      return {
        onCreate: JD => {
          DD = JD
        },
        onPlayerAltAction: (JD, FD, kD, sD, UD, xD) => {
          if (!xD || "Mesh" !== DD.getEntityType(xD)) return;
          const dD = DD.getEntityName(xD);
          "Perks" === dD ? DD.openShop(JD, !1, "Perks") : "Returning Bonus" === dD && DD.openShop(JD, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);