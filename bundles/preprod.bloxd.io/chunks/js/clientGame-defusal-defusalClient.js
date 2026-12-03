export const id = 19;
export const ids = [19];
export const modules = {
  42757: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => WI
    });
    const WI = function(II, RI, sI) {
      let WI;
      return {
        onCreate: II => {
          WI = II
        },
        onPlayerAltAction: (II, RI, sI, QI, TI, eI) => {
          eI && "Mesh" === WI.getEntityType(eI) && WI.openShop(II, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);