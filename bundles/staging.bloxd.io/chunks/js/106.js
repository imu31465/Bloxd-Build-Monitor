export const id = 106;
export const ids = [106];
export const modules = {
  7115: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      reportCarriedGlLossWait: () => ON
    });
    var tN = eN(6338);

    function ON(NN) {
      try {
        (0, tN.d)(NN.message, NN.code, void 0, {}, {})
      } catch (nN) {
        console.warn("Couldn't report the last page's WebGL context wait", nN)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);