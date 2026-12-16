export const id = 422;
export const ids = [422];
export const modules = {
  67611: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      passPixelShader: () => EI
    });
    var pI = iI(43466);
    const rI = "passPixelShader",
      mI = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    pI.b.ShadersStore[rI] || (pI.b.ShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);