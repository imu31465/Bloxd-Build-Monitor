export const id = 704;
export const ids = [704];
export const modules = {
  67158: (ss, Cs, ts) => {
    var ks;
    ts.r(Cs), ts.d(Cs, {
        ShaderLanguage: () => ks
      }),
      function(ss) {
        ss[ss.GLSL = 0] = "GLSL", ss[ss.WGSL = 1] = "WGSL"
      }(ks || (ks = {}))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);