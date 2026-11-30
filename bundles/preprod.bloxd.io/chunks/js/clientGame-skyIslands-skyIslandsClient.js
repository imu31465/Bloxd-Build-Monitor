export const id = 30;
export const ids = [30];
export const modules = {
  41841: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => oC
    });
    const oC = function() {
      let CC;
      return {
        onCreate: DC => {
          CC = DC
        },
        onPlayerAltAction: (DC, lC, oC, aC, PC, AC) => {
          if (!AC || "Mesh" !== CC.getEntityType(AC)) return;
          const KC = CC.getEntityName(AC);
          "Perks" === KC ? CC.openShop(DC, !1, "Perks") : "Returning Bonus" === KC && CC.openShop(DC, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);