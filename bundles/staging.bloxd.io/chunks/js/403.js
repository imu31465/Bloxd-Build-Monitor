export const id = 403;
export const ids = [403];
export const modules = {
  65978: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      passPixelShader: () => nO
    });
    var kO = EO(42085);
    const LO = "passPixelShader",
      zO = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    kO.e.ShadersStore[LO] || (kO.e.ShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);