export const id = 713;
export const ids = [713];
export const modules = {
  65644: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      proceduralVertexShader: () => AC
    });
    var oC = lC(42376);
    const aC = "proceduralVertexShader",
      PC = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);