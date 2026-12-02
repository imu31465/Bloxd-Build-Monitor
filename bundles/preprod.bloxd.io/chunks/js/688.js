export const id = 688;
export const ids = [688];
export const modules = {
  65861: (VV, XV, PV) => {
    var tV;
    PV.r(XV), PV.d(XV, {
        ShaderLanguage: () => tV
      }),
      function(VV) {
        VV[VV.GLSL = 0] = "GLSL", VV[VV.WGSL = 1] = "WGSL"
      }(tV || (tV = {}))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);