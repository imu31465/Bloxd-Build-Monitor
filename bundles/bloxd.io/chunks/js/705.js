export const id = 705;
export const ids = [705];
export const modules = {
  65680: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      passPixelShader: () => Cr
    });
    var pr = tr(42634);
    const sr = "passPixelShader",
      Kr = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);