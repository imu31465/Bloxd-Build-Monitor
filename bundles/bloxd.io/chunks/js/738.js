export const id = 738;
export const ids = [738];
export const modules = {
  68423: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      passPixelShader: () => Es
    });
    var us = Gs(44377);
    const ns = "passPixelShader",
      cs = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    us.e.ShadersStore[ns] || (us.e.ShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);