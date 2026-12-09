export const id = 718;
export const ids = [718];
export const modules = {
  68410: (tt, pt, ht) => {
    var Lt;
    ht.r(pt), ht.d(pt, {
        ShaderLanguage: () => Lt
      }),
      function(tt) {
        tt[tt.GLSL = 0] = "GLSL", tt[tt.WGSL = 1] = "WGSL"
      }(Lt || (Lt = {}))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);