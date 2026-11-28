export const id = 690;
export const ids = [690];
export const modules = {
  64841: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      passPixelShader: () => Wt
    });
    var dt = bt(41674);
    const qt = "passPixelShader",
      Kt = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    dt.b.ShadersStore[qt] || (dt.b.ShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);