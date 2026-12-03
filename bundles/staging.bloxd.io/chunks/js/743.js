export const id = 743;
export const ids = [743];
export const modules = {
  67907: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      proceduralVertexShader: () => pU
    });
    var tU = FU(43635);
    const aU = "proceduralVertexShader",
      gU = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);