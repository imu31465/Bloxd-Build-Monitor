export const id = 26;
export const ids = [26];
export const modules = {
  43006: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => aU
    });
    var tU = FU(25);
    const aU = function(UU, uU, FU) {
      let aU;
      return {
        onCreate: UU => {
          aU = UU
        },
        onPlayerClick: (UU, uU, FU, gU, pU, nU) => {
          uU || "Workbench" !== aU.getMetaInfo(nU).rootName || tU.h.ao("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);