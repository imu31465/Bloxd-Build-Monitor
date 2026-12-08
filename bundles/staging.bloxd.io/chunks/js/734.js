export const id = 734;
export const ids = [734];
export const modules = {
  68444: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      passPixelShader: () => SP
    });
    var AP = RP(44399);
    const fP = "passPixelShader",
      sP = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);