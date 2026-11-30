export const id = 676;
export const ids = [676];
export const modules = {
  65143: (ss, Qs, fs) => {
    var Ts;
    fs.r(Qs), fs.d(Qs, {
        ShaderLanguage: () => Ts
      }),
      function(ss) {
        ss[ss.GLSL = 0] = "GLSL", ss[ss.WGSL = 1] = "WGSL"
      }(Ts || (Ts = {}))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);