export const id = 707;
export const ids = [707];
export const modules = {
  66061: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      passPixelShader: () => IV
    });
    var tV = PV(43189);
    const pV = "passPixelShader",
      fV = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);