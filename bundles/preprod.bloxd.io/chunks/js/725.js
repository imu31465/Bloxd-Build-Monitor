export const id = 725;
export const ids = [725];
export const modules = {
  66439: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      proceduralVertexShader: () => IV
    });
    var tV = PV(43189);
    const pV = "proceduralVertexShader",
      fV = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);