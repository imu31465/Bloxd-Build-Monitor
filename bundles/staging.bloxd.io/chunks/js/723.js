export const id = 723;
export const ids = [723];
export const modules = {
  66086: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      proceduralVertexShader: () => Cr
    });
    var pr = tr(42634);
    const sr = "proceduralVertexShader",
      Kr = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);