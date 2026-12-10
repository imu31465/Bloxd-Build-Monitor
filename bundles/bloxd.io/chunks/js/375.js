export const id = 375;
export const ids = [375];
export const modules = {
  64941: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      passPixelShader: () => nf
    });
    var bf = If(41197);
    const ef = "passPixelShader",
      Lf = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    bf.b.ShadersStore[ef] || (bf.b.ShadersStore[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);