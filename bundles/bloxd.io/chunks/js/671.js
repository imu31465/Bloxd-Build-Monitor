export const id = 671;
export const ids = [671];
export const modules = {
  64786: (XX, RX, CX) => {
    var fX;
    CX.r(RX), CX.d(RX, {
        ShaderLanguage: () => fX
      }),
      function(XX) {
        XX[XX.GLSL = 0] = "GLSL", XX[XX.WGSL = 1] = "WGSL"
      }(fX || (fX = {}))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);