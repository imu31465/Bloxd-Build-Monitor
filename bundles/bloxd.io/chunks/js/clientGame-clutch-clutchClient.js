export const id = 14;
export const ids = [14];
export const modules = {
  40938: (JJ, ZJ, cJ) => {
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
          WJ && "Mesh" === eJ.getEntityType(WJ) && "Quartermaster" === eJ.getEntityName(WJ) && eJ.openShop(JJ, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);