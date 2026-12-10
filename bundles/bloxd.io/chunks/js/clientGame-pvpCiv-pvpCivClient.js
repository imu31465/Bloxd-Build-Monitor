export const id = 29;
export const ids = [29];
export const modules = {
  43797: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => us
    });
    const us = function(ss, ws, Gs) {
      let us;
      return {
        onCreate: ss => {
          us = ss
        },
        onPlayerAltAction: (ss, ws, Gs, ns, cs, Es) => {
          null !== Es && "Mesh" === us.getEntityType(Es) && "Weaponmaster" === us.getEntityName(Es) && us.openShop(ss, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);