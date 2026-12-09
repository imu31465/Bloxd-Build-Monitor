export const id = 734;
export const ids = [734];
export const modules = {
  68373: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      passPixelShader: () => Re
    });
    var le = je(44284);
    const Me = "passPixelShader",
      ae = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    le.d.ShadersStore[Me] || (le.d.ShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);