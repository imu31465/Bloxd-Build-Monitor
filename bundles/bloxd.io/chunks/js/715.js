export const id = 715;
export const ids = [715];
export const modules = {
  68159: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      postprocessVertexShader: () => Re
    });
    var le = je(44284);
    const Me = "postprocessVertexShader",
      ae = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    le.d.ShadersStore[Me] || (le.d.ShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);