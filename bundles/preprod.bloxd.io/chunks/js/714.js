export const id = 714;
export const ids = [714];
export const modules = {
  68238: (PP, JP, RP) => {
    var AP;
    RP.r(JP), RP.d(JP, {
        ShaderLanguage: () => AP
      }),
      function(PP) {
        PP[PP.GLSL = 0] = "GLSL", PP[PP.WGSL = 1] = "WGSL"
      }(AP || (AP = {}))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);