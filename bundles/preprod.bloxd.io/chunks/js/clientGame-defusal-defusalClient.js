export const id = 20;
export const ids = [20];
export const modules = {
  66810: (OO, DO, MO) => {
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
          IO && "Mesh" === TO.getEntityType(IO) && TO.openShop(OO, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);