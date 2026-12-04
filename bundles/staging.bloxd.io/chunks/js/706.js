export const id = 706;
export const ids = [706];
export const modules = {
  67190: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      postprocessVertexShader: () => Ys
    });
    var fs = xs(43583);
    const Bs = "postprocessVertexShader",
      Gs = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);