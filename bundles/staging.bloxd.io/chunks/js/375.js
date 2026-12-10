export const id = 375;
export const ids = [375];
export const modules = {
  64756: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      passPixelShader: () => Zr
    });
    var mr = or(41233);
    const xr = "passPixelShader",
      Vr = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    mr.b.ShadersStore[xr] || (mr.b.ShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);