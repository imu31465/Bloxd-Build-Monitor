export const id = 315;
export const ids = [315, 706];
export const modules = {
  43583: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersRepository : fs.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersStore : fs.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.IncludesShadersStore : fs.IncludesShadersStoreWGSL
      }
    }
    fs.ShadersRepository = "src/Shaders/", fs.ShadersStore = {}, fs.IncludesShadersStore = {}, fs.ShadersRepositoryWGSL = "src/ShadersWGSL/", fs.ShadersStoreWGSL = {}, fs.IncludesShadersStoreWGSL = {}
  },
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