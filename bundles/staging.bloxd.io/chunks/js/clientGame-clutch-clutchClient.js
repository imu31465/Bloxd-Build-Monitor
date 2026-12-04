export const id = 16;
export const ids = [16];
export const modules = {
  42412: (FF, cF, IF) => {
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
          uF && "Mesh" === KF.getEntityType(uF) && "Quartermaster" === KF.getEntityName(uF) && KF.openShop(FF, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);