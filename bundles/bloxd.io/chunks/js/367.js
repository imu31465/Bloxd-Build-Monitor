export const id = 367;
export const ids = [367];
export const modules = {
  64893: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      postprocessVertexShader: () => nf
    });
    var bf = If(41197);
    const ef = "postprocessVertexShader",
      Lf = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    bf.b.ShadersStore[ef] || (bf.b.ShadersStore[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);