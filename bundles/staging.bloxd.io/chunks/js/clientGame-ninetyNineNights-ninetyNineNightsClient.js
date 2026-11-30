export const id = 24;
export const ids = [24];
export const modules = {
  41713: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => aC
    });
    var oC = lC(29);
    const aC = function(CC, DC, lC) {
      let aC;
      return {
        onCreate: CC => {
          aC = CC
        },
        onPlayerClick: (CC, DC, lC, PC, AC, KC) => {
          DC || "Workbench" !== aC.getMetaInfo(KC).rootName || oC.h.zb("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);