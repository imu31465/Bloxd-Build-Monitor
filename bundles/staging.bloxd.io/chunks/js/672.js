export const id = 672;
export const ids = [672];
export const modules = {
  64671: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      postprocessVertexShader: () => Wt
    });
    var dt = bt(41674);
    const qt = "postprocessVertexShader",
      Kt = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    dt.b.ShadersStore[qt] || (dt.b.ShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);