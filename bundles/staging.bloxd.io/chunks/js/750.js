export const id = 750;
export const ids = [750];
export const modules = {
  68654: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      proceduralVertexShader: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "proceduralVertexShader",
      Hb = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);