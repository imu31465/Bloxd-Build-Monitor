export const id = 20;
export const ids = [20];
export const modules = {
  67126: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => pI
    });
    const pI = function(II, JI, iI) {
      let pI;
      return {
        onCreate: II => {
          pI = II
        },
        onPlayerAltAction: (II, JI, iI, rI, mI, EI) => {
          EI && "Mesh" === pI.getEntityType(EI) && pI.openShop(II, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);