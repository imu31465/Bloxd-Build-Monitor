export const id = 705;
export const ids = [705];
export const modules = {
  67188: (ss, ds, xs) => {
    var fs;
    xs.r(ds), xs.d(ds, {
        ShaderLanguage: () => fs
      }),
      function(ss) {
        ss[ss.GLSL = 0] = "GLSL", ss[ss.WGSL = 1] = "WGSL"
      }(fs || (fs = {}))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);