export const id = 14;
export const ids = [14];
export const modules = {
  41437: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => oC
    });
    const oC = function(CC, DC, lC) {
      let oC;
      return {
        onCreate: CC => {
          oC = CC
        },
        onPlayerAltAction: (CC, DC, lC, aC, PC, AC) => {
          AC && "Mesh" === oC.getEntityType(AC) && "Quartermaster" === oC.getEntityName(AC) && oC.openShop(CC, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);