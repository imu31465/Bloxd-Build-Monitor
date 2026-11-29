export const id = 690;
export const ids = [690];
export const modules = {
  64969: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      passPixelShader: () => AX
    });
    var fX = CX(41826);
    const aX = "passPixelShader",
      nX = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    fX.d.ShadersStore[aX] || (fX.d.ShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);