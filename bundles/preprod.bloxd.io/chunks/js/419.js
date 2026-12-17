export const id = 419;
export const ids = [419];
export const modules = {
  67261: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      passPixelShader: () => IO
    });
    var TO = MO(43051);
    const SO = "passPixelShader",
      HO = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);