export const id = 695;
export const ids = [695];
export const modules = {
  65348: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      passPixelShader: () => Ks
    });
    var Ts = fs(42261);
    const ws = "passPixelShader",
      Ds = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Ts.d.ShadersStore[ws] || (Ts.d.ShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);