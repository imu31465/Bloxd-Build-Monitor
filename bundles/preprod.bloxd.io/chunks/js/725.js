export const id = 725;
export const ids = [725];
export const modules = {
  67298: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      passPixelShader: () => eI
    });
    var WI = sI(43483);
    const QI = "passPixelShader",
      TI = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    WI.d.ShadersStore[QI] || (WI.d.ShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);