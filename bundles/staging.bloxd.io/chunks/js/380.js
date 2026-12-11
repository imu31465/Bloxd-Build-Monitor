export const id = 380;
export const ids = [380];
export const modules = {
  64959: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      passPixelShader: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "passPixelShader",
      vx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Kx.d.ShadersStore[rx] || (Kx.d.ShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);