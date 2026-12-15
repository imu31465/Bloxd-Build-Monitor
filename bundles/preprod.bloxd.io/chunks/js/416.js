export const id = 416;
export const ids = [416];
export const modules = {
  67133: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      passPixelShader: () => xD
    });
    var kD = FD(43135);
    const sD = "passPixelShader",
      UD = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);