export const id = 738;
export const ids = [738];
export const modules = {
  68740: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      passPixelShader: () => uN
    });
    var tN = eN(44633);
    const ON = "passPixelShader",
      VN = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    tN.d.ShadersStore[ON] || (tN.d.ShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);