export const id = 686;
export const ids = [686];
export const modules = {
  66004: (ee, Me, Pe) => {
    var Be;
    Pe.r(Me), Pe.d(Me, {
        ShaderLanguage: () => Be
      }),
      function(ee) {
        ee[ee.GLSL = 0] = "GLSL", ee[ee.WGSL = 1] = "WGSL"
      }(Be || (Be = {}))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);