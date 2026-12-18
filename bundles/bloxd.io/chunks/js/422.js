export const id = 422;
export const ids = [422];
export const modules = {
  66714: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      passPixelShader: () => Ye
    });
    var Me = Ne(42965);
    const qe = "passPixelShader",
      ye = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);