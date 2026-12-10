export const id = 168;
export const ids = [168];
export const modules = {
  9152: (NN, nN, eN) => {
    eN.d(nN, {
      encodeBinaryMessageWithMetricsCookies: () => ON
    });
    var tN = eN(3224);

    function ON(NN) {
      return tN.g.toBuffer(NN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);