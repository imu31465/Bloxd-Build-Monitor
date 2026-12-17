export const id = 419;
export const ids = [419];
export const modules = {
  67294: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      passPixelShader: () => pU
    });
    var nU = eU(43404);
    const FU = "passPixelShader",
      OU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    nU.e.ShadersStore[FU] || (nU.e.ShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);