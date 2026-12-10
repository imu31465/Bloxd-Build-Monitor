export const id = 718;
export const ids = [718];
export const modules = {
  68510: (NN, nN, eN) => {
    var tN;
    eN.r(nN), eN.d(nN, {
        ShaderLanguage: () => tN
      }),
      function(NN) {
        NN[NN.GLSL = 0] = "GLSL", NN[NN.WGSL = 1] = "WGSL"
      }(tN || (tN = {}))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);