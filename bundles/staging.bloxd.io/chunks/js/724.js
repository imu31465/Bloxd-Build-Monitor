export const id = 724;
export const ids = [724];
export const modules = {
  67263: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      passPixelShader: () => uF
    });
    var KF = IF(43316);
    const sF = "passPixelShader",
      AF = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);