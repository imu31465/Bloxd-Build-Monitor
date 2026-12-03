export const id = 26;
export const ids = [26];
export const modules = {
  42851: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => QI
    });
    var WI = sI(35);
    const QI = function(II, RI, sI) {
      let QI;
      return {
        onCreate: II => {
          QI = II
        },
        onPlayerClick: (II, RI, sI, TI, eI, gI) => {
          RI || "Workbench" !== QI.getMetaInfo(gI).rootName || WI.m.QA("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);