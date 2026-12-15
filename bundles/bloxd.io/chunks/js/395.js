export const id = 395;
export const ids = [395];
export const modules = {
  65920: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      postprocessVertexShader: () => nO
    });
    var kO = EO(42085);
    const LO = "postprocessVertexShader",
      zO = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    kO.e.ShadersStore[LO] || (kO.e.ShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);