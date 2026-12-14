export const id = 403;
export const ids = [403];
export const modules = {
  66438: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      passPixelShader: () => qY
    });
    var lY = bY(42448);
    const HY = "passPixelShader",
      vY = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);