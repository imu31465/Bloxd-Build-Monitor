export const id = 19;
export const ids = [19];
export const modules = {
  66801: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => SO
    });
    const TO = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      SO = function(OO, DO, MO) {
        let SO;
        return {
          onCreate: OO => {
            SO = OO
          },
          onPlayerAltAction: (OO, DO, MO, HO, IO, uO) => {
            TO.some((OO => OO[0] === DO && OO[2] === HO)) && SO.openShop(OO, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);