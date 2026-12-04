export const id = 704;
export const ids = [704];
export const modules = {
  67032: (FF, cF, IF) => {
    var KF;
    IF.r(cF), IF.d(cF, {
        ShaderLanguage: () => KF
      }),
      function(FF) {
        FF[FF.GLSL = 0] = "GLSL", FF[FF.WGSL = 1] = "WGSL"
      }(KF || (KF = {}))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);