export const id = 690;
export const ids = [690];
export const modules = {
  65068: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      passPixelShader: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "passPixelShader",
      nJ = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    eJ.c.ShadersStore[sJ] || (eJ.c.ShadersStore[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);