export const id = 381;
export const ids = [381];
export const modules = {
  64897: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      postprocessVertexShader: () => xT
    });
    var dT = NT(41167);
    const yT = "postprocessVertexShader",
      rT = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    dT.e.ShadersStore[yT] || (dT.e.ShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);