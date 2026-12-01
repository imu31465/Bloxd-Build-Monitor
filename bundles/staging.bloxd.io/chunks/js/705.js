export const id = 705;
export const ids = [705];
export const modules = {
  66189: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      passPixelShader: () => Ne
    });
    var Be = Pe(42872);
    const fe = "passPixelShader",
      Ee = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Be.d.ShadersStore[fe] || (Be.d.ShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);