export const id = 422;
export const ids = [422];
export const modules = {
  67089: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      passPixelShader: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "passPixelShader",
      uw = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Fw.d.ShadersStore[Dw] || (Fw.d.ShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);