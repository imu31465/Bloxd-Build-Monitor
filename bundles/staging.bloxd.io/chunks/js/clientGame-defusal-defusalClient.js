export const id = 17;
export const ids = [17];
export const modules = {
  41085: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => eJ
    });
    const eJ = function(JJ, ZJ, cJ) {
      let eJ;
      return {
        onCreate: JJ => {
          eJ = JJ
        },
        onPlayerAltAction: (JJ, ZJ, cJ, sJ, nJ, WJ) => {
          WJ && "Mesh" === eJ.getEntityType(WJ) && eJ.openShop(JJ, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);