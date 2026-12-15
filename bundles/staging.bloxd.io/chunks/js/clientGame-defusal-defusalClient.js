export const id = 20;
export const ids = [20];
export const modules = {
  65522: (OO, yO, EO) => {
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
          nO && "Mesh" === kO.getEntityType(nO) && kO.openShop(OO, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);