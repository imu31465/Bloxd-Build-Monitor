export const id = 26;
export const ids = [26];
export const modules = {
  43967: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => ON
    });
    var tN = eN(27);
    const ON = function(NN, nN, eN) {
      let ON;
      return {
        onCreate: NN => {
          ON = NN
        },
        onPlayerClick: (NN, nN, eN, VN, uN, KN) => {
          nN || "Workbench" !== ON.getMetaInfo(KN).rootName || tN.k.dr("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);