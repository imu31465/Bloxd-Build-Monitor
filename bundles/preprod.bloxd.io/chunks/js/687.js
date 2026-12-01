export const id = 687;
export const ids = [687];
export const modules = {
  65710: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      postprocessVertexShader: () => WF
    });
    var HF = pF(42669);
    const oF = "postprocessVertexShader",
      vF = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);