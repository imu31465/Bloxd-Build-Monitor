export const id = 19;
export const ids = [19];
export const modules = {
  42547: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => KF
    });
    const KF = function(FF, cF, IF) {
      let KF;
      return {
        onCreate: FF => {
          KF = FF
        },
        onPlayerAltAction: (FF, cF, IF, sF, AF, uF) => {
          uF && "Mesh" === KF.getEntityType(uF) && KF.openShop(FF, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);