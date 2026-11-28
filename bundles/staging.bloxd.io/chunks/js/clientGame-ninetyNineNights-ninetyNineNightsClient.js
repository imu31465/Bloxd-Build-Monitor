export const id = 24;
export const ids = [24];
export const modules = {
  41157: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => sJ
    });
    var eJ = cJ(18);
    const sJ = function(JJ, ZJ, cJ) {
      let sJ;
      return {
        onCreate: JJ => {
          sJ = JJ
        },
        onPlayerClick: (JJ, ZJ, cJ, nJ, WJ, PJ) => {
          ZJ || "Workbench" !== sJ.getMetaInfo(PJ).rootName || eJ.j.ph("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);