export const id = 314;
export const ids = [314, 705];
export const modules = {
  43379: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.ShadersRepository : Ps.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.ShadersStore : Ps.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ps.IncludesShadersStore : Ps.IncludesShadersStoreWGSL
      }
    }
    Ps.ShadersRepository = "src/Shaders/", Ps.ShadersStore = {}, Ps.IncludesShadersStore = {}, Ps.ShadersRepositoryWGSL = "src/ShadersWGSL/", Ps.ShadersStoreWGSL = {}, Ps.IncludesShadersStoreWGSL = {}
  },
  67280: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      postprocessVertexShader: () => bs
    });
    var Ps = qs(43379);
    const as = "postprocessVertexShader",
      Ys = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Ps.e.ShadersStore[as] || (Ps.e.ShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);