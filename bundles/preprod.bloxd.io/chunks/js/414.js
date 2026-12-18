export const id = 414;
export const ids = [414];
export const modules = {
  66644: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      postprocessVertexShader: () => Ye
    });
    var Me = Ne(42965);
    const qe = "postprocessVertexShader",
      ye = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);