export const id = 705;
export const ids = [705];
export const modules = {
  67056: (II, RI, sI) => {
    var WI;
    sI.r(RI), sI.d(RI, {
        ShaderLanguage: () => WI
      }),
      function(II) {
        II[II.GLSL = 0] = "GLSL", II[II.WGSL = 1] = "WGSL"
      }(WI || (WI = {}))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);