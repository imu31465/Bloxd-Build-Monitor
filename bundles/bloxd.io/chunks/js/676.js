export const id = 676;
export const ids = [676];
export const modules = {
  65043: (CC, DC, lC) => {
    var oC;
    lC.r(DC), lC.d(DC, {
        ShaderLanguage: () => oC
      }),
      function(CC) {
        CC[CC.GLSL = 0] = "GLSL", CC[CC.WGSL = 1] = "WGSL"
      }(oC || (oC = {}))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);