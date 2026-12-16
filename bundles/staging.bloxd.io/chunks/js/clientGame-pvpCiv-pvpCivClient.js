export const id = 30;
export const ids = [30];
export const modules = {
  66856: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Fw
    });
    const Fw = function(ww, Pw, Uw) {
      let Fw;
      return {
        onCreate: ww => {
          Fw = ww
        },
        onPlayerAltAction: (ww, Pw, Uw, Dw, uw, jw) => {
          null !== jw && "Mesh" === Fw.getEntityType(jw) && "Weaponmaster" === Fw.getEntityName(jw) && Fw.openShop(ww, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);