export const id = 17;
export const ids = [17];
export const modules = {
  64305: (TT, wT, NT) => {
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
          xT && "Mesh" === dT.getEntityType(xT) && "Quartermaster" === dT.getEntityName(xT) && dT.openShop(TT, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);