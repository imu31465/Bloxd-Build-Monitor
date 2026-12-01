export const id = 25;
export const ids = [25];
export const modules = {
  42015: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => oF
    });
    var HF = pF(23);
    const oF = function(FF, jF, pF) {
      let oF;
      return {
        onCreate: FF => {
          oF = FF
        },
        onPlayerClick: (FF, jF, pF, vF, WF, tF) => {
          jF || "Workbench" !== oF.getMetaInfo(tF).rootName || HF.l.Hq("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);