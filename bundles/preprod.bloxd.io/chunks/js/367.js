export const id = 367;
export const ids = [367];
export const modules = {
  64699: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      postprocessVertexShader: () => Zr
    });
    var mr = or(41233);
    const xr = "postprocessVertexShader",
      Vr = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    mr.b.ShadersStore[xr] || (mr.b.ShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);