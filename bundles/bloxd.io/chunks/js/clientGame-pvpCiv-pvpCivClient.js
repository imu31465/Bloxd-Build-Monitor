export const id = 30;
export const ids = [30];
export const modules = {
  67049: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => TO
    });
    const TO = function(OO, DO, MO) {
      let TO;
      return {
        onCreate: OO => {
          TO = OO
        },
        onPlayerAltAction: (OO, DO, MO, SO, HO, IO) => {
          null !== IO && "Mesh" === TO.getEntityType(IO) && "Weaponmaster" === TO.getEntityName(IO) && TO.openShop(OO, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);