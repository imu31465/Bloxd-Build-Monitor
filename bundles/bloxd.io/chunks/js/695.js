export const id = 695;
export const ids = [695];
export const modules = {
  65668: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      passPixelShader: () => cx
    });
    var rx = Ox(42569);
    const Kx = "passPixelShader",
      hx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    rx.d.ShadersStore[Kx] || (rx.d.ShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);