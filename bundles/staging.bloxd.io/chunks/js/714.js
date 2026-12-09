export const id = 714;
export const ids = [714];
export const modules = {
  68157: (ee, Qe, je) => {
    var le;
    je.r(Qe), je.d(Qe, {
        ShaderLanguage: () => le
      }),
      function(ee) {
        ee[ee.GLSL = 0] = "GLSL", ee[ee.WGSL = 1] = "WGSL"
      }(le || (le = {}))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);