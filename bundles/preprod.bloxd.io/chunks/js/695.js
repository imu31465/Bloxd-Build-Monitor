export const id = 695;
export const ids = [695];
export const modules = {
  65249: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      passPixelShader: () => AC
    });
    var oC = lC(42376);
    const aC = "passPixelShader",
      PC = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);