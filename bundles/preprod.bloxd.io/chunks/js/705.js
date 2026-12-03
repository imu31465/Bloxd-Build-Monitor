export const id = 705;
export const ids = [705];
export const modules = {
  67290: (UU, uU, FU) => {
    var tU;
    FU.r(uU), FU.d(uU, {
        ShaderLanguage: () => tU
      }),
      function(UU) {
        UU[UU.GLSL = 0] = "GLSL", UU[UU.WGSL = 1] = "WGSL"
      }(tU || (tU = {}))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);