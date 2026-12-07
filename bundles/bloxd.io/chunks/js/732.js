export const id = 732;
export const ids = [732];
export const modules = {
  67818: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      passPixelShader: () => bx
    });
    var Zx = gx(43975);
    const Px = "passPixelShader",
      Ux = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);