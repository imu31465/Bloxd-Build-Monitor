export const id = 708;
export const ids = [708];
export const modules = {
  65261: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      proceduralVertexShader: () => Wt
    });
    var dt = bt(41674);
    const qt = "proceduralVertexShader",
      Kt = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    dt.b.ShadersStore[qt] || (dt.b.ShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);