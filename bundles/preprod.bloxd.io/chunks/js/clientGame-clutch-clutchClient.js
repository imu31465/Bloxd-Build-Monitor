export const id = 16;
export const ids = [16];
export const modules = {
  42610: (II, RI, sI) => {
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
          eI && "Mesh" === WI.getEntityType(eI) && "Quartermaster" === WI.getEntityName(eI) && WI.openShop(II, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);