export const id = 16;
export const ids = [16];
export const modules = {
  42774: (UU, uU, FU) => {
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
          pU && "Mesh" === tU.getEntityType(pU) && "Quartermaster" === tU.getEntityName(pU) && tU.openShop(UU, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);