export const id = 705;
export const ids = [705];
export const modules = {
  65917: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      passPixelShader: () => WF
    });
    var HF = pF(42669);
    const oF = "passPixelShader",
      vF = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);