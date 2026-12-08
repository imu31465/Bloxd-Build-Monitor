export const id = 752;
export const ids = [752];
export const modules = {
  68838: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      proceduralVertexShader: () => SP
    });
    var AP = RP(44399);
    const fP = "proceduralVertexShader",
      sP = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);