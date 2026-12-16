export const id = 27;
export const ids = [27];
export const modules = {
  67282: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => rI
    });
    var pI = iI(1429);
    const rI = function(II, JI, iI) {
      let rI;
      return {
        onCreate: II => {
          rI = II
        },
        onPlayerClick: (II, JI, iI, mI, EI, gI) => {
          JI || "Workbench" !== rI.getMetaInfo(gI).rootName || pI.b.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);