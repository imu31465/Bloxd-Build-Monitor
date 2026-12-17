export const id = 17;
export const ids = [17];
export const modules = {
  66639: (UU, jU, eU) => {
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
          pU && "Mesh" === nU.getEntityType(pU) && "Quartermaster" === nU.getEntityName(pU) && nU.openShop(UU, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);