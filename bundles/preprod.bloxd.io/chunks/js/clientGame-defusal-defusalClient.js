export const id = 20;
export const ids = [20];
export const modules = {
  64463: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => dT
    });
    const dT = function(TT, wT, NT) {
      let dT;
      return {
        onCreate: TT => {
          dT = TT
        },
        onPlayerAltAction: (TT, wT, NT, yT, rT, xT) => {
          xT && "Mesh" === dT.getEntityType(xT) && dT.openShop(TT, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);