export const id = 743;
export const ids = [743];
export const modules = {
  67735: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      proceduralVertexShader: () => Ys
    });
    var fs = xs(43583);
    const Bs = "proceduralVertexShader",
      Gs = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);