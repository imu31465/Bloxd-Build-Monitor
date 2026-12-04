export const id = 704;
export const ids = [704];
export const modules = {
  67276: (ss, Ms, qs) => {
    var Ps;
    qs.r(Ms), qs.d(Ms, {
        ShaderLanguage: () => Ps
      }),
      function(ss) {
        ss[ss.GLSL = 0] = "GLSL", ss[ss.WGSL = 1] = "WGSL"
      }(Ps || (Ps = {}))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);