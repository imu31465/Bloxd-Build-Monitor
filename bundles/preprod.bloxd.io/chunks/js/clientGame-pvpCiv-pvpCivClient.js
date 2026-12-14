export const id = 30;
export const ids = [30];
export const modules = {
  64722: (TT, wT, NT) => {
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
          null !== xT && "Mesh" === dT.getEntityType(xT) && "Weaponmaster" === dT.getEntityName(xT) && dT.openShop(TT, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);