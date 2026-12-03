export const id = 19;
export const ids = [19];
export const modules = {
  42916: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => tU
    });
    const tU = function(UU, uU, FU) {
      let tU;
      return {
        onCreate: UU => {
          tU = UU
        },
        onPlayerAltAction: (UU, uU, FU, aU, gU, pU) => {
          pU && "Mesh" === tU.getEntityType(pU) && tU.openShop(UU, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);