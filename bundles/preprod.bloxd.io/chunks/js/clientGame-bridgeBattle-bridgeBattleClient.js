export const id = 12;
export const ids = [12];
export const modules = {
  64234: (TT, wT, NT) => {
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
          xT && "Mesh" === dT.getEntityType(xT) && ("Permanent Upgrades" === dT.getEntityName(xT) ? dT.openShop(TT, !1, "Upgrades") : "Items" === dT.getEntityName(xT) ? dT.openShop(TT, !1, "Items") : "Prestige" === dT.getEntityName(xT) && dT.openShop(TT, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);