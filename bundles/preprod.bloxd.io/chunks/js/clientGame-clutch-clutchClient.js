export const id = 17;
export const ids = [17];
export const modules = {
  66663: (OO, DO, MO) => {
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
          IO && "Mesh" === TO.getEntityType(IO) && "Quartermaster" === TO.getEntityName(IO) && TO.openShop(OO, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);