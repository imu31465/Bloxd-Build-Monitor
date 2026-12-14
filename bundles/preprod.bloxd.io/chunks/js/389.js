export const id = 389;
export const ids = [389];
export const modules = {
  64945: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      passPixelShader: () => xT
    });
    var dT = NT(41167);
    const yT = "passPixelShader",
      rT = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    dT.e.ShadersStore[yT] || (dT.e.ShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);