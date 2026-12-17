export const id = 20;
export const ids = [20];
export const modules = {
  66796: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => nU
    });
    const nU = function(UU, jU, eU) {
      let nU;
      return {
        onCreate: UU => {
          nU = UU
        },
        onPlayerAltAction: (UU, jU, eU, FU, OU, pU) => {
          pU && "Mesh" === nU.getEntityType(pU) && nU.openShop(UU, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);