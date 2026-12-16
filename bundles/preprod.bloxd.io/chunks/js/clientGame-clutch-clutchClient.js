export const id = 17;
export const ids = [17];
export const modules = {
  66959: (II, JI, iI) => {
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
          EI && "Mesh" === pI.getEntityType(EI) && "Quartermaster" === pI.getEntityName(EI) && pI.openShop(II, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);