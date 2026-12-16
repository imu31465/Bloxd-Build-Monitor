export const id = 414;
export const ids = [414];
export const modules = {
  67036: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      postprocessVertexShader: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "postprocessVertexShader",
      uw = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Fw.d.ShadersStore[Dw] || (Fw.d.ShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);