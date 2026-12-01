export const id = 28;
export const ids = [28];
export const modules = {
  42104: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => HF
    });
    const HF = function(FF, jF, pF) {
      let HF;
      return {
        onCreate: FF => {
          HF = FF
        },
        onPlayerAltAction: (FF, jF, pF, oF, vF, WF) => {
          null !== WF && "Mesh" === HF.getEntityType(WF) && "Weaponmaster" === HF.getEntityName(WF) && HF.openShop(FF, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);