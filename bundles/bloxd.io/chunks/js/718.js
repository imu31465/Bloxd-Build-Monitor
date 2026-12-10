export const id = 718;
export const ids = [718];
export const modules = {
  68211: (ss, ws, Gs) => {
    var us;
    Gs.r(ws), Gs.d(ws, {
        ShaderLanguage: () => us
      }),
      function(ss) {
        ss[ss.GLSL = 0] = "GLSL", ss[ss.WGSL = 1] = "WGSL"
      }(us || (us = {}))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);