export const id = 708;
export const ids = [708];
export const modules = {
  65479: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      proceduralVertexShader: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "proceduralVertexShader",
      nJ = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    eJ.c.ShadersStore[sJ] || (eJ.c.ShadersStore[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);