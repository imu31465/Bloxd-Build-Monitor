export const id = 403;
export const ids = [403];
export const modules = {
  66128: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      passPixelShader: () => Op
    });
    var Zp = gp(42170);
    const Tp = "passPixelShader",
      zp = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);