export const id = 706;
export const ids = [706];
export const modules = {
  67065: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      postprocessVertexShader: () => eI
    });
    var WI = sI(43483);
    const QI = "postprocessVertexShader",
      TI = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    WI.d.ShadersStore[QI] || (WI.d.ShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);