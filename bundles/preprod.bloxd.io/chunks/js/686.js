export const id = 686;
export const ids = [686];
export const modules = {
  65708: (FF, jF, pF) => {
    var HF;
    pF.r(jF), pF.d(jF, {
        ShaderLanguage: () => HF
      }),
      function(FF) {
        FF[FF.GLSL = 0] = "GLSL", FF[FF.WGSL = 1] = "WGSL"
      }(HF || (HF = {}))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);