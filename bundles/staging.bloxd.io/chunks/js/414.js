export const id = 414;
export const ids = [414];
export const modules = {
  66944: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      postprocessVertexShader: () => wk
    });
    var rk = jk(43187);
    const Yk = "postprocessVertexShader",
      Qk = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);