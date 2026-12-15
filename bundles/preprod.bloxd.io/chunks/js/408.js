export const id = 408;
export const ids = [408];
export const modules = {
  67068: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      postprocessVertexShader: () => xD
    });
    var kD = FD(43135);
    const sD = "postprocessVertexShader",
      UD = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);