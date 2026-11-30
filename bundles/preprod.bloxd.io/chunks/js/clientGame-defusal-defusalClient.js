export const id = 17;
export const ids = [17];
export const modules = {
  41600: (CC, DC, lC) => {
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
          AC && "Mesh" === oC.getEntityType(AC) && oC.openShop(CC, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);