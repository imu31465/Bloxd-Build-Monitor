export const id = 723;
export const ids = [723];
export const modules = {
  66310: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      proceduralVertexShader: () => WF
    });
    var HF = pF(42669);
    const oF = "proceduralVertexShader",
      vF = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);