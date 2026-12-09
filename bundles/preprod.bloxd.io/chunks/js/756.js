export const id = 756;
export const ids = [756];
export const modules = {
  69032: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      proceduralVertexShader: () => bt
    });
    var Lt = ht(44701);
    const Rt = "proceduralVertexShader",
      At = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);