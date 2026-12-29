export const id = 399;
export const ids = [399];
export const modules = {
  67178: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      postprocessVertexShader: () => wk
    });
    var Xk = Ck(44045);
    const Sk = "postprocessVertexShader",
      Tk = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Xk.b.ShadersStore[Sk] || (Xk.b.ShadersStore[Sk] = Tk);
    const wk = {
      name: Sk,
      shader: Tk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);