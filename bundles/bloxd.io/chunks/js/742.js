export const id = 742;
export const ids = [742];
export const modules = {
  67880: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      proceduralVertexShader: () => bs
    });
    var Ps = qs(43379);
    const as = "proceduralVertexShader",
      Ys = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Ps.e.ShadersStore[as] || (Ps.e.ShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);