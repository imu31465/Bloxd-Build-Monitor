export const id = 414;
export const ids = [414];
export const modules = {
  67553: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      postprocessVertexShader: () => EI
    });
    var pI = iI(43466);
    const rI = "postprocessVertexShader",
      mI = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    pI.b.ShadersStore[rI] || (pI.b.ShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);