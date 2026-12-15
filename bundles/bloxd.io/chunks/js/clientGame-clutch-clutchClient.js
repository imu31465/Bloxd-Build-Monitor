export const id = 17;
export const ids = [17];
export const modules = {
  65366: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => kO
    });
    const kO = function(OO, yO, EO) {
      let kO;
      return {
        onCreate: OO => {
          kO = OO
        },
        onPlayerAltAction: (OO, yO, EO, LO, zO, nO) => {
          nO && "Mesh" === kO.getEntityType(nO) && "Quartermaster" === kO.getEntityName(nO) && kO.openShop(OO, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);