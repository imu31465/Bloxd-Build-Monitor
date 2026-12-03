export const id = 725;
export const ids = [725];
export const modules = {
  67524: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      passPixelShader: () => pU
    });
    var tU = FU(43635);
    const aU = "passPixelShader",
      gU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);