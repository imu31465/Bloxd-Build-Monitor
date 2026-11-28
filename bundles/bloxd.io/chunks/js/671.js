export const id = 671;
export const ids = [671];
export const modules = {
  64666: (tt, jt, bt) => {
    var dt;
    bt.r(jt), bt.d(jt, {
        ShaderLanguage: () => dt
      }),
      function(tt) {
        tt[tt.GLSL = 0] = "GLSL", tt[tt.WGSL = 1] = "WGSL"
      }(dt || (dt = {}))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);